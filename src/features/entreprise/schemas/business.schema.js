import { z } from 'zod';
export const businessSchema = z.object({ nomOfficiel: z.string().min(1) });
