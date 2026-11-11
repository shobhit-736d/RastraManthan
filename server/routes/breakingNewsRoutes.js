const express = require('express');
const router = express.Router();
const breakingNewsController = require('../controllers/breakingNewsController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Public
router.get('/breaking-news', breakingNewsController.getActiveBreakingNews);

// Admin
router.get('/admin/breaking-news', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), breakingNewsController.getAllBreakingNews);
router.post('/admin/breaking-news', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), breakingNewsController.createBreakingNews);
router.put('/admin/breaking-news/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), breakingNewsController.updateBreakingNews);
router.patch('/admin/breaking-news/:id/toggle', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), breakingNewsController.toggleBreakingNews);
router.delete('/admin/breaking-news/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), breakingNewsController.deleteBreakingNews);

module.exports = router;

