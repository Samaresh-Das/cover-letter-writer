// # The cached user is display data only. All authorization is checked by the
// # server using HttpOnly cookies; no reusable credential lives in localStorage.
function clearLegacyCredentials() {
  for (const name of ["token", "registrationToken"]) {
    localStorage.removeItem(name);
    document.cookie = name + "=; path=/; max-age=0; SameSite=Lax";
  }
}

export function saveUser(user) {
  clearLegacyCredentials();
  localStorage.setItem("user", JSON.stringify(user));
  window.dispatchEvent(new Event("userUpdated"));
}

export async function authRequest(action, data) {
  const response = await fetch("/api/backend/auth/" + action, {
    method: data === undefined ? "GET" : "POST",
    headers: data === undefined ? {} : { "Content-Type": "application/json" },
    ...(data === undefined ? {} : { body: JSON.stringify(data) }),
    cache: "no-store",
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Please try again.");
  return result;
}

export async function signOut() {
  // # Clear display state only after the server confirms session revocation.
  await authRequest("logout", {});
  clearLegacyCredentials();
  localStorage.removeItem("user");
  window.dispatchEvent(new Event("userUpdated"));
  window.location.assign("/");
}
