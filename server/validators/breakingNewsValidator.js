const { z } = require('zod');

const breakingNewsSchema = z.object({
  title: z.object({
    hi: z.string().min(3, 'Hindi breaking headline is required'),
    en: z.string().min(3, 'English breaking headline is required'),
  }),
  destinationArticle: z.string().optional().nullable(),
  linkUrl: z.string().optional().default(''),
  priority: z.number().int().optional().default(1),
  isActive: z.boolean().optional().default(true),
  startsAt: z.string().datetime().optional(),
  endsAt: z.string().datetime().optional().nullable(),
});

module.exports = {
  breakingNewsSchema,
};

