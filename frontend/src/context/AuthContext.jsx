// import React, { createContext, useState, useContext, useEffect } from 'react';
// import { toast } from 'react-hot-toast';
// import api from '../api/api';

// const AuthContext = createContext({});
// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const getStoredUser = () => {
//     try {
//       const user = localStorage.getItem("user");
//       return user && user !== "undefined" ? JSON.parse(user) : null;
//     } catch {
//       return null;
//     }
//   };

//   const [user, setUser] = useState(getStoredUser());
//   const [token, setToken] = useState(localStorage.getItem('token'));
//   const [loading, setLoading] = useState(true);

//  const fetchUser = async () => {
//   try {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       setLoading(false);
//       return;
//     }

//     const res = await api.get("/auth/me");

//     const userData = res.data?.user;

//     if (!userData) throw new Error("No user data");

//     setUser(userData);
//     localStorage.setItem("user", JSON.stringify(userData));

//   } catch (error) {
//     console.error("Fetch user failed:", error);
//     logout();
//   } finally {
//     setLoading(false);
//   }
// };

//   useEffect(() => {
//     if (token) {
//       fetchUser();
//     } else {
//       setLoading(false);
//     }
//   }, [token]);

//   const login = async (email, password) => {
//   try {
//     const res = await api.post("/auth/login", { email, password });
//     const data = res.data;

//     if (!data?.token || !data?.user) {
//       throw new Error("Invalid login response");
//     }

//     const cleanToken = data.token.replace(/['"]/g, "");

//     localStorage.setItem("token", cleanToken);
//     localStorage.setItem("user", JSON.stringify(data.user));

//     setToken(cleanToken);
//     setUser(data.user);

//     return data.user;

//   } catch (error) {
//     console.error("Login error:", error);
//     throw new Error(error.response?.data?.message || "Login failed");
//   }
// };

//   const register = async (userData) => {
//     try {
//       const res = await api.post('/auth/register', userData);
//       toast.success(res.data.message || 'Registration successful!');
//       return res.data;
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Registration failed');
//       throw error;
//     }
//   };

//   const logout = () => {
//     localStorage.clear();
//     setToken(null);
//     setUser(null);
//   };

//   const value = {
//     user,
//     token,
//     loading,
//     login,
//     register,
//     logout,
//     isAuthenticated: !!token,
//     isAdmin: user?.role === 'admin' || user?.role === 'super_admin',
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };