import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Specializations = [
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Pediatrician",
  "General Physician",
  "Orthopedic",
  "Psychiatrist",
  "Gynecologist",
];

const API = import.meta.env.VITE_API_URL;

export default function AddDoctorModal({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    phone: "",
    email: "",
    password: "",
    qualification: "",
    experience: "",
    consultationFee: "",
  });

  const [selectedDay, setSelectedDay] = useState("Sunday");
  const [slotInput, setSlotInput] = useState("");
  const [availability, setAvailability] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSlotAdd = (e) => {
    if (e.key === "Enter" && slotInput.trim()) {
      e.preventDefault();
      const newSlot = slotInput.trim();
      const existingDay = availability.find((a) => a.day === selectedDay);

      if (existingDay) {
        if (!existingDay.slots.includes(newSlot)) {
          setAvailability((prev) =>
            prev.map((a) =>
              a.day === selectedDay ? { ...a, slots: [...a.slots, newSlot] } : a
            )
          );
        } else {
          toast.info("Slot already added for this day");
        }
      } else {
        setAvailability((prev) => [
          ...prev,
          { day: selectedDay, slots: [newSlot] },
        ]);
      }
      setSlotInput("");
    }
  };

  const handleRemoveSlot = (day, slot) => {
    setAvailability((prev) =>
      prev
        .map((a) =>
          a.day === day ? { ...a, slots: a.slots.filter((s) => s !== slot) } : a
        )
        .filter((a) => a.slots.length > 0)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!formData.name || !formData.email || !formData.password) {
      toast.error("Please fill in all required fields!");
      setLoading(false);
      return;
    }

    const dataToSend = { ...formData, availability };

    try {
      await axios.post(`${API}/doctors/add`, dataToSend);
      toast.success("Doctor added successfully!");
      onAdd();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to add doctor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center text-[#0E998C] mb-6">
          Add New Doctor
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Doctor Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 w-full text-sm text-gray-700"
            />

            <select
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 w-full text-sm text-gray-700"
            >
              <option value="">Select Specialization</option>
              {Specializations.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>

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
              placeholder="doctor@gmail.com"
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
              type="text"
              name="qualification"
              placeholder="Qualification (e.g., MBBS, MD)"
              value={formData.qualification}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 w-full text-sm text-gray-700"
            />

            <input
              type="number"
              name="experience"
              placeholder="Experience (years)"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              required
              className="border rounded px-3 py-2 w-full text-sm text-gray-700"
            />

            <input
              type="number"
              name="consultationFee"
              placeholder="Consultation Fee"
              value={formData.consultationFee}
              onChange={handleChange}
              min="0"
              required
              className="border rounded px-3 py-2 w-full text-sm text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Availability
            </label>
            <div className="flex gap-2">
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="border rounded px-3 py-2 w-1/2 text-sm text-gray-700"
              >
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
                type="text"
                placeholder="e.g. 10am-12pm"
                value={slotInput}
                onChange={(e) => setSlotInput(e.target.value)}
                onKeyDown={handleSlotAdd}
                className="border rounded px-3 py-2 w-1/2 text-sm text-gray-700"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {availability.map((a) =>
                a.slots.map((slot) => (
                  <span
                    key={`${a.day}-${slot}`}
                    className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                  >
                    {a.day} {slot}
                    <button
                      type="button"
                      onClick={() => handleRemoveSlot(a.day, slot)}
                      className="font-bold hover:text-red-500"
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>
          <div className="text-center">
            <button
              type="submit"
              disabled={loading}
              className={`${
                loading ? "bg-gray-400" : "bg-[#0E998C] hover:bg-[#0D8A7F]"
              } text-white px-6 py-2 rounded text-sm`}
            >
              {loading ? "Saving..." : "Save Doctor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
