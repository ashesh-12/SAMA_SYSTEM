import express from "express";
import {
  addDoctor,
  getAllDoctors,
  loginDoctor,
} from "../controllers/doctorController.js";

const router = express.Router();

router.post("/add", addDoctor);
router.get("/", getAllDoctors);
router.post("/login", loginDoctor);

export default router;
