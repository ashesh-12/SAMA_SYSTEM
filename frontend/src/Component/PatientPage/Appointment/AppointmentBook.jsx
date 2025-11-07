import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API = import.meta.env.VITE_API_URL;

function suggestDoctor(reason, doctors) {
  const text = reason.toLowerCase();

  if (text.includes("fever") || text.includes("cold") || text.includes("flu"))
    return doctors.find((d) => d.specialization === "General Physician");

  if (text.includes("teeth") || text.includes("gum"))
    return doctors.find((d) => d.specialization === "Dentist");

  if (text.includes("heart") || text.includes("chest"))
    return doctors.find((d) => d.specialization === "Cardiologist");

  if (text.includes("eye") || text.includes("vision"))
    return doctors.find((d) => d.specialization === "Ophthalmologist");

  if (text.includes("skin") || text.includes("rash"))
    return doctors.find((d) => d.specialization === "Dermatologist");

  return null;
}

export default function AppointmentBook({ patientId }) {
  const [form, setForm] = useState({
    phone: "",
    reason: "",
    doctorId: "",
  });
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let suggested = null;
    try {
      let selectedDoctorId = form.doctorId;
      if (!selectedDoctorId) {
        suggested = suggestDoctor(form.reason, doctors);
        if (suggested) selectedDoctorId = suggested._id;
      }

      await axios.post(`${API}/appointments/book`, {
        ...form,
        patientId,
        doctorId: selectedDoctorId || null,
      });

      toast.success(
        suggested
          ? `Appointment submitted. Suggested doctor: ${suggested.name}.`
          : "Appointment request submitted for admin approval.",
        { position: "top-center", autoClose: 3000 }
      );

      setForm({ phone: "", reason: "", doctorId: "" });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Submission failed", {
        position: "top-center",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(`${API}/doctors`);
        setDoctors(res.data);
      } catch (err) {
        toast.error("Failed to load doctors", {
          position: "top-center",
          autoClose: 2000,
        });
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md max-w-md mx-auto mt-10">
      <h2 className="text-xl font-bold text-center mb-4">Book Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Phone number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full border p-2 rounded"
          maxLength={10}
          required
        />
        <textarea
          placeholder="Reason for visit (symptoms, brief history)..."
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
          className="w-full border p-2 rounded h-24"
          required
        />

        <select
          value={form.doctorId}
          onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
          className="w-full border p-2 rounded"
        >
          <option value="">I don't know / Any doctor</option>
          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name} - {d.specialization}
            </option>
          ))}
        </select>

        {form.reason && (
          <div className="mt-2 text-sm text-blue-600">
            {(() => {
              const suggestion = suggestDoctor(form.reason, doctors);
              return suggestion
                ? `Suggested Doctor: ${suggestion.name} (${suggestion.specialization})`
                : "No specific doctor suggestion for this reason.";
            })()}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
      <ToastContainer />
    </div>
  );
}
