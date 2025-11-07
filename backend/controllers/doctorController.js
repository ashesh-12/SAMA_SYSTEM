import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Doctor from "../models/Doctor.js";
import dotenv from "dotenv";
dotenv.config();

export const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      specialization,
      phone,
      qualification,
      experience,
      consultationFee,
      availability,
    } = req.body;

    const existing = await Doctor.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Doctor already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = new Doctor({
      name,
      email,
      password: hashedPassword,
      specialization,
      phone,
      qualification,
      experience,
      consultationFee,
      availability,
    });

    await doctor.save();

    res.status(201).json({
      message: "Doctor added successfully",
      doctor,
    });
  } catch (err) {
    console.error("Error adding doctor:", err);
    res.status(500).json({ message: err.message });
  }
};
export const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;

    const doctor = await Doctor.findOne({ email });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: doctor._id, role: "doctor" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    const { password: _, ...doctorData } = doctor._doc;

    res.status(200).json({
      message: "Doctor login successful",
      token,
      doctor: doctorData,
    });
  } catch (error) {
    console.error("Doctor login error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};
export const getAllDoctors = async (req, res) => {
  const doctors = await Doctor.find();
  res.status(200).json(doctors);
};
