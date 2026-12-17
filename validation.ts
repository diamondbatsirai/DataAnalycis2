import { z } from 'zod';

const phone = z
  .string()
  .trim()
  .min(7, 'Enter a valid phone number')
  .max(25, 'Phone number is too long')
  .regex(/^[+\d][\d\s()-]{6,24}$/, 'Use digits, spaces and an optional leading +');

export const registrationSchema = z.object({
  full_name: z.string().trim().min(2, 'Enter your full name').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email address').max(254),
  phone,
  course_id: z.string().uuid('Select a course'),
  learning_method: z.string().trim().min(1, 'Select a learning method').max(60),
  preferred_intake: z.string().trim().min(1, 'Select an intake').max(60),
  experience_level: z.enum(['None', 'Beginner', 'Intermediate', 'Advanced'], {
    errorMap: () => ({ message: 'Select your experience level' }),
  }),
  experience_details: z.string().trim().max(2000, 'Please keep this under 2000 characters').optional(),
  consent: z.literal('on', { errorMap: () => ({ message: 'Please agree so we can contact you about your application' }) }),
});

export const enquirySchema = z.object({
  kind: z.enum(['contact', 'consultancy']),
  full_name: z.string().trim().min(2, 'Enter your name').max(120),
  email: z.string().trim().toLowerCase().email('Enter a valid email address').max(254),
  phone: z.union([phone, z.literal('')]).optional(),
  organisation: z.string().trim().max(150).optional(),
  service: z.string().trim().max(120).optional(),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10, 'Please write at least 10 characters').max(5000),
});

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export function formValues(fd: FormData) {
  const out: Record<string, string> = {};
  fd.forEach((v, k) => {
    if (typeof v === 'string' && !k.startsWith('$')) out[k] = v;
  });
  return out;
}
