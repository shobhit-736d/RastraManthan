const { z } = require('zod');

const contactMessageSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters'),
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .email('Please enter a valid email address'),
  subject: z
    .string({ required_error: 'Subject is required' })
    .trim()
    .min(2, 'Subject must be at least 2 characters')
    .max(200, 'Subject cannot exceed 200 characters'),
  message: z
    .string({ required_error: 'Message is required' })
    .trim()
    .min(5, 'Message must be at least 5 characters')
    .max(5000, 'Message cannot exceed 5000 characters'),
});

const contactStatusSchema = z.object({
  status: z.enum(['unread', 'read', 'archived', 'replied'], {
    errorMap: () => ({ message: 'Status must be unread, read, archived, or replied' }),
  }),
  adminNotes: z.string().optional(),
});

module.exports = {
  contactMessageSchema,
  contactStatusSchema,
};

