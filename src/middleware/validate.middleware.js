import { body, param, validationResult } from 'express-validator';

// *============================================|| Validation Middleware ||============================================* //

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    });
  }
  next();
};

// Order validation rules
const orderValidation = [
  body('customerName')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Customer name must be between 2 and 100 characters'),

  body('customerEmail')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email is required'),

  body('customerPhone')
    .matches(/^\+?[\d\s\-\(\)]+$/)
    .withMessage('Valid phone number is required'),

  body('deliveryAddress')
    .trim()
    .isLength({ min: 10 })
    .withMessage('Delivery address is required'),

  body('items')
    .isArray({ min: 1 })
    .withMessage('At least one item is required'),

  body('items.*.menuItem')
    .isMongoId()
    .withMessage('Valid menu item ID is required'),

  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),

  body('items.*.price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  handleValidationErrors,
];

// Status validation rules (updated enum)
const statusValidation = [
  body('status')
    .isIn(['Order Received', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'])
    .withMessage('Invalid status value'),
  handleValidationErrors,
];

// Payment status validation rules
const paymentStatusValidation = [
  body('paymentStatus')
    .isIn(['pending', 'paid', 'failed'])
    .withMessage('Invalid payment status value'),
  handleValidationErrors,
];

// ID parameter validation
const validateId = [
  param('id')
    .isMongoId()
    .withMessage('Invalid ID format'),
  handleValidationErrors,
];

// Menu validation rules
export const menuValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('category')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Category must be between 2 and 50 characters'),
  body('imageUrl')
    .optional()
    .isURL()
    .withMessage('Image URL must be valid'),
  handleValidationErrors,
];

export default {
  orderValidation,
  statusValidation,
  paymentStatusValidation,
  validateId,
  handleValidationErrors,
};
