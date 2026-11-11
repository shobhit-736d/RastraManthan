const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Public
router.get('/articles/:id/comments', commentController.getCommentsForArticle);
router.post('/articles/:id/comments', commentController.postComment);

// Admin
router.get('/admin/comments', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), commentController.getAdminComments);
router.patch('/admin/comments/:id/status', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), commentController.updateCommentStatus);
router.delete('/admin/comments/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), commentController.deleteComment);

module.exports = router;

