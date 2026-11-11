const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Public
router.post('/newsletter/subscribe', newsletterController.subscribe);
router.post('/newsletter/unsubscribe', newsletterController.unsubscribe);

// Admin
router.get('/admin/newsletter', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), newsletterController.getSubscribers);

module.exports = router;

