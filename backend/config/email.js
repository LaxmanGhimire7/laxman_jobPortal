const nodemailer = require("nodemailer");

// Configure transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Helper to generate email HTML
function getEmailContent(type, app) {
  const applicantName = app.applicant?.name || "Applicant";
  const jobTitle = app.job?.title || "the position";
  const companyName = app.job?.companyName || "Our Company";
  const hrContact = "hr@company.com";
  const companyWebsite = "https://www.company.com";
  const companyLogo = "https://www.company.com/logo.png";

  const htmlTemplate = (subject, body) => `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 650px; margin: auto; padding: 25px; border: 1px solid #ddd; border-radius: 10px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <img src="${companyLogo}" alt="${companyName}" style="height: 60px;">
      </div>
      <h2 style="color: #1a73e8;">${subject}</h2>
      <p>${body.replace(/\n/g, "<br>")}</p>
      <hr>
      <p style="font-size: 12px; color: #888;">
        ${companyName} HR Team | <a href="${companyWebsite}">${companyWebsite}</a> | Contact: ${hrContact}<br>
        Follow us: 
        <a href="#">LinkedIn</a> | 
        <a href="#">Facebook</a> | 
        <a href="#">Twitter</a>
      </p>
    </div>
  `;

  switch (type) {
    case "In Review":
      return {
        subject: `Your application for ${jobTitle} at ${companyName} is under review`,
        html: htmlTemplate(
          `Application Under Review - ${jobTitle}`,
          `Dear ${applicantName},<br><br>
Thank you for applying for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong>. Your application has been successfully received and is currently under review by our recruitment team.<br><br>
We appreciate your patience during this stage. For any questions, contact us at ${hrContact}.<br><br>
Thank you again for your interest in joining <strong>${companyName}</strong>.`
        ),
      };

    case "Rejected":
      return {
        subject: `Update on your application for ${jobTitle} at ${companyName}`,
        html: htmlTemplate(
          `Application Update - ${jobTitle}`,
          `Dear ${applicantName},<br><br>
Thank you for applying for <strong>${jobTitle}</strong> at <strong>${companyName}</strong>.<br><br>
After careful review, we regret to inform you that your application was not successful this time.<br><br>
We encourage you to apply for future openings. Visit our careers page: <a href="${companyWebsite}">${companyWebsite}</a>.<br><br>
For feedback, contact ${hrContact}.`
        ),
      };

    case "Accepted":
      return {
        subject: `Congratulations! You’ve been selected for ${jobTitle} at ${companyName}`,
        html: htmlTemplate(
          `Congratulations! - ${jobTitle}`,
          `Dear ${applicantName},<br><br>
We are delighted to inform you that you have been selected for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong>.<br><br>
Our HR team will contact you shortly with onboarding details, documentation, start date, and next steps.<br><br>
If you have any questions, contact us at ${hrContact}. Explore our website: <a href="${companyWebsite}">${companyWebsite}</a>.<br><br>
Welcome aboard!`
        ),
      };

    default:
      return {
        subject: `Update on your application at ${companyName}`,
        html: htmlTemplate(
          `Application Status Updated`,
          `Dear ${applicantName},<br><br>
Your application status for <strong>${jobTitle}</strong> at <strong>${companyName}</strong> has been updated.<br><br>
For any questions, contact ${hrContact}.`
        ),
      };
  }
}

module.exports = { transporter, getEmailContent };
