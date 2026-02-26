import React from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="pageHead">
        <h1>Profile</h1>
        <p>Protected page — user details.</p>
      </div>

      <div className="card wide">
        <div className="profileRow">
          <div className="avatar">{(user?.name || "U").slice(0, 1).toUpperCase()}</div>
          <div>
            <div className="big">{user?.name || "User"}</div>
            <div className="muted">{user?.email || "email@example.com"}</div>
          </div>
        </div>

        <div className="divider" />

        <div className="meta">
          <div className="metaItem">
            <div className="muted">Role</div>
            <div className="bold">{user?.role || "User"}</div>
          </div>
          <div className="metaItem">
            <div className="muted">Status</div>
            <div className="bold">Authenticated</div>
          </div>
        </div>
      </div>
    </div>
  );
}