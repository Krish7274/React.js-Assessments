import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Sidebar() {
  const { role } = useAuth();

  const linkClass = ({ isActive }) => "navItem" + (isActive ? " active" : "");

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">
          <span className="dot blue" />
          <span className="dot red" />
        </div>
        <div>
          <div className="brandName">BlueRed</div>
          <div className="brandSub">Role Dashboard</div>
        </div>
      </div>

      <div className="nav">
        {/* Show links based on role (UI-level protection) */}
        {role === "Admin" && (
          <>
            <div className="navLabel">Admin</div>
            <NavLink to="/dashboard/admin/users" className={linkClass}>
              Manage Users
            </NavLink>
            <NavLink to="/dashboard/admin/products" className={linkClass}>
              Products
            </NavLink>
          </>
        )}

        {role === "User" && (
          <>
            <div className="navLabel">User</div>
            <NavLink to="/dashboard/user/profile" className={linkClass}>
              Profile
            </NavLink>
            <NavLink to="/dashboard/user/orders" className={linkClass}>
              Orders
            </NavLink>
          </>
        )}

        <div className="divider" />

        <div className="navHint">
          <div className="badge info">Security</div>
          <p className="muted">
            Routes are protected too. Even if someone types an Admin URL, they’ll be blocked.
          </p>
        </div>
      </div>
    </aside>
  );
}