const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    company: {
      type: String,
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // 🔥 Reference to User
      required: true,
    },

    candidateName: {
      type: String,
      required: true, // Required for email notifications
    },

    candidateEmail: {
      type: String,
      required: true, // Required for email notifications
    },

    stage: {
      type: String,
      default: "Applied",
    },

    description: {
      type: String, // Optional job description
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("JobApplication", jobApplicationSchema);
