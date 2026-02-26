import React, { useEffect } from "react";
import { useDashboard } from "../../context/DashboardContext.jsx";
import DataCard from "../../components/DataCard.jsx";
import LoadingBlock from "../../components/LoadingBlock.jsx";

export default function Products() {
  const { products, loading, error, loadProducts } = useDashboard();

  useEffect(() => {
    if (!products) loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isLoading = loading.products;
  const err = error.products;

  return (
    <div className="page">
      <DataCard
        title="Products"
        subtitle="Fetched using Axios (mock/real via env)"
        right={
          <button className="btnGoldSmall" onClick={loadProducts} disabled={isLoading}>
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
            <button className="btnGoldSmall" onClick={loadProducts}>
              Try Again
            </button>
          </div>
        ) : (
          <div className="table">
            <div className="row head">
              <div>ID</div>
              <div>Name</div>
              <div>Price</div>
              <div>Status</div>
            </div>

            {(products?.items || []).map((p) => (
              <div className="row" key={p.id}>
                <div className="mono">{p.id}</div>
                <div>{p.name}</div>
                <div>₹{p.price.toLocaleString("en-IN")}</div>
                <div>
                  <span className={`chip ${p.status === "Low Stock" ? "warn" : "ok"}`}>{p.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </DataCard>
    </div>
  );
}