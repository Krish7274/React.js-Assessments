import React from "react";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Header() {
  const { user, role, logout } = useAuth();

  return (
    <header className="header">
      <div>
        <div className="kicker">Assessment 18 • Role Dashboard</div>
        <div className="headline">
          Welcome, <span className="accent">{user?.username}</span>
        </div>
      </div>

      <div className="headerRight">
        <span className={`pill ${role === "Admin" ? "pillRed" : "pillBlue"}`}>{role}</span>
        <button className="btn danger" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}