const { z } = require('zod');

const categorySchema = z.object({
  name: z.object({
    hi: z.string().min(1, 'Hindi name is required'),
    en: z.string().min(1, 'English name is required'),
  }),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/),
  description: z.object({
    hi: z.string().optional().default(''),
    en: z.string().optional().default(''),
  }).optional(),
  displayOrder: z.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
  featuredImage: z.string().optional().default(''),
  color: z.string().optional().default('#B82025'),
});

module.exports = {
  categorySchema,
};

