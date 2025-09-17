import { VoteSchema } from '../validations/vote.schema.js';
import { getFullChain, castVoteForTopic, tallyResultsForTopic, verifyEntireChain } from '../services/chain.service.js';
import { getTopicById } from '../services/topic.service.js';

const DIFFICULTY = Math.max(1, Math.min(6, parseInt(process.env.DIFFICULTY || '3', 10)));

export async function getChain(_req, res, next) {
  try { res.json({ chain: await getFullChain() }); }
  catch (e) { next(e); }
}

export async function castVote(req, res, next) {
  try {
    const parsed = VoteSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

    const { topicId, candidate } = parsed.data;
    const topic = await getTopicById(topicId);
    if (!topic) return res.status(404).json({ error: 'topic_not_found' });
    if (!topic.isOpen) return res.status(400).json({ error: 'topic_closed' });

    const block = await castVoteForTopic({
      userId: req.user.id,
      topicId,
      candidate,
      difficulty: DIFFICULTY
    });
    res.status(201).json({ block });
  } catch (e) { next(e); }
}

export async function getResults(req, res, next) {
  try {
    const topic = await getTopicById(req.params.topicId);
    if (!topic) return res.status(404).json({ error: 'topic_not_found' });
    res.json(await tallyResultsForTopic(topic));
  } catch (e) { next(e); }
}

export async function verifyChain(_req, res, next) {
  try { res.json(await verifyEntireChain(DIFFICULTY)); }
  catch (e) { next(e); }
}
