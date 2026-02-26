import React, { useState } from "react";

export default function AdminManageUsers() {
  const [users, setUsers] = useState([
    { id: 1, name: "Krish", status: "Active" },
    { id: 2, name: "Dhruv", status: "Inactive" },
    { id: 3, name: "Yash", status: "Active" },
  ]);

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u))
    );
  };

  return (
    <div className="stack">
      <div className="pageTitleRow">
        <h2 className="pageTitle">Manage Users</h2>
        <span className="pill pillRed">Admin Only</span>
      </div>

      <div className="grid2">
        {users.map((u) => (
          <div key={u.id} className="card panel">
            <div className="rowBetween">
              <div>
                <div className="big">{u.name}</div>
                <div className="muted">User ID: {u.id}</div>
              </div>
              <span className={"status " + (u.status === "Active" ? "ok" : "bad")}>{u.status}</span>
            </div>

            <button className="btn outlineRed" onClick={() => toggleStatus(u.id)}>
              Toggle Status
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}