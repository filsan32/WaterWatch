import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  const user = localStorage.getItem("adminUser");
  
  if (!token || !user) {
    // Redirect to admin login if not authenticated
    return <Navigate to="/admin/login" replace />;
  }
  
  try {
    const userData = JSON.parse(user);
    // Check if user has admin role
    if (userData.role !== "admin" && userData.role !== "super_admin") {
      return <Navigate to="/login" replace />;
    }
    
    return children;
  } catch (error) {
    console.error("Error parsing admin user data:", error);
    return <Navigate to="/admin/login" replace />;
  }
};

export default AdminRoute;