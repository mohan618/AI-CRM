import express from "express";

import {
    createContact,
    getContacts,
    getContactById,
    updateContact,
    deleteContact,
} from "../controllers/contactController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all contact routes
router.use(protect);

// Create Contact
router.post("/", createContact);

// Get All Contacts
router.get("/", getContacts);

// Get Single Contact
router.get("/:id", getContactById);

// Update Contact and Favorite Status
router.put("/:id", updateContact);

// Delete Contact
router.delete("/:id", deleteContact);

export default router;