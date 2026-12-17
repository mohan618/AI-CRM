import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ==========================================
// GENERATE JWT TOKEN
// ==========================================

const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id.toString(),
            tokenVersion: user.tokenVersion ?? 0,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d",
            algorithm: "HS256",
        }
    );
};

// ==========================================
// FORMAT USER RESPONSE
// ==========================================

const formatUser = (user) => {
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        company: user.company || "",
        avatar: user.avatar || "",
        role: user.role || "Member",
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
};

// ==========================================
// PASSWORD VALIDATION
// ==========================================

const isValidPassword = (password) => {
    return (
        typeof password === "string" &&
        password.length >= 8 &&
        password.trim().length > 0 &&
        Buffer.byteLength(password) <= 72
    );
};

// ==========================================
// 1. REGISTER USER
// ==========================================

export const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            company = "",
        } = req.body || {};

        // Validate Name
        if (
            typeof name !== "string" ||
            !name.trim() ||
            name.trim().length > 120
        ) {
            return res.status(400).json({
                message: "Invalid full name",
            });
        }

        // Validate Company
        if (
            typeof company !== "string" ||
            company.trim().length > 120
        ) {
            return res.status(400).json({
                message: "Invalid company name",
            });
        }

        // Validate Email
        if (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                email.trim()
            )
        ) {
            return res.status(400).json({
                message: "Invalid email address",
            });
        }

        // Validate Password
        if (!isValidPassword(password)) {
            return res.status(400).json({
                message:
                    "Password must be at least 8 characters and at most 72 bytes",
            });
        }

        const normalizedEmail =
            email.trim().toLowerCase();

        // Check Existing User
        const existingUser = await User.findOne({
            email: normalizedEmail,
        });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists",
            });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(
            password,
            12
        );

        // Create User
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            company: company.trim(),
            password: hashedPassword,
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user: formatUser(user),
            token: generateToken(user),
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "User already exists",
            });
        }

        return res.status(500).json({
            message: "Registration failed",
        });
    }
};

// ==========================================
// 2. LOGIN USER
// ==========================================

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        // Find User
        const user = await User.findOne({
            email: email.trim().toLowerCase(),
        }).select("+password");

        // Verify Password
        if (
            !user ||
            Buffer.byteLength(password) > 72 ||
            !(await bcrypt.compare(
                password,
                user.password
            ))
        ) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: formatUser(user),
            token: generateToken(user),
        });

    } catch (error) {
        console.error("Login Error:", error.name);

        return res.status(500).json({
            message: "Login failed",
        });
    }
};

// ==========================================
// 3. GET LOGGED-IN USER
// ==========================================

export const getMe = (req, res) => {
    return res.status(200).json({
        success: true,
        user: formatUser(req.user),
    });
};

// ==========================================
// 4. UPDATE USER PROFILE
// ==========================================

export const updateProfile = async (req, res) => {
    try {
        const body = req.body || {};

        const allowedFields = [
            "name",
            "company",
            "avatar",
        ];

        const fields = Object.keys(body);

        // Reject unauthorized fields
        if (
            fields.length === 0 ||
            fields.some(
                (field) => !allowedFields.includes(field)
            )
        ) {
            return res.status(400).json({
                message: "Invalid profile fields",
            });
        }

        const updates = {};

        // Validate Name
        if (Object.hasOwn(body, "name")) {
            if (
                typeof body.name !== "string" ||
                !body.name.trim() ||
                body.name.trim().length > 120
            ) {
                return res.status(400).json({
                    message: "Invalid full name",
                });
            }

            updates.name = body.name.trim();
        }

        // Validate Company
        if (Object.hasOwn(body, "company")) {
            if (
                typeof body.company !== "string" ||
                body.company.trim().length > 120
            ) {
                return res.status(400).json({
                    message: "Invalid company name",
                });
            }

            updates.company = body.company.trim();
        }

        // Validate Avatar
        if (Object.hasOwn(body, "avatar")) {
            if (
                typeof body.avatar !== "string" ||
                body.avatar.trim().length > 2048
            ) {
                return res.status(400).json({
                    message: "Invalid avatar URL",
                });
            }

            updates.avatar = body.avatar.trim();
        }

        // Update Logged-in User
        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                $set: updates,
            },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: formatUser(user),
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid profile details. Check the avatar URL and other fields.",
            });
        }

        console.error(
            "Profile Update Error:",
            error.name
        );

        return res.status(500).json({
            message: "Could not update profile",
        });
    }
};

// ==========================================
// 5. CHANGE PASSWORD
// ==========================================

export const changePassword = async (req, res) => {
    try {
        const {
            currentPassword,
            newPassword,
        } = req.body || {};

        // Validate Current Password
        if (
            typeof currentPassword !== "string" ||
            !currentPassword ||
            Buffer.byteLength(currentPassword) > 72
        ) {
            return res.status(400).json({
                message: "Valid current password is required",
            });
        }

        // Validate New Password
        if (!isValidPassword(newPassword)) {
            return res.status(400).json({
                message:
                    "New password must be at least 8 characters and at most 72 bytes",
            });
        }

        // Fetch User with Password
        const user = await User.findById(
            req.user._id
        ).select("+password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // Verify Current Password
        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Current password is incorrect",
            });
        }

        // Prevent Same Password
        if (
            await bcrypt.compare(
                newPassword,
                user.password
            )
        ) {
            return res.status(400).json({
                message:
                    "New password must be different from current password",
            });
        }

        // Hash New Password
        const hashedPassword = await bcrypt.hash(
            newPassword,
            12
        );

        // Update Password and Invalidate Old Sessions
        const updatedUser = await User.findOneAndUpdate(
            {
                _id: user._id,
                password: user.password,
            },
            {
                $set: {
                    password: hashedPassword,
                    passwordChangedAt: new Date(),
                },

                $inc: {
                    tokenVersion: 1,
                },
            },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        if (!updatedUser) {
            return res.status(409).json({
                message:
                    "Password was already changed. Please login again",
            });
        }

        return res.status(200).json({
            success: true,
            message:
                "Password changed successfully. Please login again.",
        });

    } catch (error) {
        console.error(
            "Password Change Error:",
            error.name
        );

        return res.status(500).json({
            message: "Could not change password",
        });
    }
};