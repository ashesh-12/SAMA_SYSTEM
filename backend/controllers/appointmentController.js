import Appointment from "../models/Appointment.js";
import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js";
import PastHistory from "../models/PastHistory.js";
import mongoose from "mongoose";
import nodemailer from "nodemailer";

function fcfsSort(appointments) {
  return appointments.sort((a, b) => {
    if (a.createdAt && b.createdAt) {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      if (dateA < dateB) return -1;
      if (dateA > dateB) return 1;
    }
    if (a._id < b._id) return -1;
    if (a._id > b._id) return 1;
    return 0;
  });
}

export const bookAppointment = async (req, res) => {
  try {
    const { patientId, reason, phone, doctorId } = req.body;

    if (!patientId || !reason || !phone) {
      return res
        .status(400)
        .json({ message: "patientId, reason, and phone are required" });
    }

    const patientExists = await Patient.findById(patientId);
    if (!patientExists)
      return res.status(404).json({ message: "Patient not found" });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const existingAppointment = await Appointment.findOne({
      patientId,
      createdAt: { $gte: today, $lt: tomorrow },
    });

    if (existingAppointment) {
      return res.status(400).json({
        message:
          "You can only book one appointment per day. Please try again tomorrow.",
      });
    }

    const appointment = await Appointment.create({
      patientId,
      reason,
      phone,
      doctorId: doctorId || null,
      status: "pending",
      timeSlot: null,
    });

    return res.status(201).json({
      message: "Appointment request submitted successfully",
      appointment,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Error booking appointment",
      error: err.message,
    });
  }
};

export const getPendingAppointments = async (req, res) => {
  try {
    const pendings = await Appointment.find({ status: "pending" })
      .populate("patientId", "name email phone")
      .populate("doctorId", "name specialization")
      .lean();
    const sortedAppointments = fcfsSort(pendings);
    res.json(
      sortedAppointments.map((a) => ({
        id: a._id,
        reason: a.reason,
        phone: a.phone,
        createdAt: a.createdAt,
        patient: a.patientId
          ? {
              id: a.patientId._id,
              name: a.patientId.name,
              email: a.patientId.email,
              phone: a.patientId.phone,
            }
          : null,
        doctor: a.doctorId
          ? {
              id: a.doctorId._id,
              name: a.doctorId.name,
              specialization: a.doctorId.specialization,
            }
          : null,
        doctorId: a.doctorId ? a.doctorId._id : null,
        status: a.status,
      }))
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching pending appointments" });
  }
};

export const approveAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { doctorId, day, timeSlot } = req.body;

    if (!doctorId || !day || !timeSlot)
      return res
        .status(400)
        .json({ message: "doctorId, day, and timeSlot are required" });

    if (
      !mongoose.Types.ObjectId.isValid(id) ||
      !mongoose.Types.ObjectId.isValid(doctorId)
    )
      return res.status(400).json({ message: "Invalid IDs" });

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const updated = await Appointment.findByIdAndUpdate(
      id,
      { doctorId, day, timeSlot, status: "approved" },
      { new: true }
    )
      .populate("patientId", "name email ")
      .populate("doctorId", "name email specialization")
      .lean();

    if (!updated)
      return res.status(404).json({ message: "Appointment not found" });

    const patient = updated.patientId;
    const assignedDoctor = updated.doctorId;
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: patient.email,
      subject: "Appointment Approved ✅",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2 style="color:#2b6cb0;">Dear ${patient.name},</h2>
          <p>Your appointment has been <strong>approved</strong>.</p>
          <p><strong>Doctor:</strong> Dr. ${assignedDoctor.name} (${assignedDoctor.specialization})</p>
          <p><strong>Time:</strong> ${timeSlot}</p>
          <p><strong>Day:</strong> ${day}</p>
          <br/>
          <p>Thank you for choosing our platform.</p>
          <p style="color:#555;">Best regards,<br/>Sama</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({
      message: "Appointment approved and email sent successfully",
      appointment: updated,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Error approving appointment",
      error: err.message,
    });
  }
};

