import mongoose from "mongoose";
const { Schema } = mongoose;

const pastHistorySchema = new Schema(
  {
    patientId: { type: Schema.Types.ObjectId, ref: "Patient", required: true },

    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", default: null },

    diagnosis: { type: String, required: true },
    prescription: { type: String, required: true },

    dateOfDoctorVisited: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("PastHistory", pastHistorySchema);
