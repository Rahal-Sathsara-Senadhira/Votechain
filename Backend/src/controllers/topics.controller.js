import { TopicSchema } from '../validations/topic.schema.js';
import {
  listAllTopics,
  listTopicsByOwner,
  getTopicById,
  createNewTopic,
  updateExistingTopic,
  setTopicOpenState
} from '../services/topic.service.js';

export async function listTopics(_req, res, next) {
  try { res.json({ topics: await listAllTopics() }); }
  catch (e) { next(e); }
}

export async function myTopics(req, res, next) {
  try { res.json({ topics: await listTopicsByOwner(req.user.id) }); }
  catch (e) { next(e); }
}

export async function getTopic(req, res, next) {
  try {
    const topic = await getTopicById(req.params.id);
    if (!topic) return res.status(404).json({ error: 'topic_not_found' });
    res.json({ topic });
  } catch (e) { next(e); }
}

export async function createTopic(req, res, next) {
  try {
    const parsed = TopicSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const topic = await createNewTopic({ ownerId: req.user.id, ...parsed.data });
    res.status(201).json({ topic });
  } catch (e) { next(e); }
}

export async function updateTopic(req, res, next) {
  try {
    const parsed = TopicSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const topic = await updateExistingTopic(req.params.id, req.user.id, parsed.data);
    if (!topic) return res.status(404).json({ error: 'topic_not_found_or_forbidden' });
    res.json({ topic });
  } catch (e) { next(e); }
}

export async function openTopic(req, res, next) {
  try {
    const t = await setTopicOpenState(req.params.id, req.user.id, true);
    if (!t) return res.status(404).json({ error: 'topic_not_found_or_forbidden' });
    res.json({ topic: t });
  } catch (e) { next(e); }
}

export async function closeTopic(req, res, next) {
  try {
    const t = await setTopicOpenState(req.params.id, req.user.id, false);
    if (!t) return res.status(404).json({ error: 'topic_not_found_or_forbidden' });
    res.json({ topic: t });
  } catch (e) { next(e); }
}
