import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest } from "../services/authApi.js";

const AuthContext = createContext(null);

const STORAGE_KEY = "assessment13_auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { name, email, token }
  const [loading, setLoading] = useState(true);

  // Load from localStorage on app start
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.token) setUser(parsed);
      }
    } catch (e) {
      console.warn("Auth storage parse failed:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const isAuthenticated = !!user?.token;

  async function login({ email, password }) {
    const data = await loginRequest({ email, password });
    // data: { token, name, email }
    setUser(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated,
      login,
      logout
    }),
    [user, loading, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}