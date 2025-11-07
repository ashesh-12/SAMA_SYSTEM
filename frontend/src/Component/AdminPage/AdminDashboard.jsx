import { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaUser, FaUserMd, FaClipboardList } from "react-icons/fa";

export default function AdminDashboard() {
  const [pending, setPending] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  const fetchData = async () => {
    try {
      const [p1, p2, p3] = await Promise.all([
        axios.get(`${API}/admin/pending`),
        axios.get(`${API}/admin/patients`),
        axios.get(`${API}/admin/doctors`),
      ]);
      setPending(p1.data);
      setPatients(p2.data);
      setDoctors(p3.data);
    } catch (error) {
      console.error(
        "Error fetching data:",
        error.response?.data || error.message
      );
      toast.error("Failed to load dashboard data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const approve = async (id) => {
    try {
      await axios.put(`${API}/admin/approve/${id}`);
      toast.success("✅ Patient approved successfully!");
      fetchData();
    } catch {
      toast.error("❌ Failed to approve patient.");
    }
  };

  const reject = async (id) => {
    try {
      await axios.delete(`${API}/admin/reject/${id}`);
      toast.info("ℹ️ Patient request rejected.");
      fetchData();
    } catch {
      toast.error("❌ Failed to reject patient.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-indigo-700 mb-8">
        Admin Dashboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 shadow p-6 rounded-xl text-center text-white">
          <h3 className="mb-2 flex justify-center items-center gap-2">
            <FaUser /> Total Patients
          </h3>
          <p className="text-3xl font-bold">{patients.length}</p>
        </div>
        <div className="bg-gradient-to-r from-green-400 to-teal-500 shadow p-6 rounded-xl text-center text-white">
          <h3 className="mb-2 flex justify-center items-center gap-2">
            <FaUserMd /> Total Doctors
          </h3>
          <p className="text-3xl font-bold">{doctors.length}</p>
        </div>
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 shadow p-6 rounded-xl text-center text-white">
          <h3 className="mb-2 flex justify-center items-center gap-2">
            <FaClipboardList /> Pending Requests
          </h3>
          <p className="text-3xl font-bold">{pending.length}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Registration Requests</h3>

        {pending.length === 0 ? (
          <p className="text-gray-500">No pending requests.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border border-gray-200">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-2 border">Name</th>
                  <th className="px-4 py-2 border">Email</th>
                  <th className="px-4 py-2 border">Phone</th>
                  <th className="px-4 py-2 border">Age</th>
                  <th className="px-4 py-2 border">Address</th>
                  <th className="px-4 py-2 border text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {pending.map((req) => (
                  <tr key={req._id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border">{req.name}</td>
                    <td className="px-4 py-2 border">{req.email}</td>
                    <td className="px-4 py-2 border">{req.phone || "—"}</td>
                    <td className="px-4 py-2 border">{req.age || "—"}</td>
                    <td className="px-4 py-2 border">{req.address || "—"}</td>
                    <td className="px-4 py-2 border text-center space-x-2">
                      <button
                        onClick={() => approve(req._id)}
                        className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => reject(req._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
