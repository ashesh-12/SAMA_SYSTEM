import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { RiAdminFill } from "react-icons/ri";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${API}/admin/login`, form);
      localStorage.setItem("adminToken", res.data.token);
      localStorage.setItem("adminEmail", res.data.admin.email);
      toast.success("Login successful!");
      setTimeout(() => navigate("/admin-dashboard"), 1500);
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Login failed";
      toast.error(errorMsg);
      setForm({ email: "", password: "" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="h-16 w-16 bg-blue-600 mx-auto rounded-full flex items-center justify-center">
            <RiAdminFill className="text-white text-2xl" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-800">Admin Login</h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm"
        >
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 flex items-center gap-2">
              <FaEnvelope /> Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="admin@gmail.com"
              pattern="[a-z0-9._%+\-]+@gmail\.com$"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2 flex items-center gap-2">
              <FaLock /> Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="password"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-300 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2"
          >
            Login
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
}
