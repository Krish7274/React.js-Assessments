import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = useMemo(() => location.state?.from || "/dashboard", [location.state]);

  const [form, setForm] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) {
    navigate("/dashboard", { replace: true });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await login(form);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err?.message || "Login failed");
    } finally {
      setBusy(false);
    }
  }

  function fillDemo() {
    setForm({ email: "demo@user.com", password: "demo123" });
  }

  return (
    <div className="authPage">
      <div className="authHero">
        <div className="heroBadge">Assessment 13</div>
        <h1 className="heroTitle">Secure Login System</h1>
        <p className="heroText">
          Grey + red theme. Protected routes for <b>/dashboard</b> and <b>/profile</b>. Context API auth
          + env-based API setup.
        </p>

        <div className="heroCard">
          <div className="heroCardRow">
            <span className="pill">Context API</span>
            <span className="pill">Protected Routes</span>
            <span className="pill">Env Variables</span>
          </div>
          <div className="heroHint">
            Demo credentials: <b>demo@user.com</b> / <b>demo123</b>
          </div>
          <button type="button" className="btn btnSoft" onClick={fillDemo}>
            Fill Demo Credentials
          </button>
        </div>
      </div>

      <div className="authPanel">
        <form className="glassCard" onSubmit={handleSubmit}>
          <div className="cardHeader">
            <h2>Welcome back</h2>
            <p>Login to continue</p>
          </div>

          {error ? <div className="alert">{error}</div> : null}

          <label className="field">
            <span className="label">Email</span>
            <input
              className="input"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              required
            />
          </label>

          <label className="field">
            <span className="label">Password</span>
            <input
              className="input"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              required
            />
          </label>

          <button className="btn btnPrimary" type="submit" disabled={busy}>
            {busy ? "Signing in..." : "Login"}
          </button>

          <div className="tinyNote">
            Tip: Protected pages auto-redirect to Login when not authenticated.
          </div>
        </form>
      </div>
    </div>
  );
}