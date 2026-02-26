import React from "react";

export default function StatCard({ label, value, hint }) {
  return (
    <div className="card statCard">
      <div className="cardLabel">{label}</div>
      <div className="cardValue">{value}</div>
      {hint ? <div className="cardHint">{hint}</div> : null}
    </div>
  );
}