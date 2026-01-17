const Bug = require("../models/Bug");

exports.addBug = async (req, res) => {
  try {
    const bug = new Bug({
      title: req.body.title,
      type: req.body.type,
      description: req.body.description,
      steps: req.body.steps,
      resolution: req.body.resolution,
      timeSpent: req.body.timeSpent,
      severity: req.body.severity,
      status: req.body.status || "Open",
      createdBy: req.user.id,
      createdAt: new Date()
    });

    await bug.save();
    res.json({ message: "Bug created", bug });
  } catch (error) {
    res.status(500).json({ message: "Failed to create bug", error });
  }
};


exports.getBugs = async (req, res) => {
    try {
        const bugs = await Bug.find({ createdBy: req.user.id });
        res.json(bugs);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch bugs", error: err });
    }
};
exports.getBug = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) return res.status(404).json({ message: "Bug not found" });

    res.json(bug);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bug", error });
  }
};


exports.updateBug = async (req, res) => {
  try {
    const update = { ...req.body };

    // Automatically set resolvedAt if status changed
    if (req.body.status === "Resolved" || req.body.status === "Closed") {
      update.resolvedAt = new Date();
    }

    const bug = await Bug.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(bug);
  } catch (error) {
    res.status(500).json({ message: "Failed to update bug", error });
  }
};


exports.deleteBug = async (req, res) => {
    try {
        await Bug.findByIdAndDelete(req.params.id);
        res.json({ message: "Bug deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Failed to delete bug", error: err });
    }
};
exports.checkDuplicate = async (req, res) => {
  try {
    const title = req.query.title;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const bug = await Bug.findOne({
      createdBy: req.user.id,
      title: { $regex: new RegExp(title, "i") }
    });

    res.json({ exists: !!bug, bug });

  } catch (error) {
    res.status(500).json({ 
      message: "Duplicate check failed",
      error: error.message 
    });
  }
};
exports.getPublicBugs = async (req, res) => {
  try {
    const bugs = await Bug.find(
      {},
      "type severity status createdAt"
    );
    res.json(bugs);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch public bugs",
      error: error.message
    });
  }
};

