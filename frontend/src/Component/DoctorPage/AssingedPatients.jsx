import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API = import.meta.env.VITE_API_URL;

export default function AssignedPatients({
  appointments,
  handleSavePrescription,
}) {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [history, setHistory] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (selectedPatient) {
      axios
        .get(`${API}/pasthistory/${selectedPatient}`)
        .then((res) => setHistory(res.data))
        .catch(() => toast.error("Failed to fetch patient history!"));
    }
  }, [selectedPatient]);

  const handleViewHistory = (patientId) => {
    if (!patientId) return toast.warning("No patient ID found!");
    setSelectedPatient(patientId);
    setShowModal(true);
  };

  return (
    <div className="overflow-x-auto shadow-lg rounded-xl relative">
      <table className="min-w-full border border-gray-200 bg-white table-auto">
        <thead className="bg-indigo-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">Patient Name</th>
            <th className="py-3 px-4 text-left">Email</th>
            <th className="py-3 px-4 text-left">Reason</th>
            <th className="py-3 px-4 text-left">Time Slot</th>
            <th className="py-3 px-4 text-left">Diagnosis</th>
            <th className="py-3 px-4 text-left">Prescription</th>
            <th className="py-3 px-4 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center py-6 text-gray-500">
                No appointments assigned yet.
              </td>
            </tr>
          ) : (
            appointments.map((appointment) => (
              <AppointmentRow
                key={appointment._id || appointment.id}
                appointment={appointment}
                handleSavePrescription={handleSavePrescription}
                handleViewHistory={handleViewHistory}
              />
            ))
          )}
        </tbody>
      </table>

      {showModal && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-11/12 md:w-2/3 lg:w-1/2 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b p-4">
              <h2 className="text-lg font-bold text-teal-700">
                Patient Past History
              </h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  setSelectedPatient(null);
                  setHistory([]);
                }}
                className="text-red-500 hover:text-red-700 font-semibold"
              >
                ✕
              </button>
            </div>
            <div className="p-4">
              {history.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  No past history found.
                </p>
              ) : (
                <table className="min-w-full border border-gray-200 text-sm">
                  <thead className="bg-teal-600 text-white">
                    <tr>
                      <th className="py-2 px-3 text-left">Date</th>
                      <th className="py-2 px-3 text-left">Doctor</th>
                      <th className="py-2 px-3 text-left">Diagnosis</th>
                      <th className="py-2 px-3 text-left">Prescription</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((record, index) => (
                      <tr
                        key={record._id || record.id || index}
                        className="border-b"
                      >
                        <td className="py-2 px-3">
                          {new Date(
                            record.dateOfDoctorVisited
                          ).toLocaleDateString()}
                        </td>
                        <td className="py-2 px-3">
                          Dr. {record.doctorId?.name || "—"}
                        </td>
                        <td className="py-2 px-3">{record.diagnosis}</td>
                        <td className="py-2 px-3">{record.prescription}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}

function AppointmentRow({
  appointment,
  handleSavePrescription,
  handleViewHistory,
}) {
  const [prescriptionText, setPrescriptionText] = useState(
    appointment.prescription || ""
  );
  const [diagnosis, setDiagnosis] = useState(appointment.diagnosis || "");

  const handleSave = async () => {
    if (!diagnosis.trim())
      return toast.warning("Please enter the diagnosed disease!");
    if (!prescriptionText.trim())
      return toast.warning("Please write a prescription!");

    try {
      await handleSavePrescription(appointment.id, prescriptionText, diagnosis);
      toast.success("Prescription saved successfully!");
    } catch (err) {
      toast.error("Failed to save prescription!");
    }
  };

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="py-3 px-4 font-semibold">
        {appointment.patient?.name || "Unknown"}
      </td>
      <td className="py-3 px-4 text-gray-600 max-w-[180px] truncate">
        {appointment.patient?.email || "—"}
      </td>
      <td className="py-3 px-4">{appointment.reason || "—"}</td>
      <td className="py-3 px-4">{appointment.timeSlot || "—"}</td>
      <td className="py-3 px-4 min-w-[160px]">
        <textarea
          value={diagnosis}
          placeholder="Write diagnosis disease..."
          className="w-full border border-gray-300 rounded p-2 text-black"
          rows={2}
          onChange={(e) => setDiagnosis(e.target.value)}
        />
      </td>

      <td className="py-3 px-4 min-w-[200px]">
        <textarea
          value={prescriptionText}
          placeholder="Write prescription..."
          className="w-full border border-gray-300 rounded p-2 text-black"
          rows={2}
          onChange={(e) => setPrescriptionText(e.target.value)}
        />
      </td>

      <td className="py-3 px-4 text-center">
        <div className="flex flex-col justify-center items-center space-y-2">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white w-28 py-2 rounded shadow-sm transition-transform hover:scale-105"
            onClick={handleSave}
          >
            Save
          </button>

          <button
            className="bg-green-600 hover:bg-green-700 text-white w-28 py-2 rounded shadow-sm transition-transform hover:scale-105"
            onClick={() => {
              console.log("appointment.patient:", appointment.patient);
              handleViewHistory(appointment.patient?.id);
            }}
          >
            View History
          </button>
        </div>
      </td>
    </tr>
  );
}
