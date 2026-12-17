import mongoose from "mongoose";
import Lead from "../models/Lead.js";
import { getDealDates } from "./leadController.js";

// Update Pipeline Stage and Card Ordering
export const reorderLeads = async (req, res) => {
    const updates = req.body?.updates;

    // Validate request
    if (!Array.isArray(updates) || updates.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Lead updates are required",
        });
    }

    // Get valid stages from Lead Model
    const validStages =
        Lead.schema.path("status").enumValues;

    const leadIds = new Set();
    const positions = new Set();

    // Validate each lead
    for (const item of updates) {
        const { id, status, order } = item ?? {};

        // Validate Lead ID
        if (
            typeof id !== "string" ||
            !mongoose.isObjectIdOrHexString(id)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID",
            });
        }

        // Validate stage
        if (!validStages.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid pipeline stage",
            });
        }

        // Validate position
        if (!Number.isSafeInteger(order) || order < 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead position",
            });
        }

        // Prevent duplicate lead IDs
        const normalizedId = id.toLowerCase();

        if (leadIds.has(normalizedId)) {
            return res.status(400).json({
                success: false,
                message: "Duplicate lead ID",
            });
        }

        leadIds.add(normalizedId);

        // Prevent duplicate positions
        const positionKey = `${status}:${order}`;

        if (positions.has(positionKey)) {
            return res.status(400).json({
                success: false,
                message: "Duplicate card position",
            });
        }

        positions.add(positionKey);
    }

    const missingLead = new Error("Lead unavailable");

    try {
        // MongoDB Transaction
        await mongoose.connection.transaction(
            async (session) => {

                // Fetch existing lead stages
                const existingLeads = await Lead.find({
                    _id: {
                        $in: [...leadIds],
                    },
                    user: req.user._id,
                })
                    .select("_id status order")
                    .session(session)
                    .lean();

                // Verify ownership and existence
                if (existingLeads.length !== updates.length) {
                    throw missingLead;
                }

                // Create lookup map
                const leadMap = new Map(
                    existingLeads.map((lead) => [
                        lead._id.toString(),
                        lead,
                    ])
                );

                const operations = [];
                const now = new Date();

                // Prepare database operations
                for (const item of updates) {
                    const { id, status, order } = item;

                    const existingLead = leadMap.get(
                        id.toLowerCase()
                    );

                    if (!existingLead) {
                        throw missingLead;
                    }

                    // Skip unchanged cards
                    if (
                        existingLead.status === status &&
                        existingLead.order === order
                    ) {
                        continue;
                    }

                    // Automatic winning and losing date
                    const dealDates = getDealDates(
                        existingLead.status,
                        status,
                        now
                    );

                    operations.push({
                        updateOne: {
                            filter: {
                                _id: id,
                                user: req.user._id,
                            },

                            update: {
                                $set: {
                                    status,
                                    order,
                                    ...dealDates,
                                },
                            },
                        },
                    });
                }

                // Avoid unnecessary database writes
                if (operations.length === 0) {
                    return;
                }

                const result = await Lead.bulkWrite(
                    operations,
                    {
                        session,
                        ordered: true,
                    }
                );

                // Roll back if any operation fails to match
                if (
                    result.matchedCount !==
                    operations.length
                ) {
                    throw missingLead;
                }
            }
        );

        return res.status(200).json({
            success: true,
            message: "Pipeline updated successfully",
            matchedCount: updates.length,
        });

    } catch (error) {
        if (error === missingLead) {
            return res.status(404).json({
                success: false,
                message: "Lead unavailable. Refresh the pipeline.",
            });
        }

        console.error(
            "Pipeline update failed:",
            error.name,
            error.code
        );

        return res.status(500).json({
            success: false,
            message: "Failed to update pipeline",
        });
    }
};