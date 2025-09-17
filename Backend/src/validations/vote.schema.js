import { z } from 'zod';

export const VoteSchema = z.object({
  topicId: z.string().min(1),
  candidate: z.string().min(1)
});
