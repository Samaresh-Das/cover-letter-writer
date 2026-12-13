"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profileFields, profileFieldError } from "../../../lib/profile/fields";
import { saveUser } from "../../../lib/auth/client";
import DeveloperProfileFields from "./DeveloperProfileFields";
import styles from "./DeveloperProfile.module.css";

// # Build a minimal patch. One unfinished URL must not block a valid role change
// # or replace a different saved link. Invalid values remain editable locally.
function pendingChanges(current, saved) {
  const patch = {};
  const errors = {};
  let dirty = false;
  for (const [field, value] of Object.entries(current)) {
    if (field === "optionalLinks") {
      for (const label of new Set([
        ...Object.keys(value),
        ...Object.keys(saved.optionalLinks),
      ])) {
        const link = value[label] || "";
        if (link === (saved.optionalLinks[label] || "")) continue;
        dirty = true;
        const key = "optionalLinks." + label;
        const error = profileFieldError(key, link);
        if (error) errors[key] = error;
        else {
          patch.optionalLinks ||= {};
          patch.optionalLinks[label] = link;
        }
      }
    } else if (value !== saved[field]) {
      dirty = true;
      const error = profileFieldError(field, value);
      if (error) errors[field] = error;
      else patch[field] = value;
    }
  }
  return { patch, errors, dirty };
}

// # Normalize only fields whose current value still matches the submitted edit.
// # Newer keystrokes remain untouched, including while a final save drains after navigation.
function acknowledgeValues(current, patch, acknowledged) {
  const next = { ...current, optionalLinks: { ...current.optionalLinks } };
  for (const [field, sent] of Object.entries(patch)) {
    if (field === "optionalLinks") {
      for (const [label, link] of Object.entries(sent)) {
        if ((current.optionalLinks[label] || "") === link)
          next.optionalLinks[label] = acknowledged.optionalLinks[label];
      }
    } else if (current[field] === sent) {
      next[field] = acknowledged[field];
    }
  }
  return next;
}

