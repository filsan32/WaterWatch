import { useState } from "react";
import { forgotPassword } from "../services/authApi";
import { FiMail } from "react-icons/fi";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await forgotPassword({ email });
      alert("Reset Token: " + res.data.resetToken);
    } catch {
      alert("Email not found");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-blue-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg w-96 p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Forgot Password
        </h2>
        <p className="text-center text-gray-500 text-sm">
          Enter your email to receive reset token
        </p>

        <div className="relative">
          <FiMail className="absolute left-3 top-3 text-gray-400" />
          <input
            type="email"
            placeholder="Email"
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold transition">
          Send Reset Link
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
