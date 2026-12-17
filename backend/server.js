import "dotenv/config";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";

import { rateLimit } from "express-rate-limit";

// ==========================================
// IMPORT ROUTES
// ==========================================

import authRoutes from "./routes/authRoutes.js";

import leadRoutes from "./routes/leadRoutes.js";

import contactRoutes from "./routes/contactRoutes.js";

import noteRoutes from "./routes/noteRoutes.js";

import taskRoutes from "./routes/taskRoutes.js";

import analyticsRoutes from "./routes/analyticsRoutes.js";

import aiRoutes from "./routes/aiRoutes.js";

import searchRoutes from "./routes/searchRoutes.js";

// ==========================================
// APPLICATION CONFIGURATION
// ==========================================

const app = express();

const PORT = Number(process.env.PORT || 5000);

const isProduction =
    process.env.NODE_ENV === "production";

// ==========================================
// ENVIRONMENT VALIDATION
// ==========================================

const requiredVariables = [
    "JWT_SECRET",
    "CLIENT_URL",
    "MONGO_URI",
];

const missingVariables = requiredVariables.filter(
    (key) => !process.env[key]?.trim()
);

if (missingVariables.length > 0) {
    console.error(
        "Missing environment variables:",
        missingVariables.join(", ")
    );

    process.exit(1);
}

if (
    !Number.isInteger(PORT) ||
    PORT < 1 ||
    PORT > 65535
) {
    console.error("Invalid server port");

    process.exit(1);
}

// ==========================================
// SECURITY HEADERS
// ==========================================

app.disable("x-powered-by");

app.use(helmet());

// ==========================================
// CORS CONFIGURATION
// ==========================================

app.use(
    cors({
        origin: process.env.CLIENT_URL,

        credentials: true,

        methods: [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS",
        ],

        allowedHeaders: [
            "Content-Type",
            "Authorization",
        ],
    })
);

// ==========================================
// GENERAL API RATE LIMIT
// ==========================================

const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 1000,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        success: false,
        message:
            "Too many requests. Please try again later.",
    },
});

// ==========================================
// LOGIN RATE LIMIT
// ==========================================

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 10,

    skipSuccessfulRequests: true,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        success: false,
        message:
            "Too many login attempts. Please try again after 15 minutes.",
    },
});

// ==========================================
// REGISTRATION RATE LIMIT
// ==========================================

const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,

    limit: 10,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        success: false,
        message:
            "Too many registration requests. Please try again later.",
    },
});

// ==========================================
// PASSWORD CHANGE RATE LIMIT
// ==========================================

const passwordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 10,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        success: false,
        message:
            "Too many password change requests. Please try again later.",
    },
});

// ==========================================
// AI API RATE LIMIT
// ==========================================

const aiLimiter = rateLimit({
    windowMs: 60 * 1000,

    limit: 15,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
        success: false,
        message:
            "AI request limit reached. Please wait a minute.",
    },
});

// ==========================================
// APPLY RATE LIMITERS
// ==========================================

app.use("/api", generalLimiter);

app.use("/api/auth/login", loginLimiter);

app.use("/api/auth/register", registerLimiter);

app.use(
    "/api/auth/change-password",
    passwordLimiter
);

app.use("/api/ai", aiLimiter);

// ==========================================
// REQUEST BODY LIMIT
// ==========================================

app.use(
    express.json({
        limit: "100kb",
    })
);

// ==========================================
// SERVER STATUS
// ==========================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI-CRM Backend is Running",
    });
});

// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/api/health", (req, res) => {
    const databaseConnected =
        mongoose.connection.readyState === 1;

    return res
        .status(databaseConnected ? 200 : 503)
        .json({
            success: databaseConnected,

            server: "Running",

            database: databaseConnected
                ? "Connected"
                : "Disconnected",
        });
});

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================

app.use("/api/auth", authRoutes);

// ==========================================
// LEAD AND PIPELINE ROUTES
// ==========================================

app.use("/api/leads", leadRoutes);

// ==========================================
// CONTACT ROUTES
// ==========================================

app.use("/api/contacts", contactRoutes);

// ==========================================
// NOTE ROUTES
// ==========================================

app.use("/api/notes", noteRoutes);

// ==========================================
// TASK ROUTES
// ==========================================

app.use("/api/tasks", taskRoutes);

// ==========================================
// DASHBOARD ANALYTICS ROUTES
// ==========================================

app.use("/api/analytics", analyticsRoutes);

// ==========================================
// AI ROUTES
// ==========================================

app.use("/api/ai", aiRoutes);

// ==========================================
// GLOBAL SEARCH ROUTES
// ==========================================

app.use("/api/search", searchRoutes);

// ==========================================
// UNKNOWN ROUTE HANDLER
// ==========================================

app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "API endpoint not found",
    });
});

// ==========================================
// GLOBAL ERROR HANDLER
// ==========================================

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    // Invalid JSON request

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request",
        });
    }

    // Oversized request

    if (error.type === "entity.too.large") {
        return res.status(413).json({
            success: false,
            message: "Request body is too large",
        });
    }

    // Log safe error information

    console.error(
        "Server error:",
        error.name,
        error.code
    );

    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });
});

// ==========================================
// DATABASE CONNECTION AND SERVER START
// ==========================================

const startServer = async () => {
    try {
        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log(
            "MongoDB Connected Successfully ✅"
        );

        const server = app.listen(PORT, () => {
            console.log(
                "AI-CRM Security Middleware Enabled ✅"
            );

            console.log(
                `Server running on http://localhost:${PORT}`
            );
        });

        server.on("error", (error) => {
            console.error(
                "Server failed:",
                error.code
            );

            process.exit(1);
        });

    } catch (error) {
        console.error(
            "Server startup failed ❌"
        );

        console.error(
            "Error type:",
            error.name
        );

        if (!isProduction) {
            console.error(
                "Check MongoDB connection, network and environment configuration."
            );
        }

        process.exit(1);
    }
};

startServer();