import { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function PatientManagement() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const API = import.meta.env.VITE_API_URL;

  const fetchPatients = async () => {
    try {
      const res = await axios.get(`${API}/admin/patients`);
      setPatients(res.data);
    } catch (err) {
      console.error("Error fetching patients:", err);
      toast.error("Failed to fetch patient list.");
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?"))
      return;

    try {
      await axios.delete(`${API}/admin/patients/${id}`);
      setPatients((prev) => prev.filter((p) => p._id !== id));
      toast.success("Patient deleted successfully!");
    } catch (err) {
      console.error("Failed to delete patient:", err);
      toast.error("Failed to delete patient.");
    }
  };

  // Filter patients by name or email
  const filteredPatients = patients.filter(
    (p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow p-6">
        <h2 className="text-3xl font-bold text-indigo-700 mb-6">
          Approved Patients
        </h2>
        <div className="flex justify-between items-center mb-4">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-1 rounded-md text-sm w-48"
          />
        </div>

        {filteredPatients.length === 0 ? (
          <p className="text-gray-500 text-center bg-white p-6 rounded-lg shadow">
            {patients.length === 0
              ? "No approved patients yet."
              : "No patients match your search."}
          </p>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full text-left">
              <thead className="bg-indigo-100 text-indigo-800">
                <tr>
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-4 font-semibold w-1/5">Email</th>
                  <th className="py-3 px-4 font-semibold">Phone</th>
                  <th className="py-3 px-4 font-semibold">Age</th>
                  <th className="py-3 px-4 font-semibold">Address</th>
                  <th className="py-3 px-4 font-semibold text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((p) => (
                  <tr
                    key={p._id}
                    className="hover:bg-gray-50 border-b border-gray-100 transition"
                  >
                    <td className="py-2 px-4">{p.name}</td>
                    <td className="py-2 px-4">{p.email}</td>
                    <td className="py-2 px-4">{p.phone}</td>
                    <td className="py-2 px-4">{p.age || "—"}</td>
                    <td className="py-2 px-4">{p.address || "—"}</td>
                    <td className="py-2 px-4 text-center">
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm transition"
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
    </div>
  );
}
