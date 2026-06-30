// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
// import axios from "axios";
// import { toast } from "react-hot-toast";

// function AdminLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       console.log("Admin login attempt with:", email);

//       let data;
//       let token;
//       let userData;

//       // Try admin login first
//       try {
//         const adminResponse = await axios.post(
//           "http://localhost:5000/api/auth/admin/login",
//           { email, password }
//         );
//         data = adminResponse.data;
//         console.log("Admin login response:", data);
//       } catch (adminError) {
//         console.log("Admin login failed, trying regular login...");
        
//         // If admin login fails, try regular login and check role
//         const regularResponse = await axios.post(
//           "http://localhost:5000/api/auth/login",
//           { email, password }
//         );
//         data = regularResponse.data;
//         console.log("Regular login response:", data);
//       }

//       // Check if response has success flag
//       if (!data.success) {
//         throw new Error(data.message || "Login failed");
//       }

//       // Get user data from response
//       userData = data.user || data.data;
//       token = data.token;

//       // Check if user has admin role (extra safety)
//       const userRole = userData.role;
      
//       if (userRole !== "admin" && userRole !== "super_admin") {
//         setError("Access denied. Admin privileges required.");
//         toast.error("You don't have admin privileges. Please use user login.");
//         return;
//       }

//       // Store authentication data
//       localStorage.setItem("token", token);
//       localStorage.setItem("adminToken", token);
//      localStorage.setItem("adminUser", JSON.stringify(userData));
//       // localStorage.setItem("adminUser", JSON.stringify(userData));
//       localStorage.setItem("adminRole", userRole);
//       localStorage.setItem("name", userData.name || `${userData.firstName} ${userData.lastName}`);

//       toast.success("Admin login successful!");
      
//       // Navigate to admin dashboard
//       navigate("/admin/dashboard");
//     } catch (err) {
//       console.error("Admin login error:", err.response?.data || err.message);
      
//       let errorMessage = "Invalid credentials";
      
//       // Specific error handling
//       if (err.response?.status === 401) {
//         if (err.response?.data?.message?.includes("not an admin")) {
//           errorMessage = "This user doesn't have admin privileges";
//         } else {
//           errorMessage = "Invalid email or password";
//         }
//       } else if (err.response?.status === 400) {
//         errorMessage = err.response?.data?.message || "Please provide email and password";
//       } else if (err.response?.data?.message) {
//         errorMessage = err.response.data.message;
//       } else if (err.message) {
//         errorMessage = err.message;
//       }
      
//       setError(errorMessage);
//       toast.error(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Admin Login</h1>
//           <p className="text-gray-600 mt-2">
//             Use admin credentials to access the administration panel
//           </p>
//           <p className="text-sm text-gray-500 mt-4">
//             {/* Default admin: admin@gwms.com / admin123 */}
//           </p>
//         </div>

//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Admin Email
//             </label>
//             <div className="relative">
//               <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="admin@gwms.com"
//                 required
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Password
//             </label>
//             <div className="relative">
//               <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Enter password"
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//               >
//                 {showPassword ? <FiEyeOff /> : <FiEye />}
//               </button>
//             </div>
//           </div>

//           <div className="space-y-2">
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center"
//             >
//               {loading ? (
//                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//               ) : (
//                 "Login as Admin"
//               )}
//             </button>
            
//             <button
//               type="button"
//               onClick={() => {
//                 setEmail("admin@gwms.com");
//                 setPassword("admin123");
//                 toast.info("Default admin credentials loaded");
//               }}
//               className="w-full text-blue-600 hover:text-blue-800 text-sm"
//             >
//               Use default admin credentials
//             </button>
//           </div>
//         </form>

//         <div className="mt-6 text-center space-y-2">
//           <button
//             onClick={() => navigate("/login")}
//             className="text-blue-600 hover:text-blue-800 text-sm font-medium"
//           >
//             ← Back to User Login
//           </button>
          
//           <p className="text-xs text-gray-500">
//             Don't have admin access? Contact system administrator.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

//  export default AdminLogin;

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
// import axios from "axios";
// import { toast } from "react-hot-toast";

// function AdminLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       console.log("Admin login attempt with:", email);

//       let data;
//       let token;
//       let userData;

//       // Try admin login first
//       try {
//         const adminResponse = await axios.post(
//           "http://localhost:5000/api/auth/admin/login",
//           { email, password }
//         );
//         data = adminResponse.data;
//         console.log("Admin login response:", data);
//       } catch (adminError) {
//         console.log("Admin login failed, trying regular login...");
        
//         // If admin login fails, try regular login and check role
//         const regularResponse = await axios.post(
//           "http://localhost:5000/api/auth/login",
//           { email, password }
//         );
//         data = regularResponse.data;
//         console.log("Regular login response:", data);
//       }

//       // Check if response has success flag
//       if (!data.success) {
//         throw new Error(data.message || "Login failed");
//       }

//       // Get user data from response
//       userData = data.user || data.data;
//       token = data.token;

//       // Check if user has admin role (extra safety)
//       const userRole = userData.role;
      
