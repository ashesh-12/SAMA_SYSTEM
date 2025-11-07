import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { FaStethoscope, FaHeartbeat, FaUserMd } from "react-icons/fa";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <section className="pt-24 bg-gradient-to-r from-teal-500 to-teal-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            Your Health, Our Priority
          </h1>
          <p className="mt-4 text-lg text-gray-100 max-w-2xl mx-auto">
            Book appointments, and access digital healthcare all in one
            platform.
          </p>
          <div className="mt-8 space-x-4">
            <Link
              to="/find-doctor"
              className="px-6 py-3 bg-white text-teal-700 font-semibold rounded-lg shadow hover:bg-gray-100"
            >
              Find Doctors
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Our Key Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-12 text-center">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <FaUserMd className="mx-auto text-teal-600 h-10 w-10" />
              <h3 className="mt-4 font-semibold text-gray-800">
                Doctor Appointments
              </h3>
              <p className="mt-2 text-gray-600">
                Easily schedule consultations with specialists.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <FaStethoscope className="mx-auto text-teal-600 h-10 w-10" />
              <h3 className="mt-4 font-semibold text-gray-800">
                Symptom Checker
              </h3>
              <p className="mt-2 text-gray-600">
                Find possible causes and treatment advice quickly.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <FaHeartbeat className="mx-auto text-teal-600 h-10 w-10" />
              <h3 className="mt-4 font-semibold text-gray-800">
                Health Articles
              </h3>
              <p className="mt-2 text-gray-600">
                Learn about diseases, prevention & wellness.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 text-center gap-8">
          <div>
            <h3 className="text-4xl font-extrabold text-teal-600">50+</h3>
            <p className="mt-2 text-gray-600">Doctors</p>
          </div>
          <div>
            <h3 className="text-4xl font-extrabold text-teal-600">500+</h3>
            <p className="mt-2 text-gray-600">Patients Served</p>
          </div>
          <div>
            <h3 className="text-4xl font-extrabold text-teal-600">24/7</h3>
            <p className="mt-2 text-gray-600">Support</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
