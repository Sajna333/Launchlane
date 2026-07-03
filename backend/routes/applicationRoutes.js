const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const Job = require("../models/Job");
const { protect } = require("../middleware/auth");
const { authorize } = require("../middleware/roleCheck");

// @route   POST /api/applications/:jobId
// @desc    Apply to a job
// @access  Private (student only)
router.post("/:jobId", protect, authorize("student"), async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.status !== "approved") {
      return res.status(400).json({ message: "This job is not open for applications" });
    }

    const application = await Application.create({
      job: job._id,
      applicant: req.user._id,
      coverLetter: req.body.coverLetter || "",
      resumeUrl: req.body.resumeUrl || req.user.resumeUrl,
    });

    job.applicantsCount += 1;
    await job.save();

    res.status(201).json(application);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "You already applied to this job" });
    }
    console.error(error);
    res.status(500).json({ message: "Server error submitting application" });
  }
});

// @route   GET /api/applications/my-applications
// @desc    Get all applications submitted by the logged-in student
// @access  Private (student only)
router.get("/my-applications", protect, authorize("student"), async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate("job", "title company location type status")
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching applications" });
  }
});

// @route   GET /api/applications/job/:jobId
// @desc    Get all applicants for a specific job
// @access  Private (employer who owns the job only)
router.get("/job/:jobId", protect, authorize("employer"), async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view these applicants" });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate("applicant", "name email skills resumeUrl")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching applicants" });
  }
});

// @route   PUT /api/applications/:id/status
// @desc    Update application status (shortlist/reject/hire)
// @access  Private (employer who owns the related job)
router.put("/:id/status", protect, authorize("employer"), async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["applied", "shortlisted", "rejected", "hired"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const application = await Application.findById(req.params.id).populate("job");
    if (!application) return res.status(404).json({ message: "Application not found" });

    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this application" });
    }

    application.status = status;
    await application.save();

    res.json(application);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error updating application" });
  }
});

module.exports = router;
