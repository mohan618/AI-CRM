import express from "express";

import {
    registerUser,
    loginUser,
    getMe,
    updateProfile,
    changePassword,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================================
// PUBLIC ROUTES
// ==========================================

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// ==========================================
// PROTECTED ROUTES
// ==========================================

// Get Logged-in User
router.get("/me", protect, getMe);

// Update User Profile
router.put("/profile", protect, updateProfile);

// Change Password
router.put("/change-password", protect, changePassword);

export default router;