import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
    {
        // Lead Owner
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            immutable: true,
        },

        // Contact Name
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },

        // Company Name
        company: {
            type: String,
            trim: true,
            default: "",
            maxlength: 150,
        },

        // Email Address
        email: {
            type: String,
            trim: true,
            lowercase: true,
            default: "",
            match: /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        },

        // Phone Number
        phone: {
            type: String,
            trim: true,
            default: "",
            maxlength: 30,
        },

        // Lead Stage
        status: {
            type: String,
            enum: [
                "New",
                "Qualified",
                "Proposal",
                "Won",
                "Lost",
            ],
            default: "New",
            required: true,
        },

        // Lead Priority
        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium",
            required: true,
        },

        // Lead Source
        source: {
            type: String,
            enum: [
                "Website",
                "Referral",
                "Cold Outreach",
                "Social",
                "Event",
                "Other",
            ],
            default: "Website",
            required: true,
        },

        // Deal Value in INR
        value: {
            type: Number,
            default: 0,
            min: 0,
            required: true,
        },

        // Lead Notes
        notes: {
            type: String,
            trim: true,
            default: "",
            maxlength: 5000,
        },

        // Kanban Pipeline Ordering
        order: {
            type: Number,
            default: 0,
            min: 0,
        },

        // Actual deal winning date
        wonAt: {
            type: Date,
            default: null,
        },

        // Actual deal lost date
        lostAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// Database indexes
leadSchema.index({ user: 1, updatedAt: -1 });

leadSchema.index({
    user: 1,
    status: 1,
    order: 1,
});

leadSchema.index({
    user: 1,
    wonAt: -1,
});

leadSchema.index({
    user: 1,
    lostAt: -1,
});

leadSchema.index({
    user: 1,
    createdAt: -1,
});

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;