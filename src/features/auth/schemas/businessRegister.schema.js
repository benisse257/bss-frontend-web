import { z } from 'zod';
export const businessRegisterSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
