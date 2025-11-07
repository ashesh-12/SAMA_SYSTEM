import mongoose from "mongoose";

const patientRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    age: { type: Number },
    phone: { type: Number },
    gender: { type: String },
    dateOfBirth: { type: Date },
    address: { type: String },
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.model("PatientRequest", patientRequestSchema);
