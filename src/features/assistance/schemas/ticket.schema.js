import { z } from 'zod';
export const ticketSchema = z.object({ sujet: z.string().min(1), message: z.string().min(1) });
