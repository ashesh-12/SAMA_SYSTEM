import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaSignOutAlt, FaBars, FaHeart } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isAuthenticated = false;
  const user = { role: "Admin" };
  const logout = () => console.log("Logged out");

  const handleLogout = () => {
    logout();
    navigate("/login");
    setUserMenuOpen(false);
  };
  const isActive = (path) =>
    location.pathname === path
      ? "text-teal-600 font-semibold border-b-2 border-teal-600 pb-1"
      : "text-gray-700 hover:text-teal-600";

  const handleLogin = (role) => {
    if (role === "patient") {
      navigate("/patient-login");
    } else if (role === "doctor") {
      navigate("/doctor-login");
    } else if (role === "admin") {
      navigate("/admin-login");
    }
    setUserMenuOpen(false);
  };
  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <Link to="/" className="flex items-center space-x-2">
          <FaHeart className="h-8 w-8 text-teal-600" />
          <span className="text-2xl font-bold text-gray-900">SAMA</span>
        </Link>

        <nav className="hidden md:flex space-x-8">
          <Link to="/symptom-checker" className={isActive("/symptom-checker")}>
            Symptom Checker
          </Link>
          <Link to="/health-articles" className={isActive("/health-articles")}>
            Health Articles
          </Link>
          <Link to="/find-doctor" className={isActive("/find-doctor")}>
            Find Doctors
          </Link>
        </nav>

        <div className="relative ">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <FaUser className="h-5 w-5 text-gray-600" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg border rounded-md z-50 p-2">
              {isAuthenticated ? (
                <>
                  <div className="text-sm mb-2">
                    Logged in as: <b>{user.role}</b>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-2 py-1 hover:bg-gray-100 text-sm"
                  >
                    <FaSignOutAlt className="h-4 w-4 mr-2" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleLogin("admin")}
                    className="block w-full py-1 hover:bg-gray-100 text-sm"
                  >
                    Login as Admin
                  </button>
                  <button
                    onClick={() => handleLogin("doctor")}
                    className="block w-full py-1 hover:bg-gray-100 text-sm"
                  >
                    Login as Doctor
                  </button>
                  <button
                    onClick={() => handleLogin("patient")}
                    className="block w-full py-1 hover:bg-gray-100 text-sm"
                  >
                    Login as Patient
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        <button
          className="md:hidden p-2 hover:bg-gray-100 rounded-full"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FaBars className="h-5 w-5 text-gray-600" />
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden flex flex-col space-y-2 px-4 pb-4">
          <Link to="/symptom-checker" className={isActive("/symptom-checker")}>
            Symptom Checker
          </Link>
          <Link to="/health-articles" className={isActive("/health-articles")}>
            Health Articles
          </Link>
          <Link to="/find-doctor" className={isActive("/find-doctor")}>
            Find Doctors
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
