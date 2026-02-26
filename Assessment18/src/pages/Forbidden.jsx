import React from "react";
import { Link } from "react-router-dom";

export default function Forbidden() {
  return (
    <div className="pageCenter">
      <div className="card glass">
        <div className="badge danger">403</div>
        <h2 className="title">Forbidden</h2>
        <p className="muted">You don’t have permission to access this page.</p>
        <Link className="btn primary" to="/dashboard">
          Go back to Dashboard
        </Link>
      </div>
    </div>
  );
}