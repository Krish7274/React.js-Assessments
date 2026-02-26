import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Topbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="topbarInner">
        <div className="brand">
          <span className="brandDot" />
          <span>BlueShield</span>
        </div>

        <nav className="nav">
          {isAuthenticated ? (
            <>
              <NavLink className="link" to="/dashboard">
                Dashboard
              </NavLink>
              <NavLink className="link" to="/profile">
                Profile
              </NavLink>

              <div className="chip">
                <span className="chipDot" />
                <span>{user?.name || "User"}</span>
              </div>

              <button
                className="btn btnGhost"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink className="link" to="/login">
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}