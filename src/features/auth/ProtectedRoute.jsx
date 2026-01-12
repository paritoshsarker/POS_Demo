import React from "react";
import { useSelector } from "react-redux";
import { Navigate,Outlet } from "react-router-dom";
import Layout from "../../component/Layout";
import { hasPermission } from "../../utils/hasPermission";

const ProtectedRoute = ({ permission,children,layout }) => {
const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
const permissions = useSelector((state) => state.auth.permissions);
const loading = useSelector((state) => state.auth.loading);
  // 1️⃣ Check authentication
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

   // ⏳ Still fetching permissions → wait
  if (loading) {
    return <div>Loading...</div>; // can replace with a spinner
  }

  // 2️⃣ Check authorization (only if permission is required)
  if (permission && (!permissions || !hasPermission(permissions, permission))) {
    return <Navigate to="/unauthorized" />;
  }

  // If Layout is provided, wrap Outlet with it
  return layout ? (
    <Layout>
      <Outlet />
    </Layout>
  ) : (
    <Outlet />
  );
};

export default ProtectedRoute;
