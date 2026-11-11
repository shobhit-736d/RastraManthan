const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Super Admin only routes
router.get('/admin/users', authenticateToken, requireRole('SUPER_ADMIN'), userController.getUsers);
router.post('/admin/users', authenticateToken, requireRole('SUPER_ADMIN'), userController.createUser);
router.patch('/admin/users/:id', authenticateToken, requireRole('SUPER_ADMIN'), userController.updateUser);

module.exports = router;

