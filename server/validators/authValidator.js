const { z } = require('zod');

const strongPasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long')
  .max(128, 'Password is too long')
  .regex(/[A-Z]/, 'Password must include at least one uppercase letter')
  .regex(/[a-z]/, 'Password must include at least one lowercase letter')
  .regex(/[0-9]/, 'Password must include at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must include at least one special character');

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

const createUserSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters long').max(100),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
  password: strongPasswordSchema,
  role: z.enum(['SUPER_ADMIN', 'EDITOR', 'REPORTER']).default('REPORTER'),
  designation: z.string().trim().optional(),
  bio: z.string().trim().optional(),
});

const updateOwnCredentialsSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters long').max(100).optional(),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address').optional(),
  designation: z.string().trim().max(120).optional(),
  bio: z.string().trim().max(500).optional(),
  currentPassword: z.string().min(1).optional(),
  newPassword: strongPasswordSchema.optional(),
});

const adminUpdateUserSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters long').max(100).optional(),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address').optional(),
  role: z.enum(['SUPER_ADMIN', 'EDITOR', 'REPORTER']).optional(),
  isActive: z.boolean().optional(),
  designation: z.string().trim().max(120).optional(),
  bio: z.string().trim().max(500).optional(),
  newPassword: strongPasswordSchema.optional(),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: strongPasswordSchema,
});

module.exports = {
  strongPasswordSchema,
  loginSchema,
  createUserSchema,
  updateOwnCredentialsSchema,
  adminUpdateUserSchema,
  changePasswordSchema,
};
