import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Forbidden from "./pages/Forbidden.jsx";
import NotFound from "./pages/NotFound.jsx";

import DashboardLayout from "./components/DashboardLayout.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";

import ProtectedRoute from "./auth/ProtectedRoute.jsx";

import AdminManageUsers from "./pages/AdminManageUsers.jsx";
import AdminProducts from "./pages/AdminProducts.jsx";
import UserProfile from "./pages/UserProfile.jsx";
import UserOrders from "./pages/UserOrders.jsx";
import { useAuth } from "./auth/AuthContext.jsx";

export default function App() {
  const { isAuthed } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Navigate to={isAuthed ? "/dashboard" : "/login"} replace />} />
      <Route path="/login" element={<Login />} />

      <Route path="/forbidden" element={<Forbidden />} />

      {/* Everything inside dashboard shares same layout */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <ErrorBoundary>
              <DashboardLayout />
            </ErrorBoundary>
          </ProtectedRoute>
        }
      >
        {/* Default dashboard redirect based on role */}
        <Route index element={<RoleHomeRedirect />} />

        {/* Admin routes */}
        <Route
          path="admin/users"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/products"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminProducts />
            </ProtectedRoute>
          }
        />

        {/* User routes */}
        <Route
          path="user/profile"
          element={
            <ProtectedRoute allowedRoles={["User"]}>
              <UserProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="user/orders"
          element={
            <ProtectedRoute allowedRoles={["User"]}>
              <UserOrders />
            </ProtectedRoute>
          }
        />

        {/* Catch unknown nested routes */}
        <Route path="*" element={<NotFound inDashboard />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function RoleHomeRedirect() {
  const { role } = useAuth();
  if (role === "Admin") return <Navigate to="/dashboard/admin/users" replace />;
  return <Navigate to="/dashboard/user/profile" replace />;
}