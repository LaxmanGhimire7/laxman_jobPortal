const Application = require("../models/Application");
const Job = require("../models/Job");
const { transporter, getEmailContent } = require("../config/email.js");

// @desc    Apply to a job (Jobseeker only)
exports.applyToJob = async (req, res) => {
  try {
    if (req.user.role !== "jobseeker") {
      return res.status(403).json({ message: "Only job seekers can apply" });
    }

    const existing = await Application.findOne({
      job: req.params.jobId,
      applicant: req.user._id,
    });

    if (existing) {
      return res.status(400).json({ message: "Already applied to this job" });
    }

    const application = await Application.create({
      job: req.params.jobId,
      applicant: req.user._id,
      resume: req.user.resume,
      status: "In Review", // default status
    });

    // Populate job for email
    const job = await Job.findById(req.params.jobId);
    const { subject, html } = getEmailContent("In Review", {
      ...application.toObject(),
      job: { ...job.toObject(), companyName: job.companyName || "Our Company" },
      applicant: req.user,
    });

    // Send "In Review" email
    await transporter.sendMail({
      from: `"${job.companyName || "Our Company"} HR Team" <${process.env.SMTP_USER}>`,
      to: req.user.email,
      subject,
      html,
    });

    res.status(201).json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get logged-in user's applications
exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ applicant: req.user._id })
      .populate("job", "title company companyName location type")
      .sort({ createdAt: -1 });

    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get all applicants for a job (Employer only)
exports.getApplicantsForJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job || job.company.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to view applicants" });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate("job", "title location category type")
      .populate("applicant", "name email avatar resume");

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get application by ID (Jobseeker or Employer)
exports.getApplicationById = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id)
      .populate("job", "title company companyName")
      .populate("applicant", "name email avatar resume");

    if (!app) return res.status(404).json({ message: "Application not found." });

    const isOwner =
      app.applicant._id.toString() === req.user._id.toString() ||
      app.job.company.toString() === req.user._id.toString();

    if (!isOwner) {
      return res.status(403).json({ message: "Not authorized to view this application" });
    }

    res.json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// @desc    Update application status and send professional email (Employer only)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Populate job and applicant info
    const app = await Application.findById(req.params.id)
      .populate("job", "title company companyName")
      .populate("applicant", "name email");

    if (!app) return res.status(404).json({ message: "Application not found." });

    // Only the job's company can update status
    if (app.job.company.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this application" });
    }

    // Validate and normalize status
    const allowedStatuses = ["In Review", "Accepted", "Rejected"];
    const normalizedStatus = allowedStatuses.includes(status) ? status : "In Review";

    // Update application status
    app.status = normalizedStatus;
    await app.save();

    // Ensure companyName is always defined
    const companyName = app.job.companyName || req.user.companyName || "Our Company";

    // Generate email content
    const { subject, html } = getEmailContent(normalizedStatus, {
      ...app.toObject(),
      job: { ...app.job.toObject(), companyName },
    });

    // Send email
    await transporter.sendMail({
      from: `"${companyName} HR Team" <${process.env.SMTP_USER}>`,
      to: app.applicant.email,
      subject,
      html,
    });

    res.json({ message: "Application status updated & email sent", status: normalizedStatus });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

