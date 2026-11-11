const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settingsController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Public
router.get('/settings', settingsController.getSettings);

// Admin
router.put('/admin/settings', authenticateToken, requireRole('SUPER_ADMIN'), settingsController.updateSettings);

module.exports = router;

