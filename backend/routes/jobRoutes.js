const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const Job = require("../models/Job");
const { protect } = require("../middleware/auth");
const { authorize } = require("../middleware/roleCheck");

// @route   GET /api/jobs
// @desc    Get all APPROVED jobs with search, filters, pagination
// @access  Public
// Query params: search, type, workMode, location, page, limit
router.get("/", async (req, res) => {
  try {
    const {
      search,
      type,
      workMode,
      location,
      page = 1,
      limit = 10,
    } = req.query;

    const query = { status: "approved" };

    if (search) {
      query.$text = { $search: search };
    }
    if (type) query.type = type;
    if (workMode) query.workMode = workMode;
    if (location) query.location = { $regex: location, $options: "i" };

    const skip = (Number(page) - 1) * Number(limit);

    const [jobs, total] = await Promise.all([
      Job.find(query)
        .populate("postedBy", "name companyName")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Job.countDocuments(query),
    ]);

    res.json({
      jobs,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching jobs" });
  }
});

// @route   GET /api/jobs/:id
// @desc    Get single job by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      "postedBy",
      "name companyName companyWebsite"
    );
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching job" });
  }
});

// @route   POST /api/jobs
// @desc    Create a job listing (goes into "pending" until admin approves)
// @access  Private (employer only)
router.post(
  "/",
  protect,
  authorize("employer"),
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("location").trim().notEmpty().withMessage("Location is required"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const job = await Job.create({
        ...req.body,
        company: req.body.company || req.user.companyName,
        postedBy: req.user._id,
        status: "pending", // requires admin approval before going live
      });

      res.status(201).json(job);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error creating job" });
    }
  }
);

// @route   GET /api/jobs/employer/my-jobs
// @desc    Get all jobs posted by the logged-in employer (any status)
// @access  Private (employer only)
router.get("/employer/my-jobs", protect, authorize("employer"), async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching your jobs" });
  }
});

// @route   PUT /api/jobs/:id
// @desc    Update a job listing
// @access  Private (employer who owns it only)
router.put("/:id", protect, authorize("employer"), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this job" });
    }

    // Any edit sends it back to pending for re-approval
    Object.assign(job, req.body, { status: "pending" });
    await job.save();

    res.json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error updating job" });
  }
});

// @route   DELETE /api/jobs/:id
// @desc    Delete a job listing
// @access  Private (employer who owns it, or admin)
router.delete("/:id", protect, authorize("employer", "admin"), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    const isOwner = job.postedBy.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this job" });
    }

    await job.deleteOne();
    res.json({ message: "Job deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error deleting job" });
  }
});

module.exports = router;
