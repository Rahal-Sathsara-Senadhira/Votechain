import crypto from 'crypto';
import { db } from '../index.js';

let broadcast = () => {};
export const setBroadcaster = (fn) => { broadcast = fn || (() => {}); };

export async function listAllTopics() {
  return db.data.topics;
}

export async function listTopicsByOwner(ownerId) {
  return db.data.topics.filter((t) => t.ownerId === ownerId);
}

export async function getTopicById(id) {
  return db.data.topics.find((t) => t.id === id) || null;
}

export async function createNewTopic({ ownerId, name, candidates }) {
  const id = crypto.randomBytes(8).toString('hex');
  const topic = { id, ownerId, name, candidates, isOpen: true, createdAt: Date.now(), updatedAt: Date.now() };
  db.data.topics.push(topic);
  await db.write();
  broadcast('topics_updated', topic);
  return topic;
}

export async function updateExistingTopic(id, ownerId, patch) {
  const t = db.data.topics.find((x) => x.id === id);
  if (!t || t.ownerId !== ownerId) return null;
  if (patch.name) t.name = patch.name;
  if (patch.candidates) t.candidates = patch.candidates;
  t.updatedAt = Date.now();
  await db.write();
  broadcast('topics_updated', t);
  return t;
}

export async function setTopicOpenState(id, ownerId, isOpen) {
  const t = db.data.topics.find((x) => x.id === id);
  if (!t || t.ownerId !== ownerId) return null;
  t.isOpen = !!isOpen;
  t.updatedAt = Date.now();
  await db.write();
  broadcast('topics_updated', t);
  return t;
}
