import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import patientRoute from "./routes/patientRoute.js";
import adminRoute from "./routes/adminRoute.js";
import doctorRoute from "./routes/doctorRoute.js";
import appointmentRoutes from "./routes/appointmentRoute.js";
import PastHistoryRoutes from "./routes/pastHistoryRoutes.js";
import pythonRoute from "./routes/pythonRoute.js";
dotenv.config();
const app = express();
connectDB();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use("/api/appointments", appointmentRoutes);
app.use("/api/patients", patientRoute);
app.use("/api/admin", adminRoute);
app.use("/api/doctors", doctorRoute);
app.use("/api/pasthistory", PastHistoryRoutes);
app.use("/api/python", pythonRoute);
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
