import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiLogin, apiMe } from "../services/api.js";

const AuthContext = createContext(null);
const STORAGE_KEY = "assessment17_token";

function decodeJwtPayload(token) {
  // basic JWT decode (no signature verification)
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(normalized);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function isTokenExpired(token) {
  const payload = decodeJwtPayload(token);
  if (!payload?.exp) return false; // if no exp, assume not expired (basic)
  const now = Math.floor(Date.now() / 1000);
  return payload.exp <= now;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true);
  const [authError, setAuthError] = useState("");

  const isAuthenticated = !!token;

  useEffect(() => {
    // restore token
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && !isTokenExpired(saved)) {
      setToken(saved);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    setBooting(false);
  }, []);

  // fetch user if token exists
  useEffect(() => {
    let ignore = false;

    async function loadMe() {
      if (!token) {
        setUser(null);
        return;
      }

      // expiry check before API call
      if (isTokenExpired(token)) {
        logout("Session expired. Please login again.");
        return;
      }

      try {
        const me = await apiMe(token);
        if (!ignore) setUser(me);
      } catch (e) {
        // unauthorized or server issue
        logout("Unauthorized. Please login again.");
      }
    }

    loadMe();
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function login(email, password) {
    setAuthError("");
    const result = await apiLogin(email, password);
    if (!result?.token) throw new Error("Token missing from response");
    if (isTokenExpired(result.token)) throw new Error("Token already expired");

    localStorage.setItem(STORAGE_KEY, result.token);
    setToken(result.token);
    setUser(result.user || null);
  }

  function logout(message = "") {
    localStorage.removeItem(STORAGE_KEY);
    setToken("");
    setUser(null);
    setAuthError(message);
  }

  const value = useMemo(
    () => ({
      token,
      user,
      booting,
      authError,
      setAuthError,
      isAuthenticated,
      login,
      logout
    }),
    [token, user, booting, authError, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}