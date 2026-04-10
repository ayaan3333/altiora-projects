const { z } = require('zod');

/**
 * Schema for public contact form submissions.
 * Sanitizes and validates all user-submitted fields.
 */
const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name too long')
    .trim(),
  email: z
    .string()
    .email('A valid email address is required')
    .max(255)
    .toLowerCase(),
  phone: z
    .string()
    .max(20, 'Phone number too long')
    .optional()
    .or(z.literal('')),
  subject: z
    .string()
    .max(200, 'Subject too long')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(5000, 'Message too long')
    .trim(),
});

module.exports = { contactSchema };
