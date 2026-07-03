const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Job description is required"],
    },
    company: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["Internship", "Full-Time", "Part-Time", "Contract"],
      default: "Internship",
    },
    workMode: {
      type: String,
      enum: ["Remote", "On-site", "Hybrid"],
      default: "On-site",
    },
    skillsRequired: [{ type: String }],
    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    applicationDeadline: { type: Date },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Moderation status - admin can approve/reject listings
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "closed"],
      default: "pending",
    },
    applicantsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Text index for search functionality across title, company, description
jobSchema.index({ title: "text", company: "text", description: "text" });

module.exports = mongoose.model("Job", jobSchema);
