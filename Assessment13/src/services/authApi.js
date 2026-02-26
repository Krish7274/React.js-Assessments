const BASE_URL = import.meta.env.VITE_AUTH_API_BASE_URL || "";
const USE_DEMO = String(import.meta.env.VITE_USE_DEMO_AUTH || "true") === "true";

/**
 * Expected real API response format (recommended):
 * POST {BASE_URL}/login
 * body: { email, password }
 * returns: { token, name, email }
 */
export async function loginRequest({ email, password }) {
  if (USE_DEMO) {
    // ✅ Demo mode (no backend needed)
    await sleep(500);

    if (email === "demo@user.com" && password === "demo123") {
      return {
        token: "demo-token-123",
        name: "Demo User",
        email
      };
    }
    throw new Error("Invalid credentials. Try demo@user.com / demo123");
  }

  // ✅ Real API mode
  if (!BASE_URL) throw new Error("VITE_AUTH_API_BASE_URL is missing in .env");

  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    // ignore json parse errors
  }

  if (!res.ok) {
    const msg = payload?.message || "Login failed. Check API or credentials.";
    throw new Error(msg);
  }

  if (!payload?.token) throw new Error("API response missing token");
  return payload;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}