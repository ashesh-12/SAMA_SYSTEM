import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL;

export default function PastHistory({ patientId }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!patientId) {
      setLoading(false);
      toast.error("Patient information not loaded yet.");
      return;
    }

    const fetchHistory = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API}/pasthistory/${patientId}`);

        if (!res.data || res.data.length === 0) {
          setHistory([]);
          toast.info("No past records found.");
        } else {
          setHistory(res.data);
          toast.success("Past history loaded successfully.");
        }
      } catch (err) {
        toast.error("Failed to load past history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [patientId]);

  if (loading)
    return (
      <p className="text-gray-500 text-center py-4 animate-pulse">
        Loading past history...
      </p>
    );

  if (history.length === 0)
    return (
      <p className="text-gray-500 text-center py-4">
        No past medical records found.
      </p>
    );

  return (
    <div className="overflow-x-auto shadow-lg rounded-xl bg-white p-5">
      <h2 className="text-xl font-semibold text-teal-700 mb-4 text-center">
        🩺 Past Medical History
      </h2>

      <table className="min-w-full border border-gray-200 bg-white rounded-lg">
        <thead className="bg-teal-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">Date</th>
            <th className="py-3 px-4 text-left">Doctor</th>
            <th className="py-3 px-4 text-left">Diagnosis</th>
            <th className="py-3 px-4 text-left">Prescription</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item) => (
            <tr
              key={item._id}
              className="border-b hover:bg-gray-50 transition duration-150"
            >
              <td className="py-2 px-4 text-gray-700">
                {new Date(item.dateOfDoctorVisited).toLocaleDateString()}
              </td>

              <td className="py-2 px-4">
                <p className="font-medium text-gray-800">
                  Dr {item.doctorId.name || "Unknown Doctor"}
                </p>
                <p className="text-sm text-gray-500">
                  {item.doctorId?.specialization || "Unknown"}
                </p>
              </td>

              <td className="py-2 px-4 text-gray-700">{item.diagnosis}</td>
              <td className="py-2 px-4 text-gray-700">{item.prescription}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
