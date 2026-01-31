import { z } from 'zod';
import { sanitize } from 'isomorphic-dompurify';

// Contact form validation schema
export const contactSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters')
    .regex(/^[a-zA-Z\s]*$/, 'Name must only contain letters and spaces'),
  email: z.string()
    .email('Invalid email address')
    .max(254, 'Email must not exceed 254 characters'),
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must not exceed 1000 characters')
});

// Sanitize user input
export const sanitizeInput = (input: string): string => {
  return sanitize(input.trim());
};