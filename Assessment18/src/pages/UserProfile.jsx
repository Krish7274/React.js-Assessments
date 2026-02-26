import React from "react";
import { useAuth } from "../auth/AuthContext.jsx";

export default function UserProfile() {
  const { user, role } = useAuth();

  return (
    <div className="stack">
      <div className="pageTitleRow">
        <h2 className="pageTitle">Profile</h2>
        <span className="pill pillBlue">{role}</span>
      </div>

      <div className="card panel">
        <div className="profileHero">
          <div className="avatar">{(user?.username?.[0] || "U").toUpperCase()}</div>
          <div>
            <div className="big">{user?.username}</div>
            <div className="muted">Role: {role}</div>
          </div>
        </div>

        <div className="hr" />

        <div className="grid2">
          <div className="miniCard">
            <div className="miniTitle blueText">Blue Theme</div>
            <div className="muted">User screens highlight blue accents.</div>
          </div>
          <div className="miniCard">
            <div className="miniTitle redText">Security</div>
            <div className="muted">Admin links are hidden from User.</div>
          </div>
        </div>
      </div>
    </div>
  );
}