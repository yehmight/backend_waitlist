
// src/app.ts
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import connectDB from "./config/db";
import waitlistRoutes from "./routes/waitlistRoutes";
import adminRoutes from "./routes/adminRoutes";

dotenv.config();

const app = express();

// Global Middlewares
app.use(helmet());
app.use(express.json());

app.set('trust proxy', 1); // Trust first proxy for rate limiting


// CORS – allow only specific origins
const allowedOrigins = [process.env.BASE_URL || "http://localhost:3000"];
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // allow non-browser requests like Postman
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/waitlist", waitlistRoutes);
app.use("/api/admin", adminRoutes);



// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "Endpoint not found" });
});

// Global error handler
app.use(
  (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
);

export default app;
