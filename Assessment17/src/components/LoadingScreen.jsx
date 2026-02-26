import React from "react";

export default function LoadingScreen() {
  return (
    <div className="center">
      <div className="panel">
        <div className="loadingTitle">Loading session…</div>
        <div className="bar" />
        <div className="bar short" />
      </div>
    </div>
  );
}