const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        subject: { type: String, default: "General", trim: true },
        dueDate: { type: Date },
        status: {
            type: String,
            enum: ["pending", "in-progress", "done"],
            default: "pending",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);