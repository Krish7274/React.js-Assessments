import React from "react";
import { useLocation } from "react-router-dom";

function titleFromPath(pathname) {
  if (pathname.includes("/overview")) return "Overview";
  if (pathname.includes("/products")) return "Products";
  if (pathname.includes("/users")) return "Users";
  return "Dashboard";
}

export default function Topbar() {
  const { pathname } = useLocation();
  const title = titleFromPath(pathname);

  return (
    <header className="topbar">
      <div>
        <div className="topTitle">{title}</div>
        <div className="topSub">Nested routes • Axios • Context API</div>
      </div>

      <div className="topRight">
        <div className="searchPill">
          <span className="dot" />
          <span className="smallMuted">Search placeholder</span>
        </div>
        <div className="profilePill">
          <span className="avatar">K</span>
          <span className="smallMuted">Krish</span>
        </div>
      </div>
    </header>
  );
}