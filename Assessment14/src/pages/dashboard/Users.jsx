import React, { useEffect } from "react";
import { useDashboard } from "../../context/DashboardContext.jsx";
import DataCard from "../../components/DataCard.jsx";
import LoadingBlock from "../../components/LoadingBlock.jsx";

export default function Users() {
  const { users, loading, error, loadUsers } = useDashboard();

  useEffect(() => {
    if (!users) loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isLoading = loading.users;
  const err = error.users;

  return (
    <div className="page">
      <DataCard
        title="Users"
        subtitle="Global state stored in Context API"
        right={
          <button className="btnGoldSmall" onClick={loadUsers} disabled={isLoading}>
            Refresh
          </button>
        }
      >
        {isLoading ? (
          <LoadingBlock lines={5} />
        ) : err ? (
          <div className="errorBox">
            <div className="errorTitle">Error</div>
            <div className="smallMuted">{err}</div>
            <button className="btnGoldSmall" onClick={loadUsers}>
              Try Again
            </button>
          </div>
        ) : (
          <div className="table">
            <div className="row head">
              <div>ID</div>
              <div>Name</div>
              <div>Role</div>
              <div>Status</div>
            </div>

            {(users?.items || []).map((u) => (
              <div className="row" key={u.id}>
                <div className="mono">{u.id}</div>
                <div>{u.name}</div>
                <div>{u.role}</div>
                <div>
                  <span className={`chip ${u.status === "Blocked" ? "danger" : "ok"}`}>{u.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </DataCard>
    </div>
  );
}