//       if (userRole !== "admin" && userRole !== "super_admin") {
//         setError("Access denied. Admin privileges required.");
//         toast.error("You don't have admin privileges. Please use user login.");
//         return;
//       }

//       // Store authentication data - FIX: Store token with BOTH keys for compatibility
//       localStorage.setItem("token", token);      // For components expecting 'token'
//       localStorage.setItem("adminToken", token); // For components expecting 'adminToken'
//       localStorage.setItem("adminUser", JSON.stringify(userData));
//       localStorage.setItem("adminRole", userRole);
//       localStorage.setItem("name", userData.name || `${userData.firstName} ${userData.lastName}`);
      
//       // Also store user object for auth store compatibility
//       localStorage.setItem("user", JSON.stringify({
//         ...userData,
//         role: userRole,
//         token: token
//       }));

//       toast.success("Admin login successful!");
      
//       // Navigate to admin dashboard
//       navigate("/admin/dashboard");
//     } catch (err) {
//       console.error("Admin login error:", err.response?.data || err.message);
      
//       let errorMessage = "Invalid credentials";
      
//       // Specific error handling
//       if (err.response?.status === 401) {
//         if (err.response?.data?.message?.includes("not an admin")) {
//           errorMessage = "This user doesn't have admin privileges";
//         } else {
//           errorMessage = "Invalid email or password";
//         }
//       } else if (err.response?.status === 400) {
//         errorMessage = err.response?.data?.message || "Please provide email and password";
//       } else if (err.response?.data?.message) {
//         errorMessage = err.response.data.message;
//       } else if (err.message) {
//         errorMessage = err.message;
//       }
      
//       setError(errorMessage);
//       toast.error(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Admin Login</h1>
//           <p className="text-gray-600 mt-2">
//             Use admin credentials to access the administration panel
//           </p>
//           <p className="text-sm text-gray-500 mt-4">
//             {/* Default admin: admin@gwms.com / admin123 */}
//           </p>
//         </div>

//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Admin Email
//             </label>
//             <div className="relative">
//               <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="admin@gwms.com"
//                 required
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Password
//             </label>
//             <div className="relative">
//               <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 placeholder="Enter password"
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//               >
//                 {showPassword ? <FiEyeOff /> : <FiEye />}
//               </button>
//             </div>
//           </div>

//           <div className="space-y-2">
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center"
//             >
//               {loading ? (
//                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//               ) : (
//                 "Login as Admin"
//               )}
//             </button>
            
//             <button
//               type="button"
//               onClick={() => {
//                 setEmail("admin@gwms.com");
//                 setPassword("admin123");
//                 toast.info("Default admin credentials loaded");
//               }}
//               className="w-full text-blue-600 hover:text-blue-800 text-sm"
//             >
//               Use default admin credentials
//             </button>
//           </div>
//         </form>

//         <div className="mt-6 text-center space-y-2">
//           <button
//             onClick={() => navigate("/login")}
//             className="text-blue-600 hover:text-blue-800 text-sm font-medium"
//           >
//             ← Back to User Login
//           </button>
          
//           <p className="text-xs text-gray-500">
//             Don't have admin access? Contact system administrator.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminLogin;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios";
import { toast } from "react-hot-toast";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/admin/login",
      { email, password }
    );
    
    const { success, token, user, message } = response.data;

    if (!success) {
      throw new Error(message || "Login failed");
    }

    // Validation: Ensure the role is permitted
    if (user.role !== "admin" && user.role !== "super_admin") {
      setError("Access denied. Admin privileges required.");
      toast.error("This account does not have admin privileges.");
      return;
    }

    // CLEAN STORAGE: Clear old tokens first to avoid conflicts
    localStorage.clear(); 

    // SET STORAGE: Essential for the 403 fix
    localStorage.setItem("token", token);         // Used by general Auth middleware
    localStorage.setItem("adminToken", token);    // Used by your specific Admin checks
    localStorage.setItem("adminUser", JSON.stringify(user));
    localStorage.setItem("role", user.role);

    toast.success("Admin login successful!");
    navigate("/admin/dashboard");
  } catch (err) {
    const msg = err.response?.data?.message || "Invalid admin credentials";
    setError(msg);
    toast.error(msg);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="w-full flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Login</h1>
          <p className="text-gray-600 mt-2">
            Use admin credentials to access the administration panel
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Admin Email
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="admin@gwms.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                "Login as Admin"
              )}
            </button>
            
            <button
              type="button"
              onClick={() => {
                setEmail("admin@gwms.com");
                setPassword("admin123");
                toast.info("Default admin credentials loaded");
              }}
              className="w-full text-blue-600 hover:text-blue-800 text-sm"
            >
              Use default admin credentials
            </button>
          </div>
        </form>

        <div className="mt-6 text-center space-y-2">
          <button
            onClick={() => navigate("/login")}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            ← Back to User Login
          </button>
          
          <p className="text-xs text-gray-500 mt-4">
            Admin accounts are created separately by system administrators.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;