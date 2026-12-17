import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
    {
        // Contact Owner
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

        // Job Title
        title: {
            type: String,
            trim: true,
            default: "",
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

        // Contact Tags
        tags: {
            type: [
                {
                    type: String,
                    trim: true,
                    maxlength: 50,
                },
            ],
            default: [],
        },

        // Additional Notes
        notes: {
            type: String,
            trim: true,
            default: "",
            maxlength: 5000,
        },

        // Favorite Contact
        favorite: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Database Indexes
contactSchema.index({
    user: 1,
    createdAt: -1,
});

contactSchema.index({
    user: 1,
    favorite: -1,
    createdAt: -1,
});

const Contact = mongoose.model(
    "Contact",
    contactSchema
);

export default Contact;