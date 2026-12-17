import { z } from 'zod';

const DEFAULT_PORT = 3000;
const MONGODB_URI_PATTERN = /^mongodb(\+srv)?:\/\/.+/;

export const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(DEFAULT_PORT),
  MONGODB_URI: z
    .string({ error: 'MONGODB_URI is required' })
    .regex(
      MONGODB_URI_PATTERN,
      'MONGODB_URI must be a mongodb:// or mongodb+srv:// URI',
    ),
});

export type Env = z.infer<typeof envSchema>;
