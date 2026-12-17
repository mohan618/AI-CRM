import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
    getOverview,
} from "../controllers/analyticsController.js";

const router = express.Router();

// Protect all analytics routes
router.use(protect);

// Dashboard overview
router.get("/overview", getOverview);

export default router;