const express = require('express');
const router = express.Router();
const mediaController = require('../controllers/mediaController');
const { authenticateToken, requireRole } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post(
  '/admin/media/upload',
  authenticateToken,
  requireRole('SUPER_ADMIN', 'EDITOR', 'REPORTER'),
  upload.single('file'),
  mediaController.uploadMedia
);
router.get(
  '/admin/media',
  authenticateToken,
  requireRole('SUPER_ADMIN', 'EDITOR', 'REPORTER'),
  mediaController.getMedia
);
router.delete(
  '/admin/media/:id',
  authenticateToken,
  requireRole('SUPER_ADMIN', 'EDITOR'),
  mediaController.deleteMedia
);

module.exports = router;

