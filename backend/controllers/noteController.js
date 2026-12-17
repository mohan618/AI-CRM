import Note from "../models/Note.js";
import Lead from "../models/Lead.js";
import Contact from "../models/Contact.js";
import mongoose from "mongoose";

// Validate note data and linked records
const getNoteData = async (body, userId) => {
    const data = {};

    if (Object.hasOwn(body, "content")) {
        if (
            typeof body.content !== "string" ||
            !body.content.trim()
        ) {
            throw new Error("Note content is required");
        }

        data.content = body.content.trim();
    }

    if (Object.hasOwn(body, "pinned")) {
        if (typeof body.pinned !== "boolean") {
            throw new Error("Invalid pinned value");
        }

        data.pinned = body.pinned;
    }

    if (Object.hasOwn(body, "lead")) {
        if (body.lead === null || body.lead === "") {
            data.lead = null;
        } else {
            if (!mongoose.isObjectIdOrHexString(body.lead)) {
                throw new Error("Invalid lead ID");
            }

            const lead = await Lead.exists({
                _id: body.lead,
                user: userId,
            });

            if (!lead) {
                throw new Error("Lead not found");
            }

            data.lead = body.lead;
        }
    }

    if (Object.hasOwn(body, "contact")) {
        if (body.contact === null || body.contact === "") {
            data.contact = null;
        } else {
            if (!mongoose.isObjectIdOrHexString(body.contact)) {
                throw new Error("Invalid contact ID");
            }

            const contact = await Contact.exists({
                _id: body.contact,
                user: userId,
            });

            if (!contact) {
                throw new Error("Contact not found");
            }

            data.contact = body.contact;
        }
    }

    return data;
};

// Handle errors
const handleError = (res, error) => {
    const validationMessages = [
        "Note content is required",
        "Invalid pinned value",
        "Invalid lead ID",
        "Invalid contact ID",
        "Lead not found",
        "Contact not found",
    ];

    if (validationMessages.includes(error.message)) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }

    if (error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: Object.values(error.errors)[0].message,
        });
    }

    console.error("Note operation failed:", error.name);

    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });
};

// Create note
export const createNote = async (req, res) => {
    try {
        const data = await getNoteData(
            req.body ?? {},
            req.user._id
        );

        const note = await Note.create({
            ...data,
            user: req.user._id,
        });

        await note.populate([
            {
                path: "lead",
                select: "name company",
                match: { user: req.user._id },
            },
            {
                path: "contact",
                select: "name company",
                match: { user: req.user._id },
            },
        ]);

        return res.status(201).json({
            success: true,
            message: "Note created successfully",
            note,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Get all notes
export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user._id,
        })
            .populate({
                path: "lead",
                select: "name company",
                match: { user: req.user._id },
            })
            .populate({
                path: "contact",
                select: "name company",
                match: { user: req.user._id },
            })
            .sort({
                pinned: -1,
                createdAt: -1,
                _id: -1,
            });

        return res.status(200).json({
            success: true,
            count: notes.length,
            notes,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Get single note
export const getNoteById = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user._id,
        })
            .populate({
                path: "lead",
                select: "name company",
                match: { user: req.user._id },
            })
            .populate({
                path: "contact",
                select: "name company",
                match: { user: req.user._id },
            });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        return res.status(200).json({
            success: true,
            note,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Update note and pin/unpin
export const updateNote = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const data = await getNoteData(
            req.body ?? {},
            req.user._id
        );

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields to update",
            });
        }

        const note = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id,
            },
            {
                $set: data,
            },
            {
                new: true,
                runValidators: true,
            }
        )
            .populate({
                path: "lead",
                select: "name company",
                match: { user: req.user._id },
            })
            .populate({
                path: "contact",
                select: "name company",
                match: { user: req.user._id },
            });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
            note,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Delete note
export const deleteNote = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully",
        });
    } catch (error) {
        return handleError(res, error);
    }
};