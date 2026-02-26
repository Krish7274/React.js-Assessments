import React, { useEffect } from "react";
import { useDashboard } from "../../context/DashboardContext.jsx";
import StatCard from "../../components/StatCard.jsx";
import DataCard from "../../components/DataCard.jsx";
import LoadingBlock from "../../components/LoadingBlock.jsx";

export default function Overview() {
  const { overview, loading, error, loadOverview } = useDashboard();

  useEffect(() => {
    if (!overview) loadOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isLoading = loading.overview;
  const err = error.overview;

  return (
    <div className="page">
      <div className="grid4">
        <StatCard label="Revenue" value={overview ? `₹${overview.stats.revenue.toLocaleString("en-IN")}` : "—"} hint="This month" />
        <StatCard label="Orders" value={overview ? overview.stats.orders : "—"} hint="Total orders" />
        <StatCard label="Users" value={overview ? overview.stats.users : "—"} hint="Active users" />
        <StatCard label="Conversion" value={overview ? `${overview.stats.conversion}%` : "—"} hint="Estimated" />
      </div>

      <div className="grid2">
        <DataCard
          title="Visualization Placeholder"
          subtitle="Chart UI placeholder (no chart library required)"
          right={
            <button className="btnGhost" onClick={loadOverview} disabled={isLoading}>
              Refresh
            </button>
          }
        >
          {isLoading ? (
            <LoadingBlock lines={4} />
          ) : err ? (
            <div className="errorBox">
              <div className="errorTitle">Error</div>
              <div className="smallMuted">{err}</div>
              <button className="btnGoldSmall" onClick={loadOverview}>
                Try Again
              </button>
            </div>
          ) : (
            <div className="chartPlaceholder">
              <div className="chartTop">
                <span className="goldDot" />
                <span className="smallMuted">{overview?.chart?.label}</span>
              </div>
              <div className="bars">
                {(overview?.chart?.points || [8, 14, 10, 18, 12, 22, 16]).map((v, idx) => (
                  <div key={idx} className="barWrap">
                    <div className="bar" style={{ height: `${v * 4}px` }} />
                  </div>
                ))}
              </div>
              <div className="smallMuted">Bars are just placeholders.</div>
            </div>
          )}
        </DataCard>

        <DataCard title="Recent Activity" subtitle="Latest updates (placeholder list)">
          {isLoading ? (
            <LoadingBlock lines={4} />
          ) : err ? (
            <div className="smallMuted">Cannot load activity because overview failed.</div>
          ) : (
            <div className="list">
              {(overview?.activity || []).map((a) => (
                <div className="listItem" key={a.id}>
                  <div className="bullet" />
                  <div className="listText">
                    <div>{a.text}</div>
                    <div className="smallMuted">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DataCard>
      </div>
    </div>
  );
}