import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserMd, FaCalendarCheck, FaSignOutAlt } from "react-icons/fa";
import axios from "axios";
import AssignedPatients from "./AssingedPatients";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API = import.meta.env.VITE_API_URL;

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [appointments, setAppointments] = useState([]);

  const doctor = JSON.parse(localStorage.getItem("doctorInfo"));
  const token = localStorage.getItem("doctorToken");

  useEffect(() => {
    if (!doctor) navigate("/doctor/login");
  }, [doctor, navigate]);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!doctor?._id) return;
      try {
        const res = await axios.get(
          `${API}/appointments/doctor/${doctor._id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
        toast.error("Failed to load appointments.");
      }
    };
    fetchAppointments();
  }, [doctor, token]);

  const handleLogout = () => {
    localStorage.removeItem("doctorToken");
    localStorage.removeItem("doctorInfo");
    toast.success("Logged out successfully!");
    navigate("/");
  };

  const handleSavePrescription = async (id, prescription, diagnosis) => {
    try {
      await axios.put(
        `${API}/appointments/prescription/${id}`,
        { prescription, diagnosis },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setAppointments((prev) => prev.filter((a) => a._id !== id));
      toast.success("Prescription saved successfully!");
    } catch (err) {
      console.error("Failed to save prescription:", err);
      toast.error("Error saving prescription.");
    }
  };

  const menuItems = [
    { key: "profile", label: "My Profile", icon: <FaUserMd /> },
    { key: "appointments", label: "Appointments", icon: <FaCalendarCheck /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-2 text-gray-700">
            <p>
              <strong>Name:</strong> {doctor?.name}
            </p>
            <p>
              <strong>Email:</strong> {doctor?.email}
            </p>
            <p>
              <strong>Specialization:</strong> {doctor?.specialization}
            </p>
            <p>
              <strong>Phone:</strong> {doctor?.phone}
            </p>
            <p>
              <strong>Experience:</strong> {doctor?.experience} years
            </p>
            <p>
              <strong>Consultation Fee:</strong> Rs. {doctor?.consultationFee}
            </p>
          </div>
        );

      case "appointments":
        return (
          <AssignedPatients
            appointments={appointments}
            handleSavePrescription={handleSavePrescription}
          />
        );

      default:
        return <p>Select an option from the menu.</p>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-indigo-700 text-white flex flex-col py-8 shadow-xl">
        <div className="flex flex-col items-center mb-12">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md">
            <FaUserMd className="text-indigo-700 text-4xl" />
          </div>
          <h3 className="mt-4 font-semibold text-lg tracking-wide">
            Dr. {doctor?.name || "Doctor"}
          </h3>
          <p className="text-sm text-gray-200">{doctor?.specialization}</p>
        </div>

        <ul className="space-y-3 px-4">
          {menuItems.map((item) => (
            <li
              key={item.key}
              className={`cursor-pointer px-4 py-3 flex items-center gap-3 rounded-lg transition-all duration-200 ${
                activeTab === item.key
                  ? "bg-white text-indigo-700 shadow-md font-semibold"
                  : "hover:bg-white/10"
              }`}
              onClick={() => setActiveTab(item.key)}
            >
              {item.icon} {item.label}
            </li>
          ))}
        </ul>

        <button
          onClick={handleLogout}
          className="mt-auto bg-red-500 hover:bg-red-600 text-white w-full py-2 rounded-md flex items-center justify-center gap-1 transition-all"
        >
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      <main className="flex-1 p-8">
        <div className="bg-white shadow-lg rounded-lg p-6 border-t-4 border-indigo-600">
          <h2 className="text-2xl font-bold text-indigo-700 mb-4 capitalize">
            {activeTab}
          </h2>
          {renderContent()}
        </div>
      </main>
      <ToastContainer />
    </div>
  );
}
