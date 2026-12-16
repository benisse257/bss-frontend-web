import { z } from 'zod';
export const citizenRegisterSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
