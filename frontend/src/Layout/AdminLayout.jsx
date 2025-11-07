import { Outlet, Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import { toast } from "react-toastify";

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    toast.info("Logged out successfully!");
    navigate("/");
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      <aside
        className={`fixed md:static top-0 left-0 h-full md:h-auto w-64 bg-white shadow-lg p-6 z-50 transform transition-transform duration-300 
        ${menuOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-indigo-600">Admin</h2>
          <button
            className="md:hidden text-gray-600 hover:text-indigo-600"
            onClick={() => setMenuOpen(false)}
          >
            <FaTimes size={22} />
          </button>
        </div>

        <nav className="space-y-4">
          <Link
            to="/admin-dashboard"
            className="block text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded transition"
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/admin/patient-management"
            className="block text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded transition"
            onClick={() => setMenuOpen(false)}
          >
            Patient Management
          </Link>
          <Link
            to="/admin/doctor-management"
            className="block text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded transition"
            onClick={() => setMenuOpen(false)}
          >
            Doctor Management
          </Link>
          <Link
            to="/admin/appointment-management"
            className="block text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded transition"
            onClick={() => setMenuOpen(false)}
          >
            Appointment Management
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-10 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
