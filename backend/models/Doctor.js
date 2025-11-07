import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: String,
    specialization: String,
    phone: String,
    email: { type: String, unique: true },
    password: String,
    qualification: String,
    experience: Number,
    consultationFee: Number,
    status: { type: String, default: "active" },
    availability: [
      {
        day: {
          type: String,
          enum: [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
        },
        slots: [String],
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);
