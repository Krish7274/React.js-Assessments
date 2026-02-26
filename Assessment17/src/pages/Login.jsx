import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login, authError, setAuthError, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = useMemo(() => location.state?.from || "/dashboard", [location.state]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated) {
    navigate("/dashboard", { replace: true });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setAuthError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err?.message || "Login failed");
    } finally {
      setBusy(false);
    }
  }

  function fillDemo() {
    setEmail("demo@user.com");
    setPassword("demo123");
  }

  return (
    <div className="authWrap">
      <div className="left">
        <div className="badge">Assessment 17</div>
        <h1 className="title">Auth + Protected Pages</h1>
        <p className="sub">
          Blue & Yellow theme • JWT stored in localStorage • token expiry check • unauthorized handling.
        </p>

        <div className="infoCard">
          <div className="infoRow">
            <span className="pill">Protected Routes</span>
            <span className="pill">JWT Expiry</span>
            <span className="pill">Env Config</span>
          </div>
          <div className="tip">
            Demo credentials: <b>demo@user.com</b> / <b>demo123</b>
          </div>
          <button type="button" className="btn btnSoft" onClick={fillDemo}>
            Fill Demo Credentials
          </button>
        </div>
      </div>

      <div className="right">
        <form className="panel" onSubmit={onSubmit}>
          <div className="panelHead">
            <h2>Sign in</h2>
            <p>Access your dashboard & profile</p>
          </div>

          {authError ? <div className="alert warn">{authError}</div> : null}
          {error ? <div className="alert">{error}</div> : null}

          <label className="field">
            <span>Email</span>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          <button className="btn btnPrimary" disabled={busy} type="submit">
            {busy ? "Signing in..." : "Login"}
          </button>

          <div className="tiny">
            Tip: If token expires, app logs you out and shows a message.
          </div>
        </form>
      </div>
    </div>
  );
}