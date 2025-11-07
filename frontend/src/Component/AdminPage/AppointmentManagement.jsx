import { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API = import.meta.env.VITE_API_URL;

export default function AdminAppointmentManagement() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [aRes, dRes] = await Promise.all([
        axios.get(`${API}/appointments/pending`),
        axios.get(`${API}/doctors`),
      ]);
      setAppointments(aRes.data);
      setDoctors(dRes.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch data!");
    }
  };

  const handleApprove = async (id, doctorId, day, time) => {
    if (!doctorId || !day || !time) {
      toast.warn("Select doctor, day, and time first.");
      return;
    }
    try {
      const timeSlot = `${day} at ${time}`;
      await axios.put(`${API}/appointments/approve/${id}`, {
        doctorId,
        timeSlot,
        day,
      });
      setAppointments((prev) => prev.filter((a) => (a._id || a.id) !== id));
      toast.success("Appointment approved!");
    } catch (err) {
      console.error(err);
      toast.error("Approval failed!");
    }
  };

  const handleReject = async (id) => {
    if (!id) return;
    if (!confirm("Are you sure you want to reject this appointment?")) return;
    try {
      await axios.delete(`${API}/appointments/reject/${id}`);
      setAppointments((prev) => prev.filter((a) => (a._id || a.id) !== id));
      toast.info("Appointment rejected!");
    } catch (err) {
      console.error(err);
      toast.error("Rejection failed!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow p-6">
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
          🩺 Admin Appointment Management
        </h2>

        <div className="overflow-x-auto rounded-xl shadow">
          <table className="min-w-full border border-gray-200 bg-white">
            <thead className="bg-indigo-600 text-white sticky top-0">
              <tr>
                <th className="py-3 px-4 text-left">Patient Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Phone No.</th>
                <th className="py-3 px-4 text-left">Reason</th>
                <th className="py-3 px-4 text-left">Requested At</th>
                <th className="py-3 px-4 text-left">Doctor</th>
                <th className="py-3 px-4 text-left">Time Slot</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-6 text-gray-500">
                    No pending appointment requests.
                  </td>
                </tr>
              ) : (
                appointments.map((a, i) => {
                  const isFirstPending = i === 0;
                  return (
                    <tr
                      key={a._id || a.id || i}
                      className="border-b hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4 font-semibold">
                        {a.patient?.name || "Unknown"}
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        {a.patient?.email || "—"}
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        {a.phone || "—"}
                      </td>
                      <td className="py-3 px-4">{a.reason || "—"}</td>
                      <td className="py-3 px-4">
                        {a.createdAt
                          ? new Date(a.createdAt).toLocaleString()
                          : "—"}
                      </td>

                      <td className="py-3 px-4">
                        <select
                          disabled={!!a.doctorId}
                          defaultValue={a.doctorId || ""}
                          onChange={(e) => (a.selectedDoctor = e.target.value)}
                          className="border border-gray-300 rounded-lg p-2 w-40"
                        >
                          <option value="">Select Doctor</option>
                          {doctors.map((d) => (
                            <option key={d._id || d.id} value={d._id || d.id}>
                              {d.name} -{d.specialization}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="py-3 px-4 space-y-2">
                        <select
                          defaultValue=""
                          onChange={(e) => (a.selectedDay = e.target.value)}
                          className="border border-gray-300 rounded-lg p-2 w-36 block"
                        >
                          <option value="">Select Day</option>
                          {[
                            "Sunday",
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                          ].map((day) => (
                            <option key={day} value={day}>
                              {day}
                            </option>
                          ))}
                        </select>

                        <input
                          type="time"
                          onChange={(e) => {
                            const time = e.target.value;
                            const [hour, minute] = time.split(":");
                            const hourNum = parseInt(hour, 10);
                            const ampm = hourNum >= 12 ? "PM" : "AM";
                            const formattedHour =
                              hourNum % 12 === 0 ? 12 : hourNum % 12;
                            a.selectedTime = `${formattedHour}:${minute} ${ampm}`;
                            if (a.selectedDay) {
                              a.timeSlot = `${a.selectedDay} at ${a.selectedTime}`;
                            }
                          }}
                          className="border border-gray-300 rounded-lg p-2 w-36 block"
                        />
                      </td>

                      <td className="py-3 px-4 text-center space-x-2">
                        <button
                          onClick={() =>
                            handleApprove(
                              a._id || a.id,
                              a.selectedDoctor || a.doctorId,
                              a.selectedDay,
                              a.selectedTime
                            )
                          }
                          disabled={!isFirstPending}
                          className={`px-4 py-2 rounded-lg text-white transition ${
                            isFirstPending
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-gray-400 cursor-not-allowed"
                          }`}
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => handleReject(a._id || a.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
