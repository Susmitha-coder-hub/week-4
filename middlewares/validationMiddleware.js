// middlewares/validationMiddleware.js
const { body, validationResult } = require('express-validator');
const { VALID_TRANSITIONS } = require('../services/applicationStateService');

// Validation rules for creating/updating job applications
const validateJobApplication = [
  body('title')
    .notEmpty()
    .withMessage('Title is required')
    .isString()
    .withMessage('Title must be a string'),

  body('company')
    .notEmpty()
    .withMessage('Company is required')
    .isString()
    .withMessage('Company must be a string'),

  body('description')
    .optional()
    .isString()
    .withMessage('Description must be a string'),

  body('stage')
    .optional()
    .custom((value) => {
      const allStages = Object.keys(VALID_TRANSITIONS);
      if (!allStages.includes(value)) {
        throw new Error(`Stage must be one of: ${allStages.join(', ')}`);
      }
      return true;
    }),

  // Middleware to check for validation errors
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateJobApplication };
