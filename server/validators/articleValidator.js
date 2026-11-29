const { z } = require('zod');

const translationInputSchema = z.object({
  title: z.string().optional().default(''),
  subtitle: z.string().optional().default(''),
  excerpt: z.string().optional().default(''),
  content: z.string().optional().default(''),
  metaTitle: z.string().optional().default(''),
  metaDescription: z.string().optional().default(''),
  isComplete: z.boolean().optional().default(false),
});

const createArticleSchema = z.object({
  slug: z.string().min(2, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must only contain lowercase letters, numbers, and hyphens'),
  category: z.string().min(1, 'Category is required'),
  author: z.string().min(1, 'Author is required'),
  status: z.enum(['DRAFT', 'PENDING_REVIEW', 'PUBLISHED', 'SCHEDULED', 'ARCHIVED']).default('DRAFT'),
  primaryLanguage: z.enum(['hi', 'en', 'both']).default('hi'),
  translations: z.object({
    hi: translationInputSchema.optional(),
    en: translationInputSchema.optional(),
  }),
  featuredImage: z.string().optional().default(''),
  imageCaption: z.object({
    hi: z.string().optional().default(''),
    en: z.string().optional().default(''),
  }).optional(),
  imageCredit: z.object({
    hi: z.string().optional().default(''),
    en: z.string().optional().default(''),
  }).optional(),
  tags: z.array(z.string()).optional().default([]),
  isBreaking: z.boolean().optional().default(false),
  isLeadStory: z.boolean().optional().default(false),
  isTrending: z.boolean().optional().default(false),
  isEditorPick: z.boolean().optional().default(false),
  isDemoContent: z.boolean().optional().default(false),
  youtubeVideoId: z.string().optional().default(''),
  location: z.object({
    hi: z.string().optional().default('नई दिल्ली'),
    en: z.string().optional().default('New Delhi'),
  }).optional(),
  scheduledAt: z.string().datetime().optional().nullable(),
  correctionNotice: z.object({
    hasCorrection: z.boolean().optional().default(false),
    text: z.object({
      hi: z.string().optional().default(''),
      en: z.string().optional().default(''),
    }).optional(),
  }).optional(),
});

const updateArticleSchema = createArticleSchema.partial();

module.exports = {
  createArticleSchema,
  updateArticleSchema,
};

