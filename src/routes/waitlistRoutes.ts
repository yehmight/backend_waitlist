// src/routes/waitlistRoutes.ts
import { Router } from "express";
import { apiLimiter } from "../middleware/rateLimiter";
import { submitWaitlist } from "../controllers/waitlistController";

const router = Router();

/**
 * POST /api/waitlist/submit
 */
router.post("/submit", apiLimiter, submitWaitlist);

export default router;