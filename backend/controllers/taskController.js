import mongoose from "mongoose";
import Task from "../models/Task.js";
import Lead from "../models/Lead.js";
import Contact from "../models/Contact.js";

// Create validation error
const validationError = (message) => {
    const error = new Error(message);
    error.statusCode = 400;
    return error;
};

// Validate and filter incoming task data
const getTaskData = async (body, userId) => {
    const data = {};

    // Validate title
    if (Object.hasOwn(body, "title")) {
        if (
            typeof body.title !== "string" ||
            !body.title.trim()
        ) {
            throw validationError("Task title is required");
        }

        data.title = body.title.trim();
    }

    // Validate description
    if (Object.hasOwn(body, "description")) {
        if (typeof body.description !== "string") {
            throw validationError("Invalid description");
        }

        data.description = body.description.trim();
    }

    // Validate due date
    if (Object.hasOwn(body, "dueDate")) {
        if (body.dueDate === null || body.dueDate === "") {
            data.dueDate = null;
        } else {
            if (
                typeof body.dueDate !== "string" ||
                !/^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)
            ) {
                throw validationError("Invalid due date");
            }

            const date = new Date(
                `${body.dueDate}T00:00:00.000Z`
            );

            if (
                Number.isNaN(date.getTime()) ||
                date.toISOString().slice(0, 10) !== body.dueDate
            ) {
                throw validationError("Invalid due date");
            }

            data.dueDate = date;
        }
    }

    // Validate status
    if (Object.hasOwn(body, "status")) {
        const validStatuses = [
            "Pending",
            "In Progress",
            "Completed",
        ];

        if (!validStatuses.includes(body.status)) {
            throw validationError("Invalid task status");
        }

        data.status = body.status;
    }

    // Validate priority
    if (Object.hasOwn(body, "priority")) {
        const validPriorities = ["Low", "Medium", "High"];

        if (!validPriorities.includes(body.priority)) {
            throw validationError("Invalid task priority");
        }

        data.priority = body.priority;
    }

    // Validate related lead ownership
    if (Object.hasOwn(body, "relatedLead")) {
        if (
            body.relatedLead === null ||
            body.relatedLead === ""
        ) {
            data.relatedLead = null;
        } else {
            if (
                !mongoose.isObjectIdOrHexString(
                    body.relatedLead
                )
            ) {
                throw validationError("Invalid lead ID");
            }

            const lead = await Lead.exists({
                _id: body.relatedLead,
                user: userId,
            });

            if (!lead) {
                throw validationError("Lead not found");
            }

            data.relatedLead = body.relatedLead;
        }
    }

    // Validate related contact ownership
    if (Object.hasOwn(body, "relatedContact")) {
        if (
            body.relatedContact === null ||
            body.relatedContact === ""
        ) {
            data.relatedContact = null;
        } else {
            if (
                !mongoose.isObjectIdOrHexString(
                    body.relatedContact
                )
            ) {
                throw validationError("Invalid contact ID");
            }

            const contact = await Contact.exists({
                _id: body.relatedContact,
                user: userId,
            });

            if (!contact) {
                throw validationError("Contact not found");
            }

            data.relatedContact = body.relatedContact;
        }
    }

    return data;
};

// Populate linked lead and contact
const getPopulateOptions = (userId) => [
    {
        path: "relatedLead",
        select: "name company",
        match: { user: userId },
    },
    {
        path: "relatedContact",
        select: "name company",
        match: { user: userId },
    },
];

// Handle errors
const handleError = (res, error) => {
    if (error.statusCode === 400) {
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

    console.error("Task operation failed:", error.name);

    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });
};

// Create task
export const createTask = async (req, res) => {
    try {
        const data = await getTaskData(
            req.body ?? {},
            req.user._id
        );

        const task = await Task.create({
            ...data,
            user: req.user._id,
            completedAt:
                data.status === "Completed"
                    ? new Date()
                    : null,
        });

        await task.populate(
            getPopulateOptions(req.user._id)
        );

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Get all tasks
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user._id,
        })
            .populate(getPopulateOptions(req.user._id))
            .sort({
                createdAt: -1,
                _id: -1,
            });

        return res.status(200).json({
            success: true,
            count: tasks.length,
            tasks,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Get single task
export const getTaskById = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID",
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id,
        }).populate(getPopulateOptions(req.user._id));

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        return res.status(200).json({
            success: true,
            task,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Update task
export const updateTask = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID",
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        const data = await getTaskData(
            req.body ?? {},
            req.user._id
        );

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields to update",
            });
        }

        // Automatically manage completion time
        if (data.status === "Completed") {
            if (task.status !== "Completed") {
                task.completedAt = new Date();
            }
        } else if (data.status !== undefined) {
            task.completedAt = null;
        }

        Object.assign(task, data);

        await task.save();

        await task.populate(
            getPopulateOptions(req.user._id)
        );

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task,
        });
    } catch (error) {
        return handleError(res, error);
    }
};

// Delete task
export const deleteTask = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID",
            });
        }

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully",
        });
    } catch (error) {
        return handleError(res, error);
    }
};