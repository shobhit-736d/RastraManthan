const express = require('express');
const router = express.Router();
const authorController = require('../controllers/authorController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Public
router.get('/authors', authorController.getAuthors);
router.get('/authors/:slug', authorController.getAuthorBySlug);

// Admin
router.get('/admin/authors', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR', 'REPORTER'), authorController.getAdminAuthors);
router.post('/admin/authors', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), authorController.createAuthor);
router.put('/admin/authors/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), authorController.updateAuthor);
router.delete('/admin/authors/:id', authenticateToken, requireRole('SUPER_ADMIN'), authorController.deleteAuthor);

module.exports = router;

