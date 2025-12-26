import { useState } from "react";
import { resetPassword } from "../services/authApi";
import { FiKey, FiLock } from "react-icons/fi";

const ResetPassword = () => {
  const [form, setForm] = useState({ token: "", newPassword: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await resetPassword(form);
      alert("Password reset successful");
    } catch {
      alert("Invalid or expired token");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-blue-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg w-96 p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Reset Password
        </h2>

        <div className="relative">
          <FiKey className="absolute left-3 top-3 text-gray-400" />
          <input
            name="token"
            placeholder="Reset Token"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={handleChange}
            required
          />
        </div>

        <div className="relative">
          <FiLock className="absolute left-3 top-3 text-gray-400" />
          <input
            name="newPassword"
            type="password"
            placeholder="New Password"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={handleChange}
            required
          />
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold transition">
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
