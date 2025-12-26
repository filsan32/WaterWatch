import { useState } from "react";
import { signupUser } from "../services/authApi";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { FiUser, FiMail, FiLock } from "react-icons/fi";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signupUser(form);
      alert("Signup successful");
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-blue-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg w-96 p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Create Account
        </h2>
        <p className="text-center text-gray-500">Sign up to continue</p>

        <div className="relative">
          <FiUser className="absolute left-3 top-3 text-gray-400" />
          <input
            name="name"
            placeholder="Full Name"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={handleChange}
            required
          />
        </div>

        <div className="relative">
          <FiMail className="absolute left-3 top-3 text-gray-400" />
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={handleChange}
            required
          />
        </div>

        <div className="relative">
          <FiLock className="absolute left-3 top-3 text-gray-400" />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={handleChange}
            required
          />
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition">
          Sign Up
        </button>

        <p className="text-center text-gray-500 text-sm">Or sign up with</p>

        <div className="flex items-center justify-center gap-4">
          <button className="flex items-center border border-gray-300 px-4 py-2 rounded hover:bg-gray-100 w-full justify-center gap-2">
            <FcGoogle /> Google
          </button>
          <button className="flex items-center border border-gray-300 px-4 py-2 rounded hover:bg-gray-100 w-full justify-center gap-2 text-blue-700">
            <FaFacebook /> Facebook
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
