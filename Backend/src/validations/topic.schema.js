import { z } from 'zod';

export const TopicSchema = z.object({
  name: z.string().min(1).max(100),
  candidates: z.array(z.string().min(1)).min(1)
});
