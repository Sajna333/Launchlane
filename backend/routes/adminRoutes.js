const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const { authorize } = require("../middleware/roleCheck");

// All routes below require admin role
router.use(protect, authorize("admin"));

// @route   GET /api/admin/jobs/pending
// @desc    Get all jobs awaiting moderation
router.get("/jobs/pending", async (req, res) => {
  try {
    const jobs = await Job.find({ status: "pending" })
      .populate("postedBy", "name companyName email")
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching pending jobs" });
  }
});

// @route   PUT /api/admin/jobs/:id/moderate
// @desc    Approve or reject a job listing
// @body    { status: "approved" | "rejected" }
router.put("/jobs/:id/moderate", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be approved or rejected" });
    }

    const job = await Job.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!job) return res.status(404).json({ message: "Job not found" });

    res.json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error moderating job" });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users (for moderation)
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching users" });
  }
});

// @route   PUT /api/admin/users/:id/block
// @desc    Block or unblock a user
// @body    { isBlocked: true | false }
router.put("/users/:id/block", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: req.body.isBlocked },
      { new: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error updating user" });
  }
});

// @route   GET /api/admin/stats
// @desc    Basic dashboard stats
router.get("/stats", async (req, res) => {
  try {
    const [totalUsers, totalJobs, pendingJobs, totalStudents, totalEmployers] =
      await Promise.all([
        User.countDocuments(),
        Job.countDocuments(),
        Job.countDocuments({ status: "pending" }),
        User.countDocuments({ role: "student" }),
        User.countDocuments({ role: "employer" }),
      ]);

    res.json({ totalUsers, totalJobs, pendingJobs, totalStudents, totalEmployers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching stats" });
  }
});

module.exports = router;
