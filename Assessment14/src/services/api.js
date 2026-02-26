import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
const USE_MOCK = String(import.meta.env.VITE_USE_MOCK || "true") === "true";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 12000
});

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Recommended real endpoints (if you have backend):
 * GET /dashboard/overview -> { stats, chart, activity }
 * GET /dashboard/products -> { items: [...] }
 * GET /dashboard/users -> { items: [...] }
 */

export async function fetchOverview() {
  if (USE_MOCK) {
    await sleep(600);
    return {
      stats: {
        revenue: 128450,
        orders: 3421,
        users: 892,
        conversion: 3.7
      },
      chart: {
        label: "Sales Trend (Placeholder)",
        points: [12, 18, 9, 22, 15, 30, 24]
      },
      activity: [
        { id: 1, text: "New order received (#A1024)", time: "2m ago" },
        { id: 2, text: "User signed up (krish@...)", time: "18m ago" },
        { id: 3, text: "Product stock updated", time: "1h ago" }
      ]
    };
  }

  const res = await api.get("/dashboard/overview");
  return res.data;
}

export async function fetchProducts() {
  if (USE_MOCK) {
    await sleep(650);
    return {
      items: [
        { id: "P-1001", name: "Golden Lamp", price: 2499, status: "Active" },
        { id: "P-1002", name: "Grey Desk", price: 7999, status: "Active" },
        { id: "P-1003", name: "Premium Chair", price: 12999, status: "Low Stock" }
      ]
    };
  }

  const res = await api.get("/dashboard/products");
  return res.data;
}

export async function fetchUsers() {
  if (USE_MOCK) {
    await sleep(700);
    return {
      items: [
        { id: "U-01", name: "Krish Patel", role: "Admin", status: "Active" },
        { id: "U-02", name: "Yash Patel", role: "User", status: "Active" },
        { id: "U-03", name: "Dhruv Tandel", role: "User", status: "Blocked" }
      ]
    };
  }

  const res = await api.get("/dashboard/users");
  return res.data;
}