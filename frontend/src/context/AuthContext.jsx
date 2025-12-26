import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    const storedName = localStorage.getItem("name");
    if (storedToken && storedRole && storedName) {
      setToken(storedToken);
      setUser({ name: storedName, role: storedRole });
    }
  }, []);

  const login = ({ token, role, name }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
    localStorage.setItem("name", name);
    setToken(token);
    setUser({ name, role });
   if (res.data.role === "admin") {
  navigate("/admin/dashboard");
} else {
  navigate("/dashboard");
}

  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
    navigate("/login");
  };

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
