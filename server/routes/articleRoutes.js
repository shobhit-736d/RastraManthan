const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { viewLimiter } = require('../middleware/rateLimiter');

// Public routes
router.get('/articles', articleController.getArticles);
router.get('/trending', articleController.getTrendingArticles);
router.get('/search', articleController.searchArticles);
router.get('/articles/:slug', articleController.getArticleBySlug);
router.get('/articles/:id/related', articleController.getRelatedArticles);
router.post('/articles/:id/view', viewLimiter, articleController.recordView);

// Protected Admin / Editorial routes
router.get('/admin/articles', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR', 'REPORTER'), articleController.getAdminArticles);
router.post('/admin/articles', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR', 'REPORTER'), articleController.createArticle);
router.put('/admin/articles/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR', 'REPORTER'), articleController.updateArticle);
router.delete('/admin/articles/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), articleController.deleteArticle);

module.exports = router;

