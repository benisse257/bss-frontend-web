import { z } from 'zod';
export const productSchema = z.object({ nom: z.string().min(1), prix: z.number().nonnegative() });
