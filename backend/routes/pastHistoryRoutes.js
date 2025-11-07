import express from "express";
import mongoose from "mongoose";
import PastHistory from "../models/PastHistory.js";

const router = express.Router();

router.get("/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(patientId)) {
      return res.status(400).json({ message: "Invalid patient ID" });
    }

    const history = await PastHistory.find({ patientId })
      .populate("doctorId", "name email specialization")
      .sort({ dateOfDoctorVisited: -1 });

    res.json(history);
  } catch (err) {
    console.error("❌ Error fetching past history:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
