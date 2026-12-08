import express from "express";

import { askGemini } from "../controllers/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// AI Task Auto-Summarizer
router.post(
    "/ask",
    authMiddleware,
    roleMiddleware("Admin", "Buyer", "Seller"),
    aiRateLimiter,
    askGemini
);

export default router;