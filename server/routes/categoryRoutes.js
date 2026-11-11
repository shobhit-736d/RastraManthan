const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Public
router.get('/categories', categoryController.getCategories);
router.get('/categories/:slug/articles', categoryController.getCategoryArticles);

// Admin
router.get('/admin/categories', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), categoryController.getAdminCategories);
router.post('/admin/categories', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), categoryController.createCategory);
router.put('/admin/categories/:id', authenticateToken, requireRole('SUPER_ADMIN', 'EDITOR'), categoryController.updateCategory);
router.delete('/admin/categories/:id', authenticateToken, requireRole('SUPER_ADMIN'), categoryController.deleteCategory);

module.exports = router;

