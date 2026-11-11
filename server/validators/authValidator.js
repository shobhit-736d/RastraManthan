const { z } = require('zod');

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

const createUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long').max(100),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  role: z.enum(['SUPER_ADMIN', 'EDITOR', 'REPORTER']).default('REPORTER'),
  designation: z.string().optional(),
  bio: z.string().optional(),
});

const updateProfileSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  designation: z.string().optional(),
  bio: z.string().optional(),
  avatar: z.string().optional(),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(6, 'New password must be at least 6 characters long'),
});

module.exports = {
  loginSchema,
  createUserSchema,
  updateProfileSchema,
  changePasswordSchema,
};

