/**
 * routes/contact.js
 * POST /api/contact
 * Validates, sanitises and optionally emails the contact form submission.
 */

const express    = require('express');
const nodemailer = require('nodemailer');
const router     = express.Router();

const { contactRules, handleValidationErrors } = require('../middleware/validate');

// ── Nodemailer transporter ────────────────────────────────
// Configure via environment variables — see .env.example
const createTransporter = () => {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASS) {
    return null; // Email not configured; submissions will log to console
  }

  return nodemailer.createTransport({
    host:   EMAIL_HOST,
    port:   parseInt(EMAIL_PORT || '587', 10),
    secure: parseInt(EMAIL_PORT || '587', 10) === 465,
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });
};

// ── POST /api/contact ─────────────────────────────────────
router.post(
  '/',
  contactRules,
  handleValidationErrors,
  async (req, res) => {
    const { name, email, subject, message } = req.body;

    // Basic honeypot check (field sent from frontend)
    const honeypot = req.body.website;
    if (honeypot) {
      // Silently succeed — don't tell bots they were caught
      return res.status(200).json({
        success: true,
        message: "Your message has been sent! I'll get back to you soon.",
      });
    }

    const submissionTime = new Date().toISOString();

    // Log the submission server-side regardless of email config
    console.log(`[Contact] ${submissionTime} | From: ${name} <${email}> | Subject: ${subject}`);

    const transporter = createTransporter();

    if (transporter) {
      const ownerEmail = process.env.CONTACT_RECIPIENT || process.env.EMAIL_USER;

      const mailOptions = {
        from:    `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to:      ownerEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `
New contact form submission
===========================
Name:    ${name}
Email:   ${email}
Subject: ${subject}
Time:    ${submissionTime}

Message:
--------
${message}
        `.trim(),
        html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px;">
  <h2 style="color: #493426; border-bottom: 2px solid #D2E7E1; padding-bottom: 12px;">
    New Portfolio Contact
  </h2>
  <table style="width: 100%; border-collapse: collapse;">
    <tr>
      <td style="padding: 8px 0; color: #B9CFC7; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; width: 80px;">Name</td>
      <td style="padding: 8px 0; color: #30251F;">${name}</td>
    </tr>
    <tr>
      <td style="padding: 8px 0; color: #B9CFC7; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Email</td>
      <td style="padding: 8px 0; color: #30251F;"><a href="mailto:${email}" style="color: #493426;">${email}</a></td>
    </tr>
    <tr>
      <td style="padding: 8px 0; color: #B9CFC7; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Subject</td>
      <td style="padding: 8px 0; color: #30251F;">${subject}</td>
    </tr>
    <tr>
      <td style="padding: 8px 0; color: #B9CFC7; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Time</td>
      <td style="padding: 8px 0; color: #30251F;">${submissionTime}</td>
    </tr>
  </table>
  <div style="margin-top: 20px; padding: 16px; background: #FFFDF5; border-left: 3px solid #D2E7E1;">
    <p style="color: #B9CFC7; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px;">Message</p>
    <p style="color: #30251F; white-space: pre-wrap; margin: 0;">${message}</p>
  </div>
</div>
        `,
      };

      try {
        await transporter.sendMail(mailOptions);
        console.log(`[Contact] Email sent to ${ownerEmail}`);
      } catch (emailErr) {
        // Log the error but don't fail the user — the submission was received
        console.error('[Contact] Failed to send email:', emailErr.message);
      }
    } else {
      console.warn('[Contact] Email not configured. Set EMAIL_HOST, EMAIL_USER, EMAIL_PASS in .env to enable email delivery.');
      console.log('[Contact] Submission details:', { name, email, subject, message });
    }

    return res.status(200).json({
      success: true,
      message: "Your message has been sent! I'll get back to you soon.",
    });
  }
);

module.exports = router;
