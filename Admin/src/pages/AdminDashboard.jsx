// Update your AdminDashboard routes
// src/pages/AdminDashboard.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import DashboardOverview from '../components/admin/DashboardOverview';
import IssueManagement from '../components/admin/IssueManagement';
import AnalyticsDashboard from '../components/admin/AnalyticsDashboard';
import UserManagement from '../components/admin/UserManagement';
import DistributionPlanner from '../components/admin/DistributionPlanner';
import NotificationCenter from '../components/admin/NotificationCenter';
import WaterStations from '../components/admin/WaterStations';
import Payments from '../components/admin/Payments';
import Reports from '../components/admin/Reports';
import Settings from '../components/admin/Settings';
import HelpSupport from '../components/admin/HelpSupport';
import Profile from '../components/layout/Profile';

const AdminDashboard = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardOverview />} />
        <Route path="/issues" element={<IssueManagement />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/stations" element={<WaterStations />} />
        <Route path="/distribution" element={<DistributionPlanner />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/notifications" element={<NotificationCenter />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<HelpSupport />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Layout>
  );
};

export default AdminDashboard;