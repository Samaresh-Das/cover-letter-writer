"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authRequest, saveUser } from "../../lib/auth/client";
import toast from "react-hot-toast";
import DeveloperProfileFields from "../components/Auth/DeveloperProfileFields";
import styles from "../components/Auth/DeveloperProfile.module.css";
import { ROLES, YOE_OPTIONS } from "../../lib/profile/fields";

export default function OnboardingPage() {
  const router = useRouter();
  const [resumeLink, setResumeLink] = useState("");
  const [customInstructions, setCustomInstructions] = useState("");
  const [linkedInUrl, setLinkedInUrl] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("0 - 1 years");
  const [jobRole, setJobRole] = useState("Frontend Engineer");
  const [optionalLinks, setOptionalLinks] = useState({});
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [draftKey, setDraftKey] = useState("");
  const [registrationFlow, setRegistrationFlow] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function restore() {
      let key;
      try {
        try {
          const status = await authRequest("registration");
          key = "onboardingBackup:" + status.draftKey;
          if (!cancelled) setRegistrationFlow(true);
        } catch {
          const session = await authRequest("session");
          key = "onboardingBackup:user:" + session.user.id;
        }
        if (cancelled) return;
        setDraftKey(key);
        // # Legacy backups were not account-bound and must never be applied to
        // # another person's signup when a browser is shared.
        localStorage.removeItem("onboardingBackup");
        try {
          const stored = JSON.parse(localStorage.getItem(key) || "null");
          if (
            stored &&
            Number.isFinite(stored.expiresAt) &&
            stored.expiresAt > Date.now() &&
            stored.data
          ) {
            const data = stored.data;
            setResumeLink(
              typeof data.resumeLink === "string" ? data.resumeLink : "",
            );
            setCustomInstructions(
              typeof data.customInstructions === "string"
                ? data.customInstructions
                : "",
            );
            setLinkedInUrl(
              typeof data.linkedInUrl === "string" ? data.linkedInUrl : "",
            );
            setYearsOfExperience(
              YOE_OPTIONS.includes(data.yearsOfExperience)
                ? data.yearsOfExperience
                : YOE_OPTIONS[0],
            );
            setJobRole(ROLES.includes(data.jobRole) ? data.jobRole : ROLES[0]);
            setOptionalLinks(
              data.optionalLinks &&
                typeof data.optionalLinks === "object" &&
                !Array.isArray(data.optionalLinks)
                ? data.optionalLinks
                : {},
            );
            toast.success("Restored your previous progress.", {
              id: "onboard-restore",
            });
          } else {
            localStorage.removeItem(key);
          }
        } catch {
          localStorage.removeItem(key);
        }
        setReady(true);
      } catch {
        if (!cancelled) router.replace("/auth");
      }
    }
    restore();
    return () => {
      cancelled = true;
    };
  }, [router]);

  // # Wait until restoration finishes before saving. A fixed expiry starts with
  // # the first edit, so revisiting cannot silently extend the seven-day period.
  useEffect(() => {
    if (!ready || !draftKey || isSubmitting) return;
    const data = {
      resumeLink,
      customInstructions,
      linkedInUrl,
      yearsOfExperience,
      jobRole,
      optionalLinks,
    };
    try {
      const existing = JSON.parse(localStorage.getItem(draftKey) || "null");
      const edited =
        resumeLink ||
        customInstructions ||
        linkedInUrl ||
        yearsOfExperience !== YOE_OPTIONS[0] ||
        jobRole !== ROLES[0] ||
        Object.keys(optionalLinks).length;
      if (!edited && !existing) return;
      if (existing && existing.expiresAt <= Date.now()) {
        localStorage.removeItem(draftKey);
        window.location.reload();
        return;
      }
      localStorage.setItem(
        draftKey,
        JSON.stringify({
          data,
          expiresAt:
            existing?.expiresAt || Date.now() + 7 * 24 * 60 * 60 * 1000,
        }),
      );
    } catch {
      // # Storage can be unavailable in private browsing; completion still works.
      toast.error(
        "Your progress could not be saved. Keep this page open until you finish.",
        { id: "onboard-storage" },
      );
    }
  }, [
    ready,
    draftKey,
    resumeLink,
    customInstructions,
    linkedInUrl,
    yearsOfExperience,
    jobRole,
    optionalLinks,
    isSubmitting,
  ]);

  useEffect(() => {
    const beforeUnload = (event) => {
      if (!ready || isSubmitting) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [ready, isSubmitting]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!ready || loading) return;
    if (
      !resumeLink.trim() ||
      !customInstructions.trim() ||
      !linkedInUrl.trim()
    ) {
      toast.error("Please fill in all required fields.", {
        id: "onboard-validate",
      });
      return;
    }
    setLoading(true);
    setIsSubmitting(true);
    const data = {
      resumeLink,
      customInstructions,
      linkedInUrl,
      yearsOfExperience,
      jobRole,
      optionalLinks,
    };
    try {
      if (registrationFlow) {
        const result = await authRequest("register", data);
        saveUser(result.user);
      } else {
        const response = await fetch("/api/backend/users/onboarding", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const result = await response.json();
        if (!response.ok)
          throw new Error(result.message || "Could not save your profile.");
        const session = await authRequest("session");
        saveUser(session.user);
      }
      localStorage.removeItem(draftKey);
      toast.success("Your profile is ready!", { id: "onboard-register" });
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(
        error.message || "Could not complete onboarding. Please try again.",
        { id: "onboard-error" },
      );
      setLoading(false);
      setIsSubmitting(false);
    }
  };

  const value = {
    resumeLink,
    customInstructions,
    linkedInUrl,
    yearsOfExperience,
    jobRole,
    optionalLinks,
  };
  const setters = {
    resumeLink: setResumeLink,
    customInstructions: setCustomInstructions,
    linkedInUrl: setLinkedInUrl,
    yearsOfExperience: setYearsOfExperience,
    jobRole: setJobRole,
    optionalLinks: setOptionalLinks,
  };

  return (
    <main className={styles.onboarding}>
      <div className={styles.onboardingCard}>
        <header className={styles.onboardingHeader}>
          <span>YOUR DEVELOPER WORKSPACE</span>
          <h1>Developer Profile Setup</h1>
          <p>
            Help us understand your technical background to personalize your
            cover letters.
          </p>
        </header>
        <p className={styles.draftNotice} role="note">
          Your onboarding progress is saved temporarily for seven days. Come
          back within that time to continue where you left off. After seven
          days, you will need to start again.
        </p>
        <form onSubmit={handleSubmit}>
          <DeveloperProfileFields
            value={value}
            onChange={(field, next) => setters[field](next)}
            disabled={!ready || loading}
          />
          <button
            className={styles.completeButton}
            type="submit"
            disabled={!ready || loading}
          >
            {loading ? "Saving Profile..." : "Complete Setup & Go to Dashboard"}
          </button>
        </form>
      </div>
    </main>
  );
}
