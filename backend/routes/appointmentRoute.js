import express from "express";
import {
  bookAppointment,
  getPendingAppointments,
  approveAppointment,
  rejectAppointment,
  getDoctorAppointments,
  addPrescription,
  getPatientAppointments,
} from "../controllers/appointmentController.js";

const router = express.Router();

router.post("/book", bookAppointment);
router.get("/pending", getPendingAppointments);
router.put("/approve/:id", approveAppointment);
router.delete("/reject/:id", rejectAppointment);
router.get("/doctor/:doctorId", getDoctorAppointments);
router.get("/patient/:patientId", getPatientAppointments);
router.put("/prescription/:id", addPrescription);

export default router;
