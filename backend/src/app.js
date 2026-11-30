import express from "express";
import cors from "cors";
import { prisma } from "./lib/prisma.js";
import authRoutes from "./routes/auth.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import appointmentRoutes from "./routes/appointment.routes.js";
import contactRoutes from "./routes/contact.routes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  })
);

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/contact", contactRoutes);

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    message: "Backend is running!",
  });
});

app.get("/api/health/db", async (_req, res) => {
  try {
    await prisma.user.count();

    res.status(200).json({
      message: "Database connection is working!",
    });
  } catch (error) {
    console.error(
      "Database health check failed:",
      error.code || error.name
    );

    res.status(503).json({
      message: "Database is unavailable",
    });
  }
});

export default app;