export const rejectAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findById(id);
    if (!appointment)
      return res.status(404).json({ message: "Appointment not found" });

    appointment.status = "rejected";
    await appointment.save();

    res.json({ message: "Appointment rejected successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error rejecting appointment" });
  }
};

export const getPatientAppointments = async (req, res) => {
  try {
    const { patientId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(patientId)) {
      return res.status(400).json({ message: "Invalid patient ID" });
    }

    const appointments = await Appointment.find({ patientId })
      .populate("doctorId", "name email specialization")
      .lean();

    res.json(
      appointments.map((a) => ({
        _id: a._id,
        doctor: a.doctorId || null,
        prescription: a.prescription || "",
        diagnosis: a.diagnosis || "",
        status: a.status,
      }))
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching patient prescriptions" });
  }
};

function sortDoctorSchedule(appointments) {
  return appointments.sort((a, b) => {
    const dayA = new Date(a.day);
    const dayB = new Date(b.day);
    if (dayA < dayB) return -1;
    if (dayA > dayB) return 1;

    if (a.timeSlot && b.timeSlot) {
      if (a.timeSlot < b.timeSlot) return -1;
      if (a.timeSlot > b.timeSlot) return 1;
    }
    return 0;
  });
}

export const getDoctorAppointments = async (req, res) => {
  try {
    const { doctorId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(doctorId))
      return res.status(400).json({ message: "Invalid doctor ID" });

    const appointments = await Appointment.find({
      doctorId,
      status: "approved",
    })
      .populate("patientId", "name email")
      .lean();
    const sortedAppointments = sortDoctorSchedule(appointments);
    res.json(
      sortedAppointments.map((a) => ({
        id: a._id,
        patient: a.patientId
          ? {
              id: a.patientId._id,
              name: a.patientId.name,
              email: a.patientId.email,
            }
          : null,
        reason: a.reason,
        day: a.day,
        timeSlot: a.timeSlot,
        status: a.status,
        prescription: a.prescription || "",
        diagnosis: a.diagnosis || "",
      }))
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching doctor appointments" });
  }
};

export const addPrescription = async (req, res) => {
  try {
    const { id } = req.params;
    const { prescription, diagnosis } = req.body;

    if (!prescription || !diagnosis)
      return res.status(400).json({
        message: "Both prescription and disease diagnosis are required",
      });

    const updated = await Appointment.findByIdAndUpdate(
      id,
      { prescription, diagnosis, status: "completed" },
      { new: true }
    )
      .populate("patientId", "name email phone")
      .populate("doctorId", "name specialization")
      .lean();

    if (!updated)
      return res.status(404).json({ message: "Appointment not found" });

    const patient = updated.patientId;
    const doctor = updated.doctorId;

    await PastHistory.create({
      patientId: new mongoose.Types.ObjectId(patient._id),
      doctorId: new mongoose.Types.ObjectId(doctor._id),
      diagnosis,
      prescription,
      dateOfDoctorVisited: new Date(),
    });
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: patient.email,
      subject: "Your Prescription & Diagnosis 💊",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h3>Hello ${patient.name},</h3>
          <p>Your appointment has been marked as <strong>completed</strong> ✅</p>
          <p><strong>Doctor:</strong> Dr. ${doctor.name} (${doctor.specialization})</p>
          <p><strong>Disease Diagnosed:</strong> ${diagnosis}</p>
          <p><strong>Prescription:</strong></p>
          <blockquote style="background:#f1f1f1;padding:10px;border-left:3px solid #2b6cb0;">
            ${prescription}
          </blockquote>
          <p>📌 Please follow the prescribed medication and care instructions.</p>
          <p>Wishing you a speedy recovery! 🌿</p>
          <p style="color:#555;">Regards,<br/>Sama</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({
      message:
        "Prescription and disease diagnosis added, email sent successfully ✅",
      appointment: updated,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error adding prescription", error: err.message });
  }
};
