import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import PatientRegister from "./Component/PatientPage/PatientRegister";
import PatientLogin from "./Component/PatientPage/PatientLogin";
import AdminDashboard from "./Component/AdminPage/AdminDashboard";
import PatientDashboard from "./Component/PatientPage/PatientDashboard";
import PatientManagement from "./Component/AdminPage/PatientManagement";
import DoctorManagement from "./Component/AdminPage/DoctorManagment/DoctorManagement";
import FindDoctor from "./Component/Contents/finddoctor";
import AppointmentBook from "./Component/PatientPage/Appointment/AppointmentBook";
import AppointmentManagement from "./Component/AdminPage/AppointmentManagement";
import DoctorLogin from "./Component/DoctorPage/DoctorLogin";
import DoctorDashboard from "./Component/DoctorPage/DoctorDashboard";
import HomePage from "./Layout/HomePage";
import HealthArticles from "./Component/Contents/HealthArticles";
import DashboardLayout from "./Layout/DashboardLayout";
import AdminLogin from "./Component/AdminPage/AdminLogin";
import AdminLayout from "./Layout/AdminLayout";
import SymptomChecker from "./Component/SymptomChecker/SymptomChecker";
import SymptomForm from "./Component/SymptomChecker/SymptomForm";
import BodyMap from "./Component/SymptomChecker/BodyMap";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/health-articles" element={<HealthArticles />} />
          <Route path="/find-doctor" element={<FindDoctor />} />
          <Route path="/patient-register" element={<PatientRegister />} />
          <Route path="/patient-login" element={<PatientLogin />} />
          <Route path="/doctor-login" element={<DoctorLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          {/* Symptom Checker */}
          <Route path="/symptom-checker" element={<SymptomChecker />} />
          <Route path="/symptom-form" element={<SymptomForm />} />
          <Route path="/bodymap" element={<BodyMap />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route
            path="/admin/appointment-management"
            element={<AppointmentManagement />}
          />
          <Route
            path="/admin/doctor-management"
            element={<DoctorManagement />}
          />
          <Route
            path="/admin/patient-management"
            element={<PatientManagement />}
          />
        </Route>
        <Route element={<DashboardLayout />}>
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route
            path="/patient/AppointmentBook"
            element={<AppointmentBook />}
          />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
