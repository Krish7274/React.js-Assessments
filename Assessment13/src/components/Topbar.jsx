import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Topbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="topbar">
      <div className="topbarInner">
        <Link to="/" className="brand">
          <span className="brandDot" />
          <span>AuthVault</span>
        </Link>

        <nav className="nav">
          {isAuthenticated ? (
            <>
              <NavLink className="navLink" to="/dashboard">
                Dashboard
              </NavLink>
              <NavLink className="navLink" to="/profile">
                Profile
              </NavLink>
              <div className="navDivider" />
              <div className="userChip">
                <span className="userChipDot" />
                <span className="userChipText">{user?.name || "User"}</span>
              </div>
              <button className="btn btnGhost" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <NavLink className="navLink" to="/login">
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}