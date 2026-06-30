import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from "react-router-dom";
import { useAuthStore } from "./store/authStore";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Navbar1 from "./components/user/Navbar1";
import Sidebar from "./components/user/Sidebar";

/* USER PAGES */
import Dashboard from "./pages/user/Dashboard";
import ReportIssue from "./pages/user/ReportIssue";
import WaterBills from "./pages/user/WaterBills";
import Notifications from "./pages/user/Notifications";
import IssueDetails from "./pages/user/IssueDetails";
import History1 from "./pages/user/History1";
import WaterTracker from "./pages/user/WaterTracker";
// import CommunityForum from "./pages/user/CommunityForum";
import Profile from "./pages/user/Profile";

/* ADMIN */
import AdminLayout from "./components/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin"
import AdminDashboard from "./pages/admin/AdminDashboard";
import IssuesManagement from "./pages/admin/IssuesManagement";
import UserManagement from "./pages/admin/UserManagement";
// import StationsManagement from "./pages/admin/StationsManagement";
import PaymentsManagement from "./pages/admin/PaymentsManagement";
import NotificationsManagement from "./pages/admin/NotificationsManagement";
import DistributionPlanner from "./pages/admin/DistributionPlanner";
import Analytics from "./pages/admin/Analytics";
import ContactMessages from './pages/admin/ContactMessages';
import DonationsView from './pages/admin/DonationsView';
import VolunteerSubmissions from './pages/admin/VolunteerSubmissions';
import AdminSettings from "./pages/admin/AdminSettings";
import Profile1 from "./pages/admin/Profile1";

/* PUBLIC */
import Home from "./pages/Home";
import About from "./pages/About";
import History from "./pages/History";
import Media from "./pages/Media";
import Support from "./pages/Support";
import TheoryOfChange from "./pages/TheoryOfChange";
import Health from "./pages/Health";
import Leadership from "./pages/Leadership";
import Vision from "./pages/Vision";
import FinancialCapacity from "./pages/FinancialCapacity";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function AppWrapper() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const onUserDashboard = location.pathname.startsWith("/dashboard");
  const onAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Routes>
        {/* ================= PUBLIC SITE ================= */}
        {!onUserDashboard && !onAdmin && (
          <Route
            path="*"
            element={
              <div className="flex flex-col w-full">
                <Navbar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/history" element={<History />} />
                  <Route path="/media" element={<Media />} />
                  <Route path="/support" element={<Support />} />
                  <Route path="/theory-of-change" element={<TheoryOfChange />} />
                  <Route path="/health" element={<Health />} />
                  <Route path="/leadership" element={<Leadership />} />
                  <Route path="/vision" element={<Vision />} />
                  <Route
                    path="/financial-capacity"
                    element={<FinancialCapacity />}
                  />

                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route
                    path="/reset-password/:token"
                    element={<ResetPassword />}
                  />
                </Routes>
                <Footer />
              </div>
            }
          />
        )}

        {/* ================= USER DASHBOARD ================= */}
        {onUserDashboard && (
          <Route
            path="/dashboard/*"
            element={
              <>
                <Sidebar
                  sidebarOpen={sidebarOpen}
                  setSidebarOpen={setSidebarOpen}
                />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Navbar1 setSidebarOpen={setSidebarOpen} />
                  <Routes>
                    <Route index element={<Dashboard />} />
                    <Route path="report-issue" element={<ReportIssue />} />
                    <Route path="bills" element={<WaterBills />} />
                    <Route path="notifications" element={<Notifications />} />
                   <Route path="/issues/:id" element={<IssueDetails />} />
                    <Route path="history1" element={<History1 />} />
                    <Route path="water-tracker" element={<WaterTracker />} />
                    {/* <Route path="community" element={<CommunityForum />} /> */}
                    <Route path="my-profile" element={<Profile />} />
                  </Routes>
                </div>
              </>
            }
          />
        )}

        {/* ================= ADMIN ================= */}
       <Route path="/admin/login" element={<AdminLogin />} />

       <Route path="/admin" element={<AdminLayout />}>
  <Route index element={<AdminDashboard />} />
  <Route path="dashboard" element={<AdminDashboard />} />
  <Route path="issues" element={<IssuesManagement />} />
  <Route path="users" element={<UserManagement />} />
  {/* <Route path="stations" element={<StationsManagement />} /> */}
  <Route path="payments" element={<PaymentsManagement />} />
  <Route path="notifications" element={<NotificationsManagement />} />
  <Route path="distribution" element={<DistributionPlanner />} />
  <Route path="analytics" element={<Analytics />} />
  <Route path="/admin/contact-messages" element={<ContactMessages />} />
  <Route path="/admin/donations" element={<DonationsView />} />
  <Route path="/admin/volunteer-submissions" element={<VolunteerSubmissions />} />
  <Route path="settings" element={<AdminSettings />} />
  <Route path="profile" element={<Profile1 />} /> {/* <- this is key */}
</Route>


      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
