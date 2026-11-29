const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { authenticateToken, requireRole } = require('../middleware/auth');

router.get(
  '/admin/analytics/dashboard',
  authenticateToken,
  requireRole('SUPER_ADMIN', 'EDITOR', 'REPORTER'),
  analyticsController.getDashboardAnalytics
);

module.exports = router;

