import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="pageHeader">
        <h1>Dashboard</h1>
        <p>Only authenticated users can access this page.</p>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Session</h3>
          <p className="muted">Logged in as</p>
          <div className="bigText">{user?.name}</div>
          <div className="muted">{user?.email}</div>
        </div>

        <div className="card">
          <h3>Protected Links</h3>
          <p className="muted">Try navigating to Profile.</p>
          <Link className="btn btnSoft inline" to="/profile">
            Go to Profile
          </Link>
        </div>

        <div className="card">
          <h3>Theme</h3>
          <p className="muted">Grey base with red highlights.</p>
          <div className="swatches">
            <span className="swatch s1" />
            <span className="swatch s2" />
            <span className="swatch s3" />
          </div>
        </div>
      </div>
    </div>
  );
}