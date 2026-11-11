const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Public
router.get('/videos', videoController.getVideos);

// Admin
router.post('/admin/videos', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), videoController.createVideo);
router.put('/admin/videos/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), videoController.updateVideo);
router.delete('/admin/videos/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), videoController.deleteVideo);
router.post('/admin/videos/sync', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), videoController.syncYouTube);

module.exports = router;

