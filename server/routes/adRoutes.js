const express = require('express');
const router = express.Router();
const adController = require('../controllers/adController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Public
router.get('/ads/:placement', adController.getAdsByPlacement);
router.post('/ads/:id/click', adController.recordClick);

// Admin
router.get('/admin/ads', authenticateToken, requireRole('SUPER_ADMIN'), adController.getAllAds);
router.post('/admin/ads', authenticateToken, requireRole('SUPER_ADMIN'), adController.createAd);
router.put('/admin/ads/:id', authenticateToken, requireRole('SUPER_ADMIN'), adController.updateAd);
router.delete('/admin/ads/:id', authenticateToken, requireRole('SUPER_ADMIN'), adController.deleteAd);

module.exports = router;

