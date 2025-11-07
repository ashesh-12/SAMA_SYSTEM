import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API = import.meta.env.VITE_API_URL;

export default function PatientRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    age: "",
    gender: "",
    dateOfBirth: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.phone ||
      !formData.age ||
      !formData.gender ||
      !formData.dateOfBirth ||
      !formData.address
    ) {
      toast.warning("Please fill in all fields!");
      setLoading(false);
      return;
    }

    if (Number(formData.age) <= 0) {
      toast.error(" Age must be greater than 0!");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(`${API}/patients/register`, formData);
      toast.success(res.data.message || " Registration request sent!");

      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
        age: "",
        gender: "",
        dateOfBirth: "",
        address: "",
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 py-12 px-4">
      <form
        className="max-w-2xl w-full p-6 bg-white rounded-lg shadow space-y-4"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Patient Registration
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full text-sm text-gray-700"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
            maxLength={10}
            pattern="\d{10}"
            title="Phone number must be 10 digits"
            className="border rounded px-3 py-2 w-full text-sm text-gray-700"
          />

          <input
            type="email"
            name="email"
            placeholder="Email (example@gmail.com)"
            value={formData.email}
            onChange={handleChange}
            required
            pattern="[a-z0-9._%+\-]+@gmail\.com$"
            title="Email must be Gmail only"
            className="border rounded px-3 py-2 w-full text-sm text-gray-700"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full text-sm text-gray-700"
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
            min="1"
            className="border rounded px-3 py-2 w-full text-sm text-gray-700"
          />

          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
            required
            className="border rounded px-3 py-2 w-full text-sm text-gray-700"
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full text-sm text-gray-700"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full text-sm text-gray-700"
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            disabled={loading}
            className={`${
              loading ? "bg-gray-400" : "bg-[#0E998C] hover:bg-[#0D8A7F]"
            } text-white px-6 py-2 rounded text-sm`}
          >
            {loading ? "Submitting..." : "Register"}
          </button>
        </div>
      </form>
      <ToastContainer />
    </div>
  );
}
