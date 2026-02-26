import React from "react";

export default function UserOrders() {
  const orders = [
    { id: "ORD-11", status: "Delivered", total: 1299 },
    { id: "ORD-12", status: "Processing", total: 799 },
    { id: "ORD-13", status: "Cancelled", total: 499 },
  ];

  const statusClass = (s) => {
    if (s === "Delivered") return "ok";
    if (s === "Processing") return "warn";
    return "bad";
  };

  return (
    <div className="stack">
      <div className="pageTitleRow">
        <h2 className="pageTitle">Orders</h2>
        <span className="pill pillBlue">User Only</span>
      </div>

      <div className="grid2">
        {orders.map((o) => (
          <div key={o.id} className="card panel">
            <div className="rowBetween">
              <div>
                <div className="big">{o.id}</div>
                <div className="muted">Total: ₹{o.total}</div>
              </div>
              <span className={"status " + statusClass(o.status)}>{o.status}</span>
            </div>
            <button className="btn outlineBlue">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}