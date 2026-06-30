// middleware/validation.js
import { body, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }
  next();
};

// Validation rules
export const validateUserRegistration = [
  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleValidationErrors
];

export const validateIssueReport = [
  body('issueType').isIn(['broken-pipe', 'no-water', 'dirty-water', 'low-pressure', 'other']),
  body('description').notEmpty().withMessage('Description is required'),
  body('location.coordinates').isArray().withMessage('Valid coordinates are required'),
  handleValidationErrors
];