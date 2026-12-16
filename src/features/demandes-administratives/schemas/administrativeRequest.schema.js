import { z } from 'zod';
export const administrativeRequestSchema = z.object({ objet: z.string().min(1) });
