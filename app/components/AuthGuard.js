"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { authRequest, saveUser } from "../../lib/auth/client";

const PROTECTED_ROUTES = [
  "/dashboard",
  "/profile",
  "/onboarding",
  "/resumes",
  "/usage",
  "/purchases",
];

// # Client routing is a convenience only: APIs independently verify the HttpOnly
// # session and server-side revocation. Never authorize using cached profile data.
export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorizedPath, setAuthorizedPath] = useState("");

  useEffect(() => {
    let cancelled = false;
    const protectedRoute = PROTECTED_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(route + "/"),
    );
    if (!protectedRoute) return;
    async function check() {
      try {
        if (pathname === "/onboarding") {
          try {
            await authRequest("registration");
            if (!cancelled) setAuthorizedPath(pathname);
            return;
          } catch {
            // # Completed legacy accounts can still update onboarding.
          }
        }
        const result = await authRequest("session");
        if (!cancelled) {
          saveUser(result.user);
          setAuthorizedPath(pathname);
        }
      } catch {
        if (!cancelled) {
          localStorage.removeItem("user");
          localStorage.removeItem("token");
          localStorage.removeItem("registrationToken");
          router.replace("/auth");
        }
      }
    }
    check();
    return () => {
      cancelled = true;
    };
  }, [pathname, router]);

  const protectedRoute = PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );
  if (protectedRoute && authorizedPath !== pathname) {
    return (
      <div
        className="flex min-h-[60vh] items-center justify-center text-sm text-slate-500"
        role="status"
      >
        Opening your workspace…
      </div>
    );
  }
  return children;
}
