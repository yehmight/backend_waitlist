// src/routes/adminRoutes.ts
import { Router } from "express";
import { apiLimiter } from "../middleware/rateLimiter";
import { authenticateJWT } from "../middleware/authMiddleware";
import { adminLogin } from "../controllers/authController";
import {
  downloadWaitlistCSV,
} from "../controllers/waitlistController";

import { getAllWaitlistUsers } from "../controllers/data";

const router = Router();

/**
 * POST /api/admin/login
 */
router.post("/login", apiLimiter, adminLogin);

/**
 * GET /api/admin/download
 * Protected route
 */
router.get("/download", apiLimiter, authenticateJWT, downloadWaitlistCSV);


router.get("/users", getAllWaitlistUsers);
/**
 * GET /api/admin/dashboard
 * Protected route
 */
router.get("/secured/ytrewq123456", authenticateJWT, (req, res) => {
  res.json({ message: "This is a protected dashboard." });
});



export default router;