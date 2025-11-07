import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/symptoms", async (req, res) => {
  try {
    const response = await axios.post(
      "http://localhost:8000/api/symptoms",
      req.body
    );
    res.json(response.data);
  } catch (err) {
    console.error("Python API error:", err.message);
    res.status(500).json({ error: "Failed to connect to Python backend" });
  }
});

export default router;
