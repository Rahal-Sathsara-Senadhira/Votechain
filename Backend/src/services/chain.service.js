import crypto from 'crypto';
import { db } from '../index.js';

let broadcast = () => {};
export const setBroadcaster = (fn) => { broadcast = fn || (() => {}); };

const GENESIS_PREV = '0'.repeat(64);

function sha256Hex(s) {
  return crypto.createHash('sha256').update(s).digest('hex');
}

function computeBlockHash({ index, timestamp, vote, previousHash, nonce }) {
  const base = `${index}|${timestamp}|${vote.topicId}|${vote.candidate}|${vote.voterHash}|${previousHash}|${nonce}`;
  return sha256Hex(base);
}

function mine(targetZeros, blockBase) {
  const target = '0'.repeat(targetZeros);
  let nonce = 0;
  while (true) {
    const hash = computeBlockHash({ ...blockBase, nonce });
    if (hash.startsWith(target)) return { nonce, hash };
    nonce++;
  }
}

export async function getFullChain() {
  return db.data.chain;
}

export async function castVoteForTopic({ userId, topicId, candidate, difficulty }) {
  // Anonymize voter with server-only salt
  const voterHash = sha256Hex(`${userId}:${topicId}:${process.env.VOTE_SALT}`);

  const tip = db.data.chain.length ? db.data.chain[db.data.chain.length - 1] : null;
  const blockBase = {
    index: tip ? tip.index + 1 : 0,
    timestamp: Date.now(),
    vote: { topicId, candidate, voterHash },
    previousHash: tip ? tip.hash : GENESIS_PREV
  };

  const mined = mine(difficulty, blockBase);
  const newBlock = { ...blockBase, nonce: mined.nonce, hash: mined.hash };

  db.data.chain.push(newBlock);
  await db.write();
  broadcast('chain_new_block', newBlock);
  return newBlock;
}

export async function tallyResultsForTopic(topic) {
  const seen = new Set();
  const tally = Object.fromEntries(topic.candidates.map((c) => [c, 0]));
  for (const b of db.data.chain) {
    if (b.vote.topicId !== topic.id) continue;
    const k = b.vote.voterHash;
    if (seen.has(k)) continue;
    seen.add(k);
    if (tally[b.vote.candidate] !== undefined) tally[b.vote.candidate] += 1;
  }
  const total = Object.values(tally).reduce((a, b) => a + b, 0);
  return { topic, tally, total };
}

export async function verifyEntireChain(difficulty) {
  const errors = [];
  const target = '0'.repeat(difficulty);

  for (let i = 0; i < db.data.chain.length; i++) {
    const b = db.data.chain[i];
    if (i === 0) {
      if (b.previousHash !== GENESIS_PREV) errors.push({ index: i, error: 'bad_genesis_prev' });
    } else {
      const prev = db.data.chain[i - 1];
      if (b.previousHash !== prev.hash) errors.push({ index: i, error: 'broken_link' });
    }
    const recomputed = computeBlockHash({
      index: b.index, timestamp: b.timestamp, vote: b.vote, previousHash: b.previousHash, nonce: b.nonce
    });
    if (recomputed !== b.hash) errors.push({ index: i, error: 'hash_mismatch' });
    if (!b.hash.startsWith(target)) errors.push({ index: i, error: 'pow_failed' });
  }
  return { ok: errors.length === 0, errors, count: db.data.chain.length, difficulty };
}
