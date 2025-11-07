import { useState, useEffect } from "react";
import axios from "axios";
import AddDoctorModal from "./AddDoctorModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API = import.meta.env.VITE_API_URL;

export default function DoctorManagement() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get(`${API}/doctors`);
      setDoctors(res.data || []);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;

    try {
      await axios.delete(`${API}/admin/doctors/${id}`);
      setDoctors((prev) => prev.filter((p) => p._id !== id));
      toast.success("🗑️ Doctor deleted successfully!");
    } catch (err) {
      console.error("Failed to delete Doctor:", err);
      toast.error("❌ Failed to delete doctor.");
    }
  };

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name?.toLowerCase().includes(search.toLowerCase()) ||
      doc.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow p-6">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-3">
          <h2 className="text-2xl font-bold text-gray-800">
            👨‍⚕️ Doctor Management
          </h2>

          <button
            onClick={() => setShowModal(true)}
            className="bg-[#0E998C] text-white px-5 py-2 rounded-md hover:bg-[#0D8A7F] transition"
          >
            + Add Doctor
          </button>
        </div>

        <div className="flex justify-between items-center mb-4">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded-md text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#0E998C]"
          />
        </div>

        {loading ? (
          <p className="text-center text-gray-500 py-10">Loading doctors...</p>
        ) : filteredDoctors.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No doctors found. Add one to get started.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full border-collapse">
              <thead className="bg-[#0E998C] text-white text-left">
                <tr>
                  <th className="py-3 px-4 font-medium">Name</th>
                  <th className="py-3 px-4 font-medium">Email</th>
                  <th className="py-3 px-4 font-medium">Phone</th>
                  <th className="py-3 px-4 font-medium">Specialization</th>
                  <th className="py-3 px-4 font-medium">Experience</th>
                  <th className="py-3 px-4 font-medium">Availability</th>
                  <th className="py-3 px-4 font-medium text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredDoctors.map((doc) => (
                  <tr
                    key={doc._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-gray-800">
                      {doc.name}
                    </td>
                    <td className="py-3 px-4 text-gray-700">{doc.email}</td>
                    <td className="py-3 px-4 text-gray-700">{doc.phone}</td>
                    <td className="py-3 px-4 text-gray-700">
                      {doc.specialization}
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      {doc.experience} yrs
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      {doc.availability
                        ?.map((a) => `${a.day}: ${a.slots.join(", ")}`)
                        .join(" | ") || "No slots"}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleDelete(doc._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <AddDoctorModal
          onClose={() => setShowModal(false)}
          onAdd={fetchDoctors}
        />
      )}
    </div>
  );
}
