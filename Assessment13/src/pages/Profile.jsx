import React from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="pageHeader">
        <h1>Profile</h1>
        <p>This is also a protected route.</p>
      </div>

      <div className="card cardWide">
        <div className="profileRow">
          <div className="avatar">
            <span>{(user?.name || "U").slice(0, 1).toUpperCase()}</span>
          </div>
          <div>
            <div className="bigText">{user?.name}</div>
            <div className="muted">{user?.email}</div>
          </div>
        </div>

        <div className="divider" />

        <div className="metaGrid">
          <div className="metaItem">
            <div className="muted">Role</div>
            <div className="metaValue">User</div>
          </div>
          <div className="metaItem">
            <div className="muted">Access</div>
            <div className="metaValue">Authenticated</div>
          </div>
          <div className="metaItem">
            <div className="muted">Token</div>
            <div className="metaValue mono">{user?.token}</div>
          </div>
        </div>
      </div>
    </div>
  );
}