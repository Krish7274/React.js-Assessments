const BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
const LOGIN_PATH = import.meta.env.VITE_AUTH_LOGIN_PATH || "/auth/login";
const ME_PATH = import.meta.env.VITE_AUTH_ME_PATH || "/auth/me";
const USE_DEMO = String(import.meta.env.VITE_USE_DEMO || "true") === "true";

// DEMO: token with exp in the future (fake JWT format for expiry demo)
function makeDemoJwt() {
  const header = btoa(JSON.stringify({ alg: "none", typ: "JWT" }));
  const exp = Math.floor(Date.now() / 1000) + 60 * 60; // 1 hour
  const payload = btoa(JSON.stringify({ sub: "demo", name: "Demo User", exp }));
  return `${header}.${payload}.`;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function apiLogin(email, password) {
  if (USE_DEMO) {
    await sleep(450);
    if (email === "demo@user.com" && password === "demo123") {
      return {
        token: makeDemoJwt(),
        user: { name: "Demo User", email }
      };
    }
    throw new Error("Invalid credentials. Try demo@user.com / demo123");
  }

  if (!BASE_URL) throw new Error("VITE_API_BASE_URL missing in .env");

  const res = await fetch(`${BASE_URL}${LOGIN_PATH}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // ignore
  }

  if (!res.ok) {
    throw new Error(data?.message || "Login failed");
  }

  // Expected: { token, user }
  return data;
}

export async function apiMe(token) {
  if (USE_DEMO) {
    await sleep(250);
    return { name: "Demo User", email: "demo@user.com", role: "User" };
  }

  const res = await fetch(`${BASE_URL}${ME_PATH}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (res.status === 401 || res.status === 403) {
    // ✅ handle unauthorized API responses
    throw new Error("Unauthorized");
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    // ignore
  }

  if (!res.ok) throw new Error(data?.message || "Failed to load profile");

  return data;
}