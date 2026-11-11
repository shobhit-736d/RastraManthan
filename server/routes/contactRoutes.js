const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');

// Public route to submit contact inquiry (saved in MongoDB)
router.post('/contact', authLimiter, contactController.submitContactMessage);

// Admin / Editorial routes to manage messages
router.get(
  '/admin/contact-messages',
  authenticateToken,
  requireRole('SUPER_ADMIN', 'EDITOR'),
  contactController.getContactMessages
);

router.get(
  '/admin/contact-messages/:id',
  authenticateToken,
  requireRole('SUPER_ADMIN', 'EDITOR'),
  contactController.getContactMessageById
);

router.put(
  '/admin/contact-messages/:id',
  authenticateToken,
  requireRole('SUPER_ADMIN', 'EDITOR'),
  contactController.updateContactMessageStatus
);

router.delete(
  '/admin/contact-messages/:id',
  authenticateToken,
  requireRole('SUPER_ADMIN'),
  contactController.deleteContactMessage
);

module.exports = router;
