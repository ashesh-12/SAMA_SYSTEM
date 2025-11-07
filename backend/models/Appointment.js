import mongoose from "mongoose";
const { Schema } = mongoose;

const appointmentSchema = new Schema(
  {
    patientId: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", default: null },
    reason: { type: String, required: true },
    phone: { type: String, required: true },
    day: {
      type: String,
    },
    timeSlot: { type: String, default: null },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    disease: String,
    prescription: { type: String, default: null },
  },
  { timestamps: true }
);
export default mongoose.model("Appointment", appointmentSchema);
