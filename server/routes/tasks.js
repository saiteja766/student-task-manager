const express = require("express");
const Task = require("../models/task");
const router = express.Router();

// view all tasks
router.get("/", async (req, res) => {
    try {
        res.json(await Task.find().sort({ createdAt: -1 }));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// add a task
router.post("/", async (req, res) => {
    try {
        res.status(201).json(await Task.create(req.body));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// edit a task
router.put("/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            returnDocument: "after",   // send back the new version
            runValidators: true,       // check the data again
        });
        if (!task) return res.status(404).json({ error: "Task not found" });
        res.json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// delete a task
router.delete("/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) return res.status(404).json({ error: "Task not found" });
        res.json({ message: "Task deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;