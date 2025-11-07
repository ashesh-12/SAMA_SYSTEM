import express from "express";
import {
  getPendingRequests,
  approveRequest,
  rejectRequest,
  getAllPatients,
  getAllDoctors,
  addDoctor,
  deletePatient,
  loginAdmin,
  deleteDoctors,
} from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/pending", getPendingRequests);
router.put("/approve/:id", approveRequest);
router.delete("/reject/:id", rejectRequest);
router.get("/patients", getAllPatients);
router.delete("/patients/:id", deletePatient);
router.get("/doctors", getAllDoctors);
router.post("/add", addDoctor);
router.delete("/doctors/:id", deleteDoctors);

export default router;
