import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUserMd, FaEnvelope, FaLock } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API = import.meta.env.VITE_API_URL;

export default function DoctorLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${API}/doctors/login`, form);

      localStorage.setItem("doctorToken", res.data.token);
      localStorage.setItem("doctorInfo", JSON.stringify(res.data.doctor));

      toast.success("Login successful! Redirecting...", {
        position: "top-center",
        autoClose: 2000,
      });

      navigate("/doctor-dashboard");
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Login failed";
      toast.error(errorMsg, {
        position: "top-center",
        autoClose: 3000,
      });
      setForm({ email: "", password: "" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="h-16 w-16 bg-blue-600 mx-auto rounded-full flex items-center justify-center">
            <FaUserMd className="text-white text-2xl" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            Doctor Login
          </h2>
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-lg p-8 w-96"
        >
          <label className="flex items-center gap-2 mb-1 text-sm font-medium text-gray-700">
            <FaEnvelope /> Email
          </label>
          <input
            name="email"
            type="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            pattern="[a-z0-9._%+\-]+@gmail\.com$"
            className="border w-full p-2 rounded mb-4"
            required
          />

          <label className="flex items-center gap-2 mb-1 text-sm font-medium text-gray-700">
            <FaLock /> Password
          </label>
          <input
            name="password"
            type="password"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
            className="border w-full p-2 rounded mb-6"
            required
          />

          <button
            type="submit"
            className="bg-indigo-600 text-white w-full py-2 rounded hover:bg-indigo-700 transition"
          >
            Login
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
}
