import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            immutable: true,
        },

        title: {
            type: String,
            required: [true, "Task title is required"],
            trim: true,
            maxlength: [
                200,
                "Task title cannot exceed 200 characters",
            ],
        },

        description: {
            type: String,
            trim: true,
            default: "",
            maxlength: [
                5000,
                "Description cannot exceed 5000 characters",
            ],
        },

        dueDate: {
            type: Date,
            default: null,
        },

        status: {
            type: String,
            enum: ["Pending", "In Progress", "Completed"],
            default: "Pending",
            required: true,
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium",
            required: true,
        },

        relatedLead: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lead",
            default: null,
        },

        relatedContact: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Contact",
            default: null,
        },

        completedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

// Fetch user's tasks by status and due date
taskSchema.index({
    user: 1,
    status: 1,
    dueDate: 1,
});

// Find tasks linked to a lead
taskSchema.index({
    user: 1,
    relatedLead: 1,
});

// Find tasks linked to a contact
taskSchema.index({
    user: 1,
    relatedContact: 1,
});

const Task = mongoose.model("Task", taskSchema);

export default Task;