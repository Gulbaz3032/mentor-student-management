import express from "express";
import dotenv from "dotenv";
import { dbConnect } from "./utils/db";
import multer from "multer";

// Routes
import authRoutes from "./routes/authRoutes";
import studentRoutes from "./routes/studentRoutes";
import mentorRoutes from "./routes/mentorRoutes";
import adminRoutes from "./routes/adminRoutes";
import userRoutes from "./routes/userRoutes";
import sessionRoutes from "./routes/sessionRoutes";
import courseRoutes from "./routes/courseRoutes";
import meddlewareRoutes from "./routes/meddlewareRoutes";
import paymentRoutes from "./routes/paymentRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || "2222";
dbConnect();

// Multer
const upload = multer();
app.use(upload.none());

app.use(
  "/api/payment/webhook",
  express.raw({ type: "application/json" }),
  paymentRoutes
);

// Normal JSON body parser
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/mentor", mentorRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/middleware", meddlewareRoutes);


// ✅ Payment routes
app.use("/api/payment", paymentRoutes);

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});

