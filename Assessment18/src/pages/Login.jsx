import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Login() {
  const [role, setRole] = useState("User");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/dashboard";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!role) {
      setError("Please select a role.");
      return;
    }

    setError("");
    login({ role, username });

    // Redirect to where user tried to go OR dashboard
    navigate(from, { replace: true });
  };

  return (
    <div className="pageCenter">
      <div className="card split">
        <div className="splitLeft">
          <div className="badge info">ReactJS</div>
          <h1 className="title">Role-Based Dashboard</h1>
          <p className="muted">
            Choose a role and enter the dashboard. This demo uses localStorage (simple auth).
          </p>

          <div className="miniGrid">
            <div className="miniCard">
              <div className="miniTitle blueText">Admin</div>
              <div className="muted">Manage Users, Products</div>
            </div>
            <div className="miniCard">
              <div className="miniTitle redText">User</div>
              <div className="muted">Profile, Orders</div>
            </div>
          </div>
        </div>

        <div className="splitRight">
          <form onSubmit={handleSubmit} className="formBox">
            <div className="formTitle">Login</div>

            <label className="label">Username (optional)</label>
            <input
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Krish Patel"
            />

            <label className="label">Select Role</label>
            <div className="segmented">
              <button
                type="button"
                className={"segBtn " + (role === "User" ? "activeBlue" : "")}
                onClick={() => setRole("User")}
              >
                User
              </button>
              <button
                type="button"
                className={"segBtn " + (role === "Admin" ? "activeRed" : "")}
                onClick={() => setRole("Admin")}
              >
                Admin
              </button>
            </div>

            {error && <div className="alert">{error}</div>}

            <button className="btn primary wide" type="submit">
              Enter Dashboard →
            </button>

            <div className="helper muted">
              Tip: Try Admin and open <b>/dashboard/admin/users</b>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}