import { isIP } from "node:net";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// # This fixed-destination proxy keeps credentials in HttpOnly same-origin
// # cookies. Browser requests never receive JWTs or the private upstream key.
const allowedRoots = new Set([
  "auth",
  "users",
  "resumes",
  "generate",
  "pricing",
  "payment",
  "coverletters",
  "contact",
]);
const cookieNames = new Set([
  "covgen_access",
  "covgen_refresh",
  "covgen_registration",
  "covgen_pending",
]);

function cookieHeader(request) {
  return request.cookies
    .getAll()
    .filter(({ name }) => cookieNames.has(name))
    .map(({ name, value }) => `${name}=${encodeURIComponent(value)}`)
    .join("; ");
}

function applyCookies(headers, updates) {
  const jar = new Map(
    headers
      .split("; ")
      .filter(Boolean)
      .map((part) => {
        const i = part.indexOf("=");
        return [part.slice(0, i), part.slice(i + 1)];
      }),
  );
  for (const cookie of updates) {
    const part = cookie.split(";")[0];
    const i = part.indexOf("=");
    jar.set(part.slice(0, i), part.slice(i + 1));
  }
  return [...jar].map(([name, value]) => `${name}=${value}`).join("; ");
}

async function proxy(request, context) {
  const { path: requestedPath } = await context.params;
  const path =
    requestedPath[0] === "api" ? requestedPath.slice(1) : requestedPath;
  if (
    !allowedRoots.has(path[0]) ||
    path.some(
      (part) => !part || part === "." || part === ".." || /[\\/]/.test(part),
    )
  ) {
    return NextResponse.json({ message: "Route not found." }, { status: 404 });
  }
  const frontend = new URL(process.env.FRONTEND_URL || "http://localhost:3000");
  const mutation = !["GET", "HEAD"].includes(request.method);
  // # Reject cross-site mutations even if an attacker can induce cookie-bearing
  // # requests. Origin checks are repeated by Express; SameSite is defense in depth.
  if (
    mutation &&
    (request.headers.get("origin") !== frontend.origin ||
      request.headers.get("sec-fetch-site") === "cross-site")
  ) {
    return NextResponse.json(
      { message: "Request origin not allowed." },
      { status: 403 },
    );
  }
  if (!process.env.API_BASE_URL || !process.env.API_PROXY_SECRET) {
    return NextResponse.json(
      { message: "The service is not configured. Please try again later." },
      { status: 503 },
    );
  }
  const upstream = new URL(process.env.API_BASE_URL);
  if (process.env.NODE_ENV === "production" && upstream.protocol !== "https:") {
    return NextResponse.json(
      { message: "The service is unavailable." },
      { status: 503 },
    );
  }
  const url = new URL(
    `/api/${path.map(encodeURIComponent).join("/")}${request.nextUrl.search}`,
    upstream,
  );
  // # Trust only the IP header overwritten by the configured hosting edge. Never
  // # pass arbitrary browser X-Forwarded-For through as a trusted client address.
  const ipHeader = process.env.AUTH_CLIENT_IP_HEADER;
  if (
    ipHeader &&
    !["x-vercel-forwarded-for", "cf-connecting-ip"].includes(ipHeader)
  ) {
    return NextResponse.json(
      { message: "Secure request routing is not configured." },
      { status: 503 },
    );
  }
  const candidate = ipHeader
    ? request.headers.get(ipHeader)?.split(",")[0]?.trim()
    : "127.0.0.1";
  if (
    (process.env.NODE_ENV === "production" && !ipHeader) ||
    !candidate ||
    !isIP(candidate)
  ) {
    return NextResponse.json(
      { message: "Secure request routing is not configured." },
      { status: 503 },
    );
  }
  let cookie = cookieHeader(request);
  const headers = new Headers({
    "x-covgen-client-ip": candidate,
    "x-covgen-proxy": process.env.API_PROXY_SECRET,
    origin: frontend.origin,
    cookie,
  });
  for (const name of ["content-type", "accept", "range"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  // # Bound buffering supports the existing 5 MB resume upload limit. No caller
  // # controlled host, Authorization header, redirect, or forwarding header passes.
  const maxBytes = 12 * 1024 * 1024;
  if (Number(request.headers.get("content-length")) > maxBytes)
    return NextResponse.json(
      { message: "File is too large." },
      { status: 413 },
    );
  let body;
  if (mutation && request.body) {
    const chunks = [];
    let size = 0;
    const reader = request.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return NextResponse.json(
          { message: "File is too large." },
          { status: 413 },
        );
      }
      chunks.push(Buffer.from(value));
    }
    body = Buffer.concat(chunks);
  }
  const call = () =>
    fetch(url, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(180000),
    });
  let updates = [];
  try {
    let result = await call();
    if (result.status === 401 && !path[0].startsWith("auth")) {
      const error = await result
        .clone()
        .json()
        .catch(() => ({}));
      if (
        error.code === "ACCESS_EXPIRED" &&
        request.cookies.has("covgen_refresh")
      ) {
        const refreshed = await fetch(new URL("/api/auth/refresh", upstream), {
          method: "POST",
          headers,
          cache: "no-store",
          redirect: "manual",
          signal: AbortSignal.timeout(15000),
        });
        updates = refreshed.headers.getSetCookie();
        if (refreshed.ok) {
          cookie = applyCookies(cookie, updates);
          headers.set("cookie", cookie);
          result = await call();
        } else {
          result = refreshed;
        }
      }
    }
    // # Session discovery also renews expired access cookies. It is intentionally
    // # the only auth GET allowed to trigger a refresh, never signup verification.
    if (
      result.status === 401 &&
      path.join("/") === "auth/session" &&
      request.cookies.has("covgen_refresh")
    ) {
      const error = await result
        .clone()
        .json()
        .catch(() => ({}));
      if (error.code === "ACCESS_EXPIRED") {
        const refreshed = await fetch(new URL("/api/auth/refresh", upstream), {
          method: "POST",
          headers,
          cache: "no-store",
          redirect: "manual",
          signal: AbortSignal.timeout(15000),
        });
        updates = refreshed.headers.getSetCookie();
        if (refreshed.ok) {
          headers.set("cookie", applyCookies(cookie, updates));
          result = await call();
        } else result = refreshed;
      }
    }
    const response = new NextResponse(result.body, { status: result.status });
    for (const name of [
      "content-type",
      "content-disposition",
      "retry-after",
      "ratelimit",
      "ratelimit-policy",
    ]) {
      const value = result.headers.get(name);
      if (value) response.headers.set(name, value);
    }
    response.headers.set("Cache-Control", "no-store");
    for (const value of [...updates, ...result.headers.getSetCookie()])
      response.headers.append("Set-Cookie", value);
    return response;
  } catch {
    return NextResponse.json(
      { message: "The service could not be reached. Please try again." },
      { status: 502 },
    );
  }
}

export {
  proxy as GET,
  proxy as POST,
  proxy as PATCH,
  proxy as DELETE,
  proxy as PUT,
};
