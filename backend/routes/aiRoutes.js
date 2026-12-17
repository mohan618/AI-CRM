import express from "express";

import {
    generateLeadSummary,
    generateEmail,
    generateSalesInsights,
} from "../controllers/aiController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all AI routes
router.use(protect);

// ==========================================
// 1. AI CONFIGURATION STATUS
// ==========================================

router.get("/status", (req, res) => {
    const configured = Boolean(
        process.env.GROQ_API_KEY?.trim()
    );

    return res.status(200).json({
        success: true,
        configured,
        provider: "Groq",
        model: "openai/gpt-oss-120b",
    });
});

// ==========================================
// 2. AI LEAD SUMMARY
// ==========================================

router.post(
    "/lead-summary",
    generateLeadSummary
);

// ==========================================
// 3. AI EMAIL GENERATOR
// ==========================================

router.post(
    "/generate-email",
    generateEmail
);

// ==========================================
// 4. AI SALES INSIGHTS
// ==========================================

router.post(
    "/sales-insights",
    generateSalesInsights
);

export default router;