export default function ProfileEditor({ user, onSaved }) {
  const [value, setValue] = useState(() => profileFields(user));
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("loading");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [cycle, setCycle] = useState(0);
  const [loadCycle, setLoadCycle] = useState(0);
  const latest = useRef(value);
  const saved = useRef(profileFields(user));
  const inFlight = useRef(false);
  const failed = useRef(false);
  const timer = useRef(null);
  const mounted = useRef(false);
  const persistOnExit = useRef(null);
  const onSavedRef = useRef(onSaved);
  const userId = user.id || user._id;
  latest.current = value;
  onSavedRef.current = onSaved;

  const syncUser = useCallback((canonicalUser) => {
    if (!mounted.current) return;
    try {
      saveUser(canonicalUser);
    } catch {
      /* # Database success is independent of browser cache availability. */
    }
    onSavedRef.current?.(canonicalUser);
  }, []);

  useEffect(() => {
    mounted.current = true;
    const controller = new AbortController();
    setReady(false);
    setStatus("loading");
    // # Hydrate from the API before enabling edits. Cached display defaults must
    // # never be treated as fresh data and autosaved over a real saved profile.
    async function load() {
      try {
        const response = await fetch("/api/backend/users/profile", {
          cache: "no-store",
          signal: controller.signal,
        });
        const result = await response.json();
        if (!response.ok)
          throw new Error(result.message || "Could not load your profile.");
        if (controller.signal.aborted) return;
        const fields = profileFields(result.user);
        saved.current = fields;
        latest.current = fields;
        setValue(fields);
        setReady(true);
        setStatus("saved");
        setMessage("");
        syncUser(result.user);
      } catch (error) {
        if (!controller.signal.aborted) {
          setStatus("load-error");
          setMessage(error.message || "Could not load your profile.");
        }
      }
    }
    load();
    return () => {
      mounted.current = false;
      controller.abort();
      clearTimeout(timer.current);
      // # A route change must not discard the last debounced valid edit.
      persistOnExit.current?.();
    };
  }, [userId, loadCycle, syncUser]);

  const persist = useCallback(async () => {
    clearTimeout(timer.current);
    if (inFlight.current || failed.current) return;
    const { patch, errors: validation } = pendingChanges(
      latest.current,
      saved.current,
    );
    if (!Object.keys(patch).length) return;
    inFlight.current = true;
    if (mounted.current) {
      setStatus("saving");
      setErrors(validation);
    }
    try {
      const body = JSON.stringify(patch);
      // # Small edits can finish across a document navigation. Larger payloads
      // # still use the normal save path and the unsaved-changes unload warning.
      const response = await fetch("/api/backend/users/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: new TextEncoder().encode(body).length < 60000,
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.message || "Could not save your changes.");
      const canonical = profileFields(result.user);
      // # Acknowledge only this request's fields. Later keystrokes remain dirty
      // # and are queued after completion; a slow response cannot erase them.
      const acknowledged = {
        ...saved.current,
        optionalLinks: { ...saved.current.optionalLinks },
      };
      for (const [field, sent] of Object.entries(patch)) {
        if (field === "optionalLinks")
          for (const label of Object.keys(sent))
            acknowledged.optionalLinks[label] =
              canonical.optionalLinks[label] || "";
        else acknowledged[field] = canonical[field];
      }
      saved.current = acknowledged;
      latest.current = acknowledgeValues(latest.current, patch, acknowledged);
      if (mounted.current) {
        setValue((current) => acknowledgeValues(current, patch, acknowledged));
        setMessage("");
        syncUser(result.user);
      }
    } catch (error) {
      failed.current = true;
      if (mounted.current) {
        setStatus("error");
        setMessage(
          error.message ||
            "Could not save your changes. Your edits are still on this page.",
        );
      }
    } finally {
      inFlight.current = false;
      if (mounted.current) setCycle((current) => current + 1);
      else if (!failed.current) persistOnExit.current?.();
    }
  }, [syncUser]);

  persistOnExit.current = persist;

  useEffect(() => {
    if (!ready) return;
    const pending = pendingChanges(value, saved.current);
    setErrors(pending.errors);
    if (inFlight.current || failed.current) return;
    if (!pending.dirty) {
      setStatus("saved");
      return;
    }
    if (!Object.keys(pending.patch).length) {
      setStatus("invalid");
      return;
    }
    setStatus("pending");
    timer.current = setTimeout(persist, 900);
    return () => clearTimeout(timer.current);
  }, [value, ready, cycle, persist]);

  useEffect(() => {
    const warnIfUnsaved = (event) => {
      if (
        !ready ||
        (!inFlight.current &&
          !pendingChanges(latest.current, saved.current).dirty)
      )
        return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warnIfUnsaved);
    return () => window.removeEventListener("beforeunload", warnIfUnsaved);
  }, [ready]);

  function change(field, next) {
    failed.current = false;
    setMessage("");
    setValue((current) => {
      const updated = { ...current, [field]: next };
      latest.current = updated;
      return updated;
    });
  }
  function retry() {
    failed.current = false;
    setMessage("");
    setCycle((current) => current + 1);
  }
  const dirty = ready && pendingChanges(value, saved.current).dirty;
  const labels = {
    loading: "Loading saved profile…",
    saved: "All changes saved",
    saving: "Saving…",
    pending: "Unsaved changes · saving shortly",
    invalid: "Check the highlighted fields",
    error: "Changes not saved",
    "load-error": "Profile could not be loaded",
  };

  return (
    <section
      className={styles.editor}
      aria-labelledby="developer-profile-heading"
    >
      <div className={styles.editorHeader}>
        <div>
          <h2 id="developer-profile-heading">Your developer profile</h2>
          <p>
            All your setup details, editable anytime. Valid changes save
            automatically.
          </p>
        </div>
        <span
          className={styles.saveStatus}
          data-state={status}
          role="status"
          aria-live="polite"
        >
          {labels[status]}
        </span>
      </div>
      {status === "load-error" ? (
        <div className={styles.loadError}>
          {message}
          <button
            type="button"
            onClick={() => setLoadCycle((current) => current + 1)}
          >
            Try loading again
          </button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            failed.current = false;
            persist();
          }}
          onBlur={() => {
            if (ready && !failed.current) persist();
          }}
        >
          <DeveloperProfileFields
            value={value}
            onChange={change}
            errors={errors}
            disabled={!ready}
            collapsibleOptionalLinks
          />
          {status === "error" && (
            <p className={styles.loadError} role="alert">
              {message} Your edits remain on this page.
            </p>
          )}
          <div className={styles.saveActions}>
            {status === "error" ? (
              <button type="button" onClick={retry}>
                Retry saving
              </button>
            ) : (
              <button
                type="submit"
                disabled={!ready || !dirty || status === "saving"}
              >
                Save now
              </button>
            )}
            <p>
              Updates are saved after a short pause or when you leave a field.
            </p>
          </div>
        </form>
      )}
    </section>
  );
}
