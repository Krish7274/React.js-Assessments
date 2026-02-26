import React from "react";
import { Link } from "react-router-dom";

export default function NotFound({ inDashboard }) {
  return (
    <div className="pageCenter">
      <div className="card glass">
        <div className="badge info">404</div>
        <h2 className="title">Page not found</h2>
        <p className="muted">The page you requested doesn’t exist.</p>
        <Link className="btn primary" to={inDashboard ? "/dashboard" : "/"}>
          Go Home
        </Link>
      </div>
    </div>
  );
}