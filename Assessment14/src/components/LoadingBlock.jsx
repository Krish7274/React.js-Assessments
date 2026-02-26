import React from "react";

export default function LoadingBlock({ lines = 3 }) {
  return (
    <div className="loadingBlock">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`shimmerLine ${i === 0 ? "w70" : i === lines - 1 ? "w55" : "w100"}`} />
      ))}
    </div>
  );
}