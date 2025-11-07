import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Patient from "../models/Patient.js";
import PatientRequest from "../models/PatientRequest.js";

export const registerPatient = async (req, res) => {
  try {
    const { name, email, password, age, phone, address, gender, dateOfBirth } =
      req.body;

    const existingPatient = await Patient.findOne({
      email: email.trim().toLowerCase(),
    });
    const pendingRequest = await PatientRequest.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingPatient || pendingRequest) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newRequest = new PatientRequest({
      name,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      age,
      phone,
      address,
      gender,
      dateOfBirth,
    });

    await newRequest.save();

    res.status(201).json({ message: "Registration request submitted." });
  } catch (err) {
    console.error("❌ Error in registerPatient:", err);
    res.status(500).json({ message: err.message });
  }
};

export const loginPatient = async (req, res) => {
  try {
    const { email, password } = req.body;
    const emailFormatted = email.trim().toLowerCase();

    const patient = await Patient.findOne({ email: emailFormatted });
    if (!patient) {
      return res.status(400).json({
        success: false,
        message: "Account does not exist",
      });
    }

    if (patient.status !== "approved") {
      return res.status(403).json({
        success: false,
        message: "Account not approved by admin",
      });
    }

    const isMatch = await bcrypt.compare(password, patient.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      { id: patient._id, role: "patient" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      patient: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        age: patient.age,
        gender: patient.gender,
        address: patient.address,
        dateOfBirth: patient.dateOfBirth,
      },
    });
  } catch (err) {
    console.error("Error in loginPatient:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
};

export const approvePatient = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await PatientRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ message: "Patient request not found" });
    }

    const newPatient = new Patient({
      name: request.name,
      email: request.email,
      password: request.password,
      age: request.age,
      phone: request.phone,
      address: request.address,
      gender: request.gender,
      dateOfBirth: request.dateOfBirth,
      status: "approved",
    });

    await newPatient.save();
    await request.deleteOne();

    res
      .status(200)
      .json({ message: "Patient approved successfully", patient: newPatient });
  } catch (err) {
    console.error("Error in approvePatient:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
