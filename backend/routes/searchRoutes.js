import express from "express";

import {
    globalSearch,
} from "../controllers/searchController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all search routes
router.use(protect);

// Global Search
router.get("/", globalSearch);

export default router;