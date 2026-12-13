"use client";

import { useEffect, useId, useRef } from "react";
import {
  ROLES,
  YOE_OPTIONS,
  COMMON_OPTIONAL_LINKS,
  ROLE_OPTIONAL_LINKS,
} from "../../../lib/profile/fields";
import styles from "./DeveloperProfile.module.css";

// # Native details/summary keeps the optional fields keyboard-accessible without
// # unmounting them. Validation opens the section so a hidden invalid URL can be fixed.
function OptionalLinksSection({ collapsible, hasErrors, children }) {
  const disclosure = useRef(null);
  useEffect(() => {
    if (hasErrors && disclosure.current) disclosure.current.open = true;
  }, [hasErrors]);
  if (!collapsible)
    return (
      <section className={styles.fieldSection}>
        <h3>Optional Links</h3>
        {children}
      </section>
    );
  return (
    <details
      className={styles.optionalDisclosure}
      data-invalid={hasErrors}
      ref={disclosure}
      onInvalidCapture={() => {
        if (disclosure.current) disclosure.current.open = true;
      }}
    >
      <summary>
        <span>
          <strong>Optional Links</strong>
          <small>
            {hasErrors
              ? "A link needs attention. Expand to correct it."
              : "GitHub, portfolio & role-specific profiles"}
          </small>
        </span>
        <span className={styles.disclosureIndicator} aria-hidden="true">
          <span />
          <svg viewBox="0 0 20 20" fill="none">
            <path
              d="m5 7 5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </summary>
      <div className={styles.optionalBody}>{children}</div>
    </details>
  );
}

export default function DeveloperProfileFields({
  value,
  onChange,
  errors = {},
  disabled = false,
  collapsibleOptionalLinks = false,
}) {
  const id = useId();
  const fieldId = (field) => id + "-" + encodeURIComponent(field);
  const links = [
    ...new Set([
      ...COMMON_OPTIONAL_LINKS,
      ...(ROLE_OPTIONAL_LINKS[value.jobRole] || []),
      ...Object.entries(value.optionalLinks)
        .filter(([, link]) => link)
        .map(([label]) => label),
    ]),
  ];
  function error(field) {
    return errors[field] ? (
      <p className={styles.fieldError} id={fieldId(field) + "-error"}>
        {errors[field]}
      </p>
    ) : null;
  }
  function input(field, label, placeholder, maxLength = 2048, required = true) {
    return (
      <div className={styles.field}>
        <label htmlFor={fieldId(field)}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
        <input
          id={fieldId(field)}
          type="url"
          value={value[field]}
          onChange={(event) => onChange(field, event.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          required={required}
          aria-invalid={Boolean(errors[field])}
          aria-describedby={
            errors[field] ? fieldId(field) + "-error" : undefined
          }
        />
        {error(field)}
      </div>
    );
  }
  return (
    <fieldset disabled={disabled} className={styles.fields}>
      <div className={styles.fieldGrid}>
        {input(
          "linkedInUrl",
          "LinkedIn Profile URL",
          "https://linkedin.com/in/username",
        )}
        <div className={styles.field}>
          <label htmlFor={`${id}-experience`}>
            Years of Experience<span className={styles.required}>*</span>
          </label>
          <select
            id={`${id}-experience`}
            value={value.yearsOfExperience}
            onChange={(event) =>
              onChange("yearsOfExperience", event.target.value)
            }
            aria-invalid={Boolean(errors.yearsOfExperience)}
          >
            {YOE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {error("yearsOfExperience")}
        </div>
      </div>
      <fieldset className={styles.roleField}>
        <legend>
          Technical Expertise / Job Role
          <span className={styles.required}>*</span>
        </legend>
        <div className={styles.roles}>
          {ROLES.map((role) => (
            <label key={role}>
              <input
                type="radio"
                name={`${id}-role`}
                value={role}
                checked={value.jobRole === role}
                onChange={() => onChange("jobRole", role)}
              />
              <span>{role}</span>
            </label>
          ))}
        </div>
        {error("jobRole")}
      </fieldset>
      <OptionalLinksSection
        collapsible={collapsibleOptionalLinks}
        hasErrors={Object.keys(errors).some((field) =>
          field.startsWith("optionalLinks."),
        )}
      >
        <p>
          Add your portfolio, GitHub, or role-specific profiles to give your
          technical background more context.
        </p>
        <div className={styles.fieldGrid}>
          {links.map((label) => {
            const key = "optionalLinks." + label;
            return (
              <div className={styles.field} key={label}>
                <label htmlFor={fieldId(label)}>{label}</label>
                <input
                  id={fieldId(label)}
                  type="url"
                  maxLength={2048}
                  value={value.optionalLinks[label] || ""}
                  onChange={(event) =>
                    onChange("optionalLinks", {
                      ...value.optionalLinks,
                      [label]: event.target.value,
                    })
                  }
                  placeholder="https://..."
                  aria-invalid={Boolean(errors[key])}
                  aria-describedby={
                    errors[key] ? fieldId(key) + "-error" : undefined
                  }
                />
                {error(key)}
              </div>
            );
          })}
        </div>
      </OptionalLinksSection>
      <section className={styles.fieldSection}>
        <h3>Your defaults</h3>
        <p>Update the resume and instructions used for your cover letters.</p>
        {input(
          "resumeLink",
          "Default Resume Link (Google Drive, Dropbox, etc.)",
          "https://docs.google.com/document/d/...",
          500,
        )}
        <p className={styles.helper}>
          Please ensure the resume link is publicly accessible.
        </p>
        <div className={styles.field}>
          <label htmlFor={`${id}-instructions`}>
            Default Instructions<span className={styles.required}>*</span>
            <span className={styles.counter}>
              {value.customInstructions.length}/10000
            </span>
          </label>
          <textarea
            id={`${id}-instructions`}
            value={value.customInstructions}
            onChange={(event) =>
              onChange("customInstructions", event.target.value)
            }
            maxLength={10000}
            rows={5}
            required
            placeholder="Describe the experience, projects, and writing preferences you want to emphasize."
            aria-invalid={Boolean(errors.customInstructions)}
            aria-describedby={
              errors.customInstructions
                ? `${id}-customInstructions-error`
                : undefined
            }
          />
          {error("customInstructions")}
          <p className={styles.helper}>
            These instructions are applied to every generated letter by default.
          </p>
        </div>
      </section>
    </fieldset>
  );
}
