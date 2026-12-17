import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
} from "../controllers/taskController.js";

const router = express.Router();

// Protect all task routes
router.use(protect);

// Create and fetch tasks
router.route("/")
    .post(createTask)
    .get(getTasks);

// Single task operations
router.route("/:id")
    .get(getTaskById)
    .put(updateTask)
    .delete(deleteTask);

export default router;