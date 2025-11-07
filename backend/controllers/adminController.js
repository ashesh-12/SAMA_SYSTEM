import PatientRequest from "../models/PatientRequest.js";
import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js"; // ✅
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      message: "Admin login successful",
      token,
      admin: { email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPendingRequests = async (req, res) => {
  try {
    const requests = await PatientRequest.find();
    res.json(requests);
  } catch (err) {
    console.error("Error fetching pending requests:", err);
    res.status(500).json({ message: err.message });
  }
};

export const approveRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await PatientRequest.findById(id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    const approvedPatient = new Patient({
      name: request.name,
      email: request.email,
      password: request.password,
      age: request.age,
      phone: request.phone,
      address: request.address,
      dateOfBirth: request.dateOfBirth,
      gender: request.gender,
      status: "approved",
    });

    await approvedPatient.save();
    await PatientRequest.findByIdAndDelete(id);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: approvedPatient.email,
      subject: "✅ Patient Registration Approved",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2 style="color:#2b6cb0;">Hello ${approvedPatient.name},</h2>
          <p>🎉 Your patient registration has been <strong>approved</strong>!</p>
          <p>You can now log in and book appointments.</p>
          <p>📞 Phone: ${approvedPatient.phone}</p>
          <p>🏥 Welcome to SAMA </p>
          <br/>
          <p style="color:#555;">Best Regards,<br/>Sama</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({
      message: "Patient approved, added successfully & email sent ✅",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await PatientRequest.findById(id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: request.email,
      subject: "Registration Request Rejected ❌",
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h3>Hello ${request.name},</h3>
          <p>We regret to inform you that your patient registration request has been <strong>rejected</strong>.</p>
          <p>If you believe this is a mistake, you may try registering again or contact support.</p>
          <br/>
          <p>Regards,<br/>Admin Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    await PatientRequest.findByIdAndDelete(id);

    res.json({
      message: "Patient registration rejected & email sent successfully ❌",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    console.error("Error fetching doctors:", err);
    res.status(500).json({ message: err.message });
  }
};

export const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      specialization,
      timeSlots,
      phone,
      password,
      qualification,
      experience,
      consultationFee,
    } = req.body;

    const existing = await Doctor.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Doctor already exists" });
    }

    const doctor = new Doctor({
      name,
      email,
      specialization,
      phone,
      password,
      qualification,
      experience,
      consultationFee,
      timeSlots,
    });

    await doctor.save();
    res.status(201).json({ message: "Doctor added successfully", doctor });
  } catch (err) {
    console.error("Error adding doctor:", err);
    res.status(500).json({ message: err.message });
  }
};

export const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findByIdAndDelete(id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });

    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const deleteDoctors = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findByIdAndDelete(id);
    if (!doctor) return res.status(404).json({ message: "Patient not found" });

    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
