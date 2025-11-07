import { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export default function Prescription({ patientId }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!patientId) return;

    const fetchAppointments = async () => {
      try {
        const res = await axios.get(`${API}/appointments/patient/${patientId}`);
        setAppointments(res.data);

        if (res.data.length === 0) {
          setMessage("No prescriptions found for this patient.");
        } else {
          setMessage("Prescriptions loaded successfully!");
        }
      } catch (err) {
        console.error("Error fetching appointments:", err.message);
        setMessage("Failed to fetch prescriptions.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [patientId]);

  if (loading) return <p>Loading prescriptions...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold text-teal-700 mb-4">
        My Prescriptions
      </h2>

      {message && (
        <p
          className={`mb-4 font-medium ${
            message.includes("failed")
              ? "text-red-600"
              : message.includes("No")
              ? "text-gray-600"
              : "text-green-600"
          }`}
        >
          {message}
        </p>
      )}

      {appointments.length === 0 ? (
        <p className="text-gray-600">No prescriptions found.</p>
      ) : (
        appointments.map((app) => (
          <div
            key={app._id}
            className="border border-gray-300 p-4 mb-3 rounded-lg shadow-sm hover:shadow-md transition"
          >
            <p>
              <strong>Doctor:</strong> {app.doctor ? app.doctor.name : "N/A"}
            </p>
            <p>
              <strong>Specialization:</strong>{" "}
              {app.doctor ? app.doctor.specialization : "N/A"}
            </p>
            <p>
              <strong>Prescription:</strong>{" "}
              {app.prescription || "Pending diagnosis"}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
