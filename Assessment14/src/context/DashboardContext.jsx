import React, { createContext, useContext, useMemo, useState } from "react";
import { fetchOverview, fetchProducts, fetchUsers } from "../services/api.js";

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [overview, setOverview] = useState(null);
  const [products, setProducts] = useState(null);
  const [users, setUsers] = useState(null);

  const [loading, setLoading] = useState({
    overview: false,
    products: false,
    users: false
  });

  const [error, setError] = useState({
    overview: "",
    products: "",
    users: ""
  });

  async function loadOverview() {
    setLoading((p) => ({ ...p, overview: true }));
    setError((p) => ({ ...p, overview: "" }));
    try {
      const data = await fetchOverview();
      setOverview(data);
    } catch (e) {
      setError((p) => ({ ...p, overview: e?.message || "Failed to load overview" }));
    } finally {
      setLoading((p) => ({ ...p, overview: false }));
    }
  }

  async function loadProducts() {
    setLoading((p) => ({ ...p, products: true }));
    setError((p) => ({ ...p, products: "" }));
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (e) {
      setError((p) => ({ ...p, products: e?.message || "Failed to load products" }));
    } finally {
      setLoading((p) => ({ ...p, products: false }));
    }
  }

  async function loadUsers() {
    setLoading((p) => ({ ...p, users: true }));
    setError((p) => ({ ...p, users: "" }));
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (e) {
      setError((p) => ({ ...p, users: e?.message || "Failed to load users" }));
    } finally {
      setLoading((p) => ({ ...p, users: false }));
    }
  }

  const value = useMemo(
    () => ({
      overview,
      products,
      users,
      loading,
      error,
      loadOverview,
      loadProducts,
      loadUsers
    }),
    [overview, products, users, loading, error]
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used inside DashboardProvider");
  return ctx;
}