import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logoMark" />
        <div>
          <div className="logoTitle">GoldBoard</div>
          <div className="logoSub">Dashboard UI</div>
        </div>
      </div>

      <nav className="sideNav">
        <NavLink className="sideLink" to="/dashboard/overview">
          Overview
        </NavLink>
        <NavLink className="sideLink" to="/dashboard/products">
          Products
        </NavLink>
        <NavLink className="sideLink" to="/dashboard/users">
          Users
        </NavLink>
      </nav>

      <div className="sideFooter">
        <div className="badge">Grey ✦ Gold Theme</div>
        <div className="smallMuted">Assessment 14</div>
      </div>
    </aside>
  );
}