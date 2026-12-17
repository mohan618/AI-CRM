import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote,
} from "../controllers/noteController.js";

const router = express.Router();

// Protect all note routes
router.use(protect);

// Create and fetch notes
router.route("/")
    .post(createNote)
    .get(getNotes);

// Single note operations
router.route("/:id")
    .get(getNoteById)
    .put(updateNote)
    .delete(deleteNote);

export default router;