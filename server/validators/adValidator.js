const { z } = require('zod');

const adSchema = z.object({
  title: z.string().min(2, 'Ad title is required'),
  placement: z.enum(['header_top', 'home_banner', 'sidebar', 'in_article', 'footer']),
  imageUrl: z.string().min(1, 'Creative image URL is required'),
  destinationUrl: z.string().url('Valid destination URL is required'),
  sponsorName: z.string().optional().default(''),
  displayOrder: z.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
  startsAt: z.string().datetime().optional(),
  endsAt: z.string().datetime().optional().nullable(),
});

module.exports = {
  adSchema,
};

