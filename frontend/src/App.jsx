import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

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

import Dashboard from "./pages/user/Dashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import { useAuth } from "./context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;

  return children;
};

const App = () => {
  const location = useLocation();

  const isDashboard =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/admin");

  return (
    <>
      {/* ✅ Public Navbar */}
      {!isDashboard && <Navbar />}

      <main className="min-h-screen">
        <Routes>
          {/* ================= PUBLIC ROUTES ================= */}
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
          <Route path="/financial-capacity" element={<FinancialCapacity />} />

          {/* ================= AUTH ROUTES ================= */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* ================= USER DASHBOARD ================= */}
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute role="user">
                <UserLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
          </Route>

          {/* ================= ADMIN DASHBOARD ================= */}
          <Route
            path="/admin/dashboard/*"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
          </Route>

          {/* ================= FALLBACK ================= */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {/* ✅ Public Footer */}
      {!isDashboard && <Footer />}
    </>
  );
};

export default App;
