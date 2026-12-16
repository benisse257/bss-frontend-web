import { z } from 'zod';
export const citizenProfileSchema = z.object({ prenom: z.string().min(1), nom: z.string().min(1) });
