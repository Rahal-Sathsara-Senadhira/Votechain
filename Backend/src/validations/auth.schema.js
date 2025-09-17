import { z } from 'zod';

// Accepts ISO string or YYYY-MM-DD and coerces to Date
const dobSchema = z.coerce.date({ required_error: 'dob is required' });

export const RegisterSchema = z.object({
  email: z.string().email(),
  username: z
    .string()
    .min(3)
    .max(30)
    .regex(/^[a-zA-Z0-9_.-]+$/, 'username can use letters, numbers, _ . -'),
  password: z.string().min(6),
  dob: dobSchema
});

// Login with either email OR username via "identifier"
export const LoginSchema = z.object({
  identifier: z.string().min(3),
  password: z.string().min(6)
});
