import mongoose from "mongoose";
import Contact from "../models/Contact.js";

// Allowed contact fields
const allowedFields = [
    "name",
    "title",
    "company",
    "email",
    "phone",
    "tags",
    "notes",
    "favorite",
];

// Validate and filter incoming data
const getContactData = (body) => {
    const data = {};

    for (const field of allowedFields) {
        if (!Object.hasOwn(body, field)) {
            continue;
        }

        const value = body[field];

        // Validate tags
        if (field === "tags") {
            if (
                !Array.isArray(value) ||
                !value.every((tag) => typeof tag === "string")
            ) {
                throw new TypeError("Invalid tags");
            }

            data.tags = [
                ...new Set(
                    value
                        .map((tag) => tag.trim())
                        .filter(Boolean)
                ),
            ];

            continue;
        }

        // Validate favorite
        if (field === "favorite") {
            if (typeof value !== "boolean") {
                throw new TypeError("Invalid favorite value");
            }

            data.favorite = value;
            continue;
        }

        // Validate text fields
        if (typeof value !== "string") {
            throw new TypeError(`Invalid ${field}`);
        }

        data[field] = value.trim();
    }

    return data;
};

// Common Error Handler
const handleError = (res, error) => {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError" ||
        error instanceof TypeError
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid contact details",
        });
    }

    return res.status(500).json({
        success: false,
        message: "Something went wrong",
    });
};

// 1. Create Contact
export const createContact = async (req, res) => {
    try {
        const data = getContactData(req.body || {});

        if (!data.name) {
            return res.status(400).json({
                success: false,
                message: "Contact name is required",
            });
        }

        const contact = await Contact.create({
            ...data,
            user: req.user._id,
        });

        return res.status(201).json({
            success: true,
            message: "Contact created successfully",
            contact,
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 2. Get All Contacts
export const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find({
            user: req.user._id,
        }).sort({
            createdAt: -1,
        });

        return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts,
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 3. Get Single Contact
export const getContactById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID",
            });
        }

        const contact = await Contact.findOne({
            _id: id,
            user: req.user._id,
        });

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found",
            });
        }

        return res.status(200).json({
            success: true,
            contact,
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 4. Update Contact
export const updateContact = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID",
            });
        }

        const data = getContactData(req.body || {});

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields to update",
            });
        }

        const contact = await Contact.findOneAndUpdate(
            {
                _id: id,
                user: req.user._id,
            },
            {
                $set: data,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact updated successfully",
            contact,
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 5. Delete Contact
export const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID",
            });
        }

        const contact = await Contact.findOneAndDelete({
            _id: id,
            user: req.user._id,
        });

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact deleted successfully",
        });

    } catch (error) {
        return handleError(res, error);
    }
};