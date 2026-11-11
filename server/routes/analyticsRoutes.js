const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { authenticateToken, requireRole } = require('../middleware/auth');

router.get(
  '/admin/analytics/dashboard',
  authenticateToken,
  requireRole('SUPER_ADMIN', 'EDITOR'),
  analyticsController.getDashboardAnalytics
);

module.exports = router;

