import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

const Login = () => {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [role, setRole] = useState("user");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { ...form, role });
      login({ token: res.data.token, role: res.data.role, name: res.data.name });
    } catch {
      alert("Invalid credentials");
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      // Example: Google/Facebook mock
      const res = await axios.post("http://localhost:5000/api/auth/social-login", {
        name: "Social User",
        email: `${provider}@test.com`,
      });
      login({ token: res.data.token, role: res.data.role, name: res.data.name });
    } catch {
      alert("Social login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-blue-600">
      <form className="bg-white rounded-xl shadow-lg w-96 p-8 space-y-6" onSubmit={handleSubmit}>
        <h2 className="text-3xl font-bold text-center text-gray-800">Welcome Back</h2>

        <div className="flex justify-center gap-4 mb-4">
          {["user", "admin"].map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => setRole(r)}
              className={`px-4 py-2 rounded ${role === r ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <input type="email" name="email" placeholder="Email" className="w-full px-3 py-2 border rounded" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" className="w-full px-3 py-2 border rounded" onChange={handleChange} required />

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded">Login</button>

        <div className="flex gap-4 mt-2">
          <button type="button" onClick={() => handleSocialLogin("google")} className="flex items-center gap-2 border w-full justify-center py-2 rounded"><FcGoogle /> Google</button>
          <button type="button" onClick={() => handleSocialLogin("facebook")} className="flex items-center gap-2 border w-full justify-center py-2 rounded text-blue-700"><FaFacebook /> Facebook</button>
        </div>
      </form>
    </div>
  );
};

export default Login;
