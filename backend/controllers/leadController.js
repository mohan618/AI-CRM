import Lead from "../models/Lead.js";
import mongoose from "mongoose";

// Allowed fields for creating and updating leads
const allowedFields = [
    "name",
    "company",
    "email",
    "phone",
    "status",
    "priority",
    "source",
    "value",
    "notes",
];

// Filter incoming data
const getLeadData = (body) => {
    const data = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(body, field)) {
            data[field] = body[field];
        }
    }

    return data;
};

// Automatic deal date tracking
export const getDealDates = (
    previousStatus,
    newStatus,
    now = new Date()
) => {
    // Preserve original dates if stage is unchanged
    if (
        newStatus === undefined ||
        previousStatus === newStatus
    ) {
        return {};
    }

    // Deal won
    if (newStatus === "Won") {
        return {
            wonAt: now,
            lostAt: null,
        };
    }

    // Deal lost
    if (newStatus === "Lost") {
        return {
            wonAt: null,
            lostAt: now,
        };
    }

    // Deal reopened or moved to active stage
    return {
        wonAt: null,
        lostAt: null,
    };
};

// Common error handler
const handleError = (res, error) => {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid lead details",
        });
    }

    console.error(
        "Lead operation failed:",
        error.name,
        error.code
    );

    return res.status(500).json({
        success: false,
        message: "Something went wrong",
    });
};

// 1. Create Lead
export const createLead = async (req, res) => {
    try {
        const data = getLeadData(req.body || {});

        if (
            typeof data.name !== "string" ||
            !data.name.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Lead name is required",
            });
        }

        // Set closing dates for directly closed leads
        const dealDates = getDealDates(
            null,
            data.status ?? "New"
        );

        const lead = await Lead.create({
            ...data,
            ...dealDates,
            user: req.user._id,
        });

        return res.status(201).json({
            success: true,
            message: "Lead created successfully",
            lead,
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 2. Get All Leads
export const getLeads = async (req, res) => {
    try {
        const leads = await Lead.find({
            user: req.user._id,
        }).sort({
            updatedAt: -1,
            _id: -1,
        });

        return res.status(200).json({
            success: true,
            count: leads.length,
            leads,
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 3. Get Single Lead
export const getLeadById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID",
            });
        }

        const lead = await Lead.findOne({
            _id: id,
            user: req.user._id,
        });

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found",
            });
        }

        return res.status(200).json({
            success: true,
            lead,
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 4. Update Lead
export const updateLead = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID",
            });
        }

        const data = getLeadData(req.body || {});

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields to update",
            });
        }

        if (
            Object.hasOwn(data, "name") &&
            (
                typeof data.name !== "string" ||
                !data.name.trim()
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Lead name is required",
            });
        }

        const validStages =
            Lead.schema.path("status").enumValues;

        if (
            Object.hasOwn(data, "status") &&
            !validStages.includes(data.status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead status",
            });
        }

        // Read and update within one transaction
        const lead = await mongoose.connection.transaction(
            async (session) => {

                const existingLead = await Lead.findOne({
                    _id: id,
                    user: req.user._id,
                })
                    .select("status")
                    .session(session)
                    .lean();

                if (!existingLead) {
                    return null;
                }

                const dealDates = getDealDates(
                    existingLead.status,
                    data.status
                );

                return await Lead.findOneAndUpdate(
                    {
                        _id: id,
                        user: req.user._id,
                    },
                    {
                        $set: {
                            ...data,
                            ...dealDates,
                        },
                    },
                    {
                        returnDocument: "after",
                        runValidators: true,
                        session,
                    }
                );
            }
        );

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Lead updated successfully",
            lead,
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 5. Delete Single Lead
export const deleteLead = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID",
            });
        }

        const lead = await Lead.findOneAndDelete({
            _id: id,
            user: req.user._id,
        });

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Lead deleted successfully",
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// 6. Bulk Delete Leads
export const bulkDeleteLeads = async (req, res) => {
    try {
        const { ids } = req.body || {};

        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Select leads to delete",
            });
        }

        const validIds = ids.every((id) =>
            mongoose.isObjectIdOrHexString(id)
        );

        if (!validIds) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead IDs",
            });
        }

        const result = await Lead.deleteMany({
            _id: { $in: ids },
            user: req.user._id,
        });

        return res.status(200).json({
            success: true,
            message: "Selected leads deleted successfully",
            deletedCount: result.deletedCount,
        });

    } catch (error) {
        return handleError(res, error);
    }
};