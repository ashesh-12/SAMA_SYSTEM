import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function PatientLogin() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const API = "http://localhost:5000/api/patients";

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.email || !formData.password) {
      toast.warning("Please fill in all fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(`${API}/login`, formData);

      if (res.data.success) {
        localStorage.setItem("patientInfo", JSON.stringify(res.data.patient));
        localStorage.setItem("patientToken", res.data.token);
        toast.success("Login successful!");
        navigate("/patient-dashboard");
      } else {
        toast.error(res.data.message || "❌ Login failed.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "❌ Login failed.");
      setForm({ email: "", password: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="h-16 w-16 bg-blue-600 mx-auto rounded-full flex items-center justify-center">
            <FaUser className="text-white text-2xl" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            Patient Login
          </h2>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-white shadow-lg rounded-xl p-8 w-full max-w-sm"
        >
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 flex items-center gap-2">
              <FaEnvelope /> Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              pattern="[a-z0-9._%+\-]+@gmail\.com$"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 flex items-center gap-2">
              <FaLock /> Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="password"
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
          <p className="text-center text-gray-600 p-6">
            Don’t have an account?{" "}
            <button
              onClick={() => navigate("/patient-register")}
              className="text-blue-600 font-semibold hover:underline"
            >
              Register
            </button>
          </p>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
}
