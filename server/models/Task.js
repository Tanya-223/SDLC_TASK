const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
  phase: String,
  updatedAt: { type: Date, default: Date.now }
});

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  currentPhase: { type: String, default: "Backlog" },
  history: [historySchema]
});

module.exports = mongoose.model("Task", taskSchema);
