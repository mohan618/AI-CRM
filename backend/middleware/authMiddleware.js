import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";

// Protect private API routes
export const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check Authorization Header
    if (
        !authHeader ||
        !authHeader.startsWith("Bearer ")
    ) {
        return res.status(401).json({
            message: "Not authorized, token missing",
        });
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
        return res.status(401).json({
            message: "Token missing",
        });
    }

    try {
        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"],
            }
        );

        // Validate token payload
        if (
            typeof decoded.id !== "string" ||
            !mongoose.isObjectIdOrHexString(decoded.id) ||
            !Number.isSafeInteger(decoded.tokenVersion)
        ) {
            return res.status(401).json({
                message: "Invalid session. Please login again",
            });
        }

        // Fetch authenticated user
        const user = await User.findById(decoded.id)
            .select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User not found",
            });
        }

        // Verify session version
        if (decoded.tokenVersion !== user.tokenVersion) {
            return res.status(401).json({
                message: "Session expired. Please login again",
            });
        }

        // Attach user to request
        req.user = user;

        return next();

    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Token expired",
            });
        }

        if (
            error.name === "JsonWebTokenError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                message: "Invalid token",
            });
        }

        console.error(
            "Authentication Error:",
            error.name
        );

        return res.status(500).json({
            message: "Authentication failed",
        });
    }
};