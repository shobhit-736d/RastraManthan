const { z } = require('zod');

const subscribeSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  languagePreference: z.enum(['hi', 'en', 'both']).default('both'),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You must consent to receive news updates' }),
  }),
});

module.exports = {
  subscribeSchema,
};

