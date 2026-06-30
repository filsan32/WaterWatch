import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./components/AdminLayout";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminWaterPoints from "./pages/admin/WaterPoints";
import AdminReports from "./pages/admin/Reports";
import AdminBilling from "./pages/admin/AdminBilling";
import AdminUsers from "./pages/admin/Users";
import AdminAnalytics from "./pages/admin/Analytics";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="water-points" element={<AdminWaterPoints />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="billing" element={<AdminBilling />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="analytics" element={<AdminAnalytics />} />
      </Route>

      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  );
}

export default App;
