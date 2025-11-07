import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaFemale,
  FaMale,
  FaCalendarAlt,
  FaListUl,
  FaFileMedical,
  FaStethoscope,
  FaSignOutAlt,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AppointmentBook from "./Appointment/AppointmentBook";
import Prescription from "./Prescription";
import PastHistory from "./PastHistory";
import SymptomChecker from "../SymptomChecker/SymptomChecker";
export default function PatientDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("details");

  const patient = JSON.parse(localStorage.getItem("patientInfo"));

  const profileIcon =
    patient?.gender === "female" ? (
      <FaFemale className="text-pink-500 text-4xl" />
    ) : patient?.gender === "male" ? (
      <FaMale className="text-blue-600 text-4xl" />
    ) : (
      <FaUser className="text-teal-700 text-4xl" />
    );

  const renderContent = () => {
    switch (activeTab) {
      case "details":
        return (
          <div className="space-y-2 text-gray-700">
            <p>
              <strong>Name:</strong> {patient?.name}
            </p>
            <p>
              <strong>Email:</strong> {patient?.email}
            </p>
            <p>
              <strong>Age:</strong> {patient?.age}
            </p>
            <p>
              <strong>Phone NO.:</strong> {patient?.phone}
            </p>
            <p>
              <strong>Gender:</strong> {patient?.gender}
            </p>
            <p>
              <strong>Birth Date:</strong>{" "}
              {patient?.dateOfBirth
                ? new Date(patient.dateOfBirth).toISOString().split("T")[0]
                : "N/A"}
            </p>
            <p>
              <strong>Address:</strong> {patient?.address}
            </p>
          </div>
        );
      case "SymptomChecker":
        return <SymptomChecker />;
      case "book":
        return <AppointmentBook patientId={patient?.id} />;

      case "prescription":
        return <Prescription patientId={patient?.id} />;

      case "history":
        return <PastHistory patientId={patient?.id} />;

      default:
        return <p>Select an option from the menu.</p>;
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("patientToken");
      localStorage.removeItem("patientInfo");

      toast.success("Logged out successfully!", {
        position: "top-center",
        autoClose: 2000,
      });
      navigate("/patient-login");
    } catch (err) {
      toast.error("Something went wrong during logout.", {
        position: "top-center",
        autoClose: 3000,
      });
    }
  };

  const menuItems = [
    { key: "details", label: "My Details", icon: <FaUser /> },
    {
      key: "SymptomChecker",
      label: "SymptomChecker",
      icon: <FaStethoscope size={20} />,
    },
    { key: "book", label: "Book Appointment", icon: <FaCalendarAlt /> },
    { key: "prescription", label: "Prescriptions", icon: <FaFileMedical /> },
    { key: "history", label: "Past History", icon: <FaListUl /> },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-teal-700 text-white flex flex-col py-8 shadow-xl">
        <div className="flex flex-col items-center mb-12">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md">
            {profileIcon}
          </div>
          <h3 className="mt-4 font-semibold text-lg tracking-wide">
            {patient?.name || "Patient"}
          </h3>
        </div>

        <ul className="space-y-3 px-4">
          {menuItems.map((item) => (
            <li
              key={item.key}
              className={`cursor-pointer px-4 py-3 flex items-center gap-3 rounded-lg transition-all duration-200 ${
                activeTab === item.key
                  ? "bg-white text-teal-700 shadow-md font-semibold"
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
        <div className="bg-white shadow-lg rounded-lg p-6 border-t-4 border-teal-600">
          <h2 className="text-2xl font-bold text-teal-700 mb-4 capitalize">
            {activeTab}
          </h2>
          {renderContent()}
        </div>
      </main>
      <ToastContainer />
    </div>
  );
}
