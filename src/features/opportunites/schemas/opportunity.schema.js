import { z } from 'zod';
export const opportunitySchema = z.object({ titre: z.string().min(1) });
