import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        // Full Name
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 120,
        },

        // Company Name
        company: {
            type: String,
            trim: true,
            default: "",
            maxlength: 120,
        },

        // Email Address
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        },

        // Hashed Password
        password: {
            type: String,
            required: true,
            select: false,
        },

        // Profile Picture URL
        avatar: {
            type: String,
            trim: true,
            default: "",
            maxlength: 2048,

            validate: {
                validator: function (value) {
                    if (!value) {
                        return true;
                    }

                    try {
                        const url = new URL(value);

                        return (
                            url.protocol === "https:" &&
                            !url.username &&
                            !url.password
                        );

                    } catch {
                        return false;
                    }
                },

                message: "Invalid avatar URL",
            },
        },

        // Account Role
        role: {
            type: String,
            enum: ["Member", "Admin"],
            default: "Member",
        },

        // Password Change Timestamp
        passwordChangedAt: {
            type: Date,
            default: null,
        },

        // JWT Session Version
        tokenVersion: {
            type: Number,
            default: 0,
            min: 0,
        },
    },

    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

export default User;