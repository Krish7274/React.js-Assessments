import React from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="pageHead">
        <h1>Dashboard</h1>
        <p>Protected page — only logged in users can see this.</p>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Session</h3>
          <div className="big">{user?.name || "User"}</div>
          <div className="muted">{user?.email}</div>
        </div>

        <div className="card">
          <h3>Security</h3>
          <div className="muted">JWT stored in localStorage + expiry check.</div>
          <div className="spark" />
        </div>

        <div className="card">
          <h3>API Handling</h3>
          <div className="muted">Unauthorized responses trigger logout.</div>
          <div className="spark yellow" />
        </div>
      </div>
    </div>
  );
}