/**
 * validate.js
 * Express-validator rules for the contact form endpoint.
 */

const { body, validationResult } = require('express-validator');

// ── Validation rules ──────────────────────────────────────
const contactRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters.')
    .escape(),

  body('email')
    .trim()
    .notEmpty().withMessage('Email address is required.')
    .isEmail().withMessage('Please provide a valid email address.')
    .normalizeEmail()
    .isLength({ max: 254 }).withMessage('Email address is too long.'),

  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required.')
    .isLength({ min: 3, max: 150 }).withMessage('Subject must be between 3 and 150 characters.')
    .escape(),

  body('message')
    .trim()
    .notEmpty().withMessage('Message is required.')
    .isLength({ min: 10, max: 2000 }).withMessage('Message must be between 10 and 2000 characters.')
    .escape(),
];

// ── Middleware: check result and respond if invalid ───────
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed. Please check your inputs.',
      errors: errors.array().map((e) => ({ path: e.path, msg: e.msg })),
    });
  }
  next();
};

module.exports = { contactRules, handleValidationErrors };
