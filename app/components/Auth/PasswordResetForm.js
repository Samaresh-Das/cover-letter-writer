"use client";

import { useState } from "react";
import Link from "next/link";
import { authRequest } from "../../../lib/auth/client";
import styles from "./PasswordReset.module.css";

const STEPS = ["Your email", "Verify code", "New password"];

export default function PasswordResetForm() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);

  async function requestCode() {
    const result = await authRequest("forgot-password", { email });
    setStep(1);
    setCode("");
    setPassword("");
    setConfirmation("");
    setNotice(result.message);
  }

  // # Each screen follows a separate server boundary. Password fields are not
  // # rendered until the server exchanges the valid OTP for a protected grant.
  async function submit(event) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    try {
      if (step === 0) {
        await requestCode();
      } else if (step === 1) {
        const result = await authRequest("verify-reset-code", { code });
        setCode("");
        setStep(2);
        setNotice(result.message);
      } else {
        if (password !== confirmation)
          throw new Error("The passwords do not match.");
        const result = await authRequest("reset-password", { password });
        // # The API revokes all sessions. Remove browser display caches only
        // # after success; no automatic sign-in follows a password reset.
        try {
          for (const name of ["user", "token", "registrationToken"])
            localStorage.removeItem(name);
        } catch {
          /* # Browser cache failure cannot undo the completed server reset. */
        }
        window.dispatchEvent(new Event("userUpdated"));
        setPassword("");
        setConfirmation("");
        setNotice(result.message);
        setComplete(true);
      }
    } catch (cause) {
      setError(
        cause.message ||
          "The request could not be completed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (loading) return;
    setLoading(true);
    setError("");
    try {
      await requestCode();
    } catch (cause) {
      setError(cause.message || "Could not request another code.");
    } finally {
      setLoading(false);
    }
  }

  const headings = [
    "Reset your password",
    "Check your email",
    "Choose your new password",
  ];
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="password-reset-heading">
        <Link href="/" className={styles.brand}>
          CovGen<span>.</span>
        </Link>
        <span className={styles.eyebrow}>ACCOUNT RECOVERY</span>
        <h1 id="password-reset-heading">
          {complete ? "Your password is updated" : headings[step]}
        </h1>
        {complete ? (
          <>
            <p className={styles.intro}>
              Your previous sessions have been signed out. Use your new password
              to sign in again.
            </p>
            <p className={styles.notice} role="status">
              {notice}
            </p>
            <Link href="/auth" className={styles.primary}>
              Back to sign in
            </Link>
          </>
        ) : (
          <>
            <p className={styles.intro}>
              {step === 0
                ? "Enter the email address for your CovGen account. We'll send a verification code before you change your password."
                : step === 1
                  ? "Enter the eight-digit code requested for " +
                    email +
                    ". The code expires in 10 minutes."
                  : "Your email is verified. Choose a unique passphrase that you don't use for other accounts."}
            </p>
            <ol className={styles.steps} aria-label="Password reset progress">
              {STEPS.map((label, index) => (
                <li
                  key={label}
                  aria-current={step === index ? "step" : undefined}
                  data-complete={index < step}
                >
                  <span aria-hidden="true">
                    {index < step ? "✓" : index + 1}
                  </span>
                  {label}
                </li>
              ))}
            </ol>
            <form onSubmit={submit} className={styles.form}>
              <fieldset disabled={loading}>
                {step === 0 && (
                  <label>
                    Email address
                    <input
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>
                )}
                {step === 1 && (
                  <label>
                    Verification code
                    <input
                      className={styles.code}
                      autoComplete="one-time-code"
                      inputMode="numeric"
                      pattern="[0-9]{8}"
                      maxLength={8}
                      required
                      value={code}
                      onChange={(event) =>
                        setCode(event.target.value.replace(/\D/g, ""))
                      }
                      placeholder="00000000"
                    />
                  </label>
                )}
                {step === 2 && (
                  <>
                    <label>
                      New password
                      <input
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={15}
                        maxLength={128}
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                      />
                    </label>
                    <p className={styles.helper}>
                      Use 15–128 characters. Password managers and paste are
                      supported.
                    </p>
                    <label>
                      Confirm new password
                      <input
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={15}
                        maxLength={128}
                        value={confirmation}
                        onChange={(event) =>
                          setConfirmation(event.target.value)
                        }
                      />
                    </label>
                    <p className={styles.helper}>
                      Verification is temporary. If it expires, request and
                      verify a new code.
                    </p>
                  </>
                )}
                {notice && (
                  <p className={styles.notice} role="status">
                    {notice}
                  </p>
                )}
                {error && (
                  <p className={styles.error} role="alert">
                    {error}
                  </p>
                )}
                <button className={styles.primary} type="submit">
                  {loading
                    ? "Please wait…"
                    : [
                        "Send verification code",
                        "Verify code",
                        "Update password",
                      ][step]}
                </button>
              </fieldset>
            </form>
            <div className={styles.secondaryActions}>
              {step > 0 && (
                <>
                  <button type="button" disabled={loading} onClick={resend}>
                    {step === 1 ? "Request a new code" : "Verify a new code"}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      setStep(0);
                      setNotice("");
                      setError("");
                      setCode("");
                      setPassword("");
                      setConfirmation("");
                    }}
                  >
                    Use a different email
                  </button>
                </>
              )}
              <Link href="/auth">Back to sign in</Link>
            </div>
            <p className={styles.securityNote}>
              Never share your verification code. Changing your password signs
              out your existing sessions.
            </p>
          </>
        )}
      </section>
    </main>
  );
}
