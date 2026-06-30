import { useState } from "react";
import api from "../api/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/forgot-password", { email });
    setMessage(res.data.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 w-96 shadow">
        <h2 className="text-xl font-bold mb-4">Forgot Password</h2>

        {message && <p className="text-green-600">{message}</p>}

        <input
          type="email"
          placeholder="Enter email"
          className="w-full p-3 border mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded">
          Send Reset Link
        </button>
      </form>
    </div>
  );
}
