const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

router.post("/", async (req, res) => {
  const task = new Task(req.body);
  task.history.push({ phase: "Backlog" });
  await task.save();
  res.json(task);
});

router.get("/", async (req, res) => {
  const tasks = await Task.find().populate("assignedTo");
  res.json(tasks);
});

router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.history.push({ phase: task.currentPhase });
  task.currentPhase = req.body.currentPhase;
  await task.save();
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

module.exports = router;
