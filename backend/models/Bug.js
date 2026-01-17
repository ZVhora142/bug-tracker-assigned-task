const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema({
  
  title: { type: String, required: true },

  type: { type: String, required: true },
  // UI, Functional, API, Database, Security, Logic, etc.

  description: { type: String, required: true },
  // Full description of bug

  steps: { type: String, required: true },
  // Steps to reproduce bug

  resolution: { type: String, default: "" },
  // How developer fixed the bug

  timeSpent: { type: Number, required: true },
  // Time spent fixing bug (in minutes/hours)

  severity: { type: String, default: "Medium" },
  // Low, Medium, High, Critical

  status: { type: String, default: "Open" },
  // Open, In Progress, Resolved, Closed

  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  // User ID of who created bug

  createdAt: { type: Date, default: Date.now },
  // When bug was logged

  resolvedAt: { type: Date },
  // When bug was resolved (optional)

}, { timestamps: true });  // Auto adds updatedAt field

module.exports = mongoose.model("Bug", bugSchema);
