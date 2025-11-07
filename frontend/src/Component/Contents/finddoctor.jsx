import { useEffect, useState } from "react";
import axios from "axios";
import { FaUserMd } from "react-icons/fa";

const API = import.meta.env.VITE_API_URL;

export default function FindDoctor() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(`${API}/doctors`);
        setDoctors(res.data);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-center mt-6">Loading doctors...</p>;

  return (
    <div className="p-6">
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or specialization..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded-md text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#0E998C]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
        {filteredDoctors.length === 0 ? (
          <p className="text-center col-span-full text-gray-500">
            No doctors found.
          </p>
        ) : (
          filteredDoctors.map((doc) => (
            <div
              key={doc._id}
              className="bg-white border border-gray-200 p-6 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 flex flex-col justify-between h-full"
            >
              <div className="flex flex-col items-center mb-4">
                {doc.profileImage ? (
                  <img
                    src={doc.profileImage}
                    alt={doc.name}
                    className="w-20 h-20 rounded-full object-cover shadow-md transition-transform duration-300 hover:scale-105"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center shadow-md text-teal-700 text-4xl">
                    <FaUserMd />
                  </div>
                )}
              </div>

              <div className="text-center mb-3">
                <h3 className="font-bold text-xl text-teal-700 mb-1">
                  Dr.{doc.name}
                </h3>
                <p className="text-gray-600 mb-1">{doc.specialization}</p>
                <p className="text-gray-600 mb-1">
                  Experience: {doc.experience} yrs
                </p>
                <p className="text-gray-600">Fee: Rs. {doc.consultationFee}</p>
              </div>

              <div>
                <p className="font-semibold mb-2">Availability:</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 max-h-32 overflow-y-auto">
                  {doc.availability && doc.availability.length > 0 ? (
                    doc.availability.map((a, i) => (
                      <div
                        key={i}
                        className="border border-teal-100 rounded-lg p-2 flex flex-col items-center text-center bg-teal-50/30"
                      >
                        <p className="text-sm font-semibold text-teal-800">
                          {a.day}
                        </p>
                        <div className="flex flex-wrap justify-center gap-1 mt-1">
                          {a.slots.map((s, j) => (
                            <span
                              key={j}
                              className="bg-white text-teal-700 px-2 py-1 rounded-full text-xs border border-teal-200"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 text-sm col-span-2 text-center">
                      No availability listed
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
