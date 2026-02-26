import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <div className="homeCard">
        <div className="homeBadge">Assessment 14</div>
        <h1 className="homeTitle">Dashboard UI</h1>
        <p className="homeText">
          Grey + Gold theme dashboard with nested routes, Axios fetch, loading/error states, Context global state,
          sidebar + topbar + reusable cards.
        </p>

        <Link className="btnGold" to="/dashboard/overview">
          Open Dashboard
        </Link>
      </div>
    </div>
  );
}