"use client";

import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { authRequest, saveUser } from "../../lib/auth/client";

const labels = {
  login: [
    "Welcome back, developer.",
    "Sign in to your developer resume and cover letter workspace.",
  ],
  signup: [
    "Your next role starts here.",
    "Create your account, verify your email, and set up your developer profile.",
  ],
  verify: [
    "Check your inbox.",
    "Enter the eight-digit code we sent to verify your email address.",
  ],
  forgot: [
    "Let's get you back in.",
    "We'll email a code so you can choose a new password.",
  ],
  reset: [
    "Choose a new password.",
    "Enter your emailed code and a new, unique passphrase.",
  ],
};

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [notice, setNotice] = useState("");

  // # One destination handler keeps Google and email authentication aligned.
  // # Tokens never enter component state or browser-readable storage.
  function finish(result) {
    if (result.requiresRegistration) {
      router.push("/onboarding");
    } else {
      saveUser(result.user);
      router.push(
        result.onboardingComplete === false ? "/onboarding" : "/dashboard",
      );
    }
    router.refresh();
  }

  function changeMode(next) {
    setMode(next);
    setPassword("");
    setCode("");
    setNotice("");
  }

  async function googleSuccess(response) {
    setLoading(true);
    try {
      finish(await authRequest("google", { credential: response.credential }));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setNotice("");
    try {
      if (mode === "login") {
        finish(await authRequest("login", { email, password }));
      } else if (mode === "signup") {
        const result = await authRequest("signup", { name, email, password });
        setPassword("");
        setMode("verify");
        setNotice(result.message);
      } else if (mode === "verify") {
        finish(await authRequest("verify-email", { code }));
      } else if (mode === "forgot") {
        const result = await authRequest("forgot-password", { email });
        setMode("reset");
        setNotice(result.message);
      } else {
        const result = await authRequest("reset-password", { code, password });
        changeMode("login");
        setNotice(result.message);
      }
    } catch (error) {
      setNotice(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100 disabled:opacity-60";
  const showPassword = ["login", "signup", "reset"].includes(mode);

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-16">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-center">
        <div className="hidden lg:block">
          <Link
            href="/"
            className="text-sm font-semibold text-slate-500 hover:text-violet-700"
          >
            ← Back to CovGen
          </Link>
          <p className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-violet-600">
            Built for software engineers
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight text-slate-950">
            Your experience.
            <br />A stronger application.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-slate-600">
            Build a role-specific developer resume and a cover letter that
            connects your technical work to the job.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
              Developer resumes
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
              Tailored cover letters
            </span>
          </div>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-10">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-slate-950"
          >
            CovGen<span className="text-violet-600">.</span>
          </Link>
          <h2 className="mt-8 text-3xl font-semibold tracking-tight text-slate-950">
            {labels[mode][0]}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            {labels[mode][1]}
          </p>

          {["login", "signup"].includes(mode) && (
            <>
              <div
                className="mt-7 flex rounded-xl bg-slate-100 p-1"
                aria-label="Account access"
              >
                {["login", "signup"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    disabled={loading}
                    onClick={() => changeMode(tab)}
                    className={
                      "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold " +
                      (mode === tab
                        ? "bg-white text-slate-950 shadow-sm"
                        : "text-slate-500")
                    }
                    aria-pressed={mode === tab}
                  >
                    {tab === "login" ? "Sign in" : "Create account"}
                  </button>
                ))}
              </div>
              <div
                className={
                  "mt-7 flex justify-center " +
                  (loading ? "pointer-events-none opacity-50" : "")
                }
                aria-busy={loading}
              >
                <GoogleLogin
                  onSuccess={googleSuccess}
                  onError={() =>
                    toast.error("Google sign-in failed. Please try again.")
                  }
                  theme="outline"
                  shape="pill"
                  text="continue_with"
                />
              </div>
              <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                or continue with email
                <span className="h-px flex-1 bg-slate-200" />
              </div>
            </>
          )}

          <form onSubmit={submit} className="mt-6 space-y-5">
            <fieldset disabled={loading} className="space-y-5">
              {mode === "signup" && (
                <label className="block text-sm font-medium text-slate-700">
                  Name
                  <input
                    className={inputClass}
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
              )}
              {["login", "signup", "forgot"].includes(mode) && (
                <label className="block text-sm font-medium text-slate-700">
                  Email address
                  <input
                    className={inputClass}
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
              )}
              {["verify", "reset"].includes(mode) && (
                <label className="block text-sm font-medium text-slate-700">
                  Verification code
                  <input
                    className={inputClass + " font-mono tracking-[0.3em]"}
                    autoComplete="one-time-code"
                    inputMode="numeric"
                    pattern="[0-9]{8}"
                    maxLength={8}
                    required
                    value={code}
                    onChange={(event) =>
                      setCode(event.target.value.replace(/\D/g, ""))
                    }
                  />
                  <span className="mt-2 block text-xs font-normal text-slate-500">
                    Your code expires in 10 minutes.
                  </span>
                </label>
              )}
              {showPassword && (
                <label className="block text-sm font-medium text-slate-700">
                  {mode === "reset" ? "New password" : "Password"}
                  <input
                    className={inputClass}
                    type="password"
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                    required
                    minLength={mode === "login" ? 1 : 15}
                    maxLength={128}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  {mode !== "login" && (
                    <span className="mt-2 block text-xs font-normal leading-5 text-slate-500">
                      Use 15–128 characters. A unique passphrase works well.
                      Password managers and paste are supported.
                    </span>
                  )}
                </label>
              )}
              {notice && (
                <p
                  role="status"
                  className="rounded-xl bg-violet-50 p-4 text-sm leading-6 text-violet-900"
                >
                  {notice}
                </p>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-wait disabled:opacity-60"
              >
                {loading
                  ? "Please wait…"
                  : {
                      login: "Sign in",
                      signup: "Verify email and continue",
                      verify: "Verify and set up profile",
                      forgot: "Send reset code",
                      reset: "Update password",
                    }[mode]}
              </button>
            </fieldset>
          </form>

          <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm">
            {mode === "login" ? (
              <button
                type="button"
                disabled={loading}
                onClick={() => changeMode("forgot")}
                className="font-medium text-violet-700 hover:underline"
              >
                Forgot password?
              </button>
            ) : (
              <button
                type="button"
                disabled={loading}
                onClick={() => changeMode("login")}
                className="font-medium text-violet-700 hover:underline"
              >
                Back to sign in
              </button>
            )}
            {mode === "verify" && (
              <button
                type="button"
                disabled={loading}
                onClick={() => changeMode("signup")}
                className="text-slate-500 hover:underline"
              >
                Start again / request a new code
              </button>
            )}
            {mode === "reset" && (
              <button
                type="button"
                disabled={loading}
                onClick={() => changeMode("forgot")}
                className="text-slate-500 hover:underline"
              >
                Request a new code
              </button>
            )}
          </div>
          <p className="mt-8 text-xs leading-5 text-slate-500">
            By continuing, you agree to our{" "}
            <Link href="/terms-and-conditions" className="underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
