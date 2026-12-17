import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            immutable: true,
        },

        content: {
            type: String,
            required: [true, "Note content is required"],
            trim: true,
            maxlength: [
                5000,
                "Note cannot exceed 5000 characters",
            ],
        },

        lead: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lead",
            default: null,
        },

        contact: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Contact",
            default: null,
        },

        pinned: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Fetch user notes with pinned notes first
noteSchema.index({
    user: 1,
    pinned: -1,
    createdAt: -1,
});

// Find notes linked to a lead
noteSchema.index({
    user: 1,
    lead: 1,
});

// Find notes linked to a contact
noteSchema.index({
    user: 1,
    contact: 1,
});

const Note = mongoose.model("Note", noteSchema);

export default Note;