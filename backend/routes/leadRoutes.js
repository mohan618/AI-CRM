import express from "express";

import {
    createLead,
    getLeads,
    getLeadById,
    updateLead,
    deleteLead,
    bulkDeleteLeads,
} from "../controllers/leadController.js";

import {
    reorderLeads,
} from "../controllers/pipelineController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all lead routes
router.use(protect);

// Create Lead
router.post("/", createLead);

// Get All Leads
router.get("/", getLeads);

// Bulk Delete Leads
router.delete("/bulk", bulkDeleteLeads);

// Update Pipeline Stage and Card Position
router.patch("/reorder", reorderLeads);

// Get Single Lead
router.get("/:id", getLeadById);

// Update Lead
router.put("/:id", updateLead);

// Delete Single Lead
router.delete("/:id", deleteLead);

export default router;