import { sha256Hex, zeros } from '../utils/crypto.js';

function computeHash({ index, timestamp, vote, previousHash, nonce }) {
  const base = `${index}|${timestamp}|${vote.topicId}|${vote.candidate}|${vote.voterHash}|${previousHash}|${nonce}`;
  return sha256Hex(base);
}

function mine(block, difficulty) {
  const target = zeros(difficulty);
  let nonce = 0;
  while (true) {
    const hash = computeHash({ ...block, nonce });
    if (hash.startsWith(target)) return { nonce, hash };
    nonce++;
  }
}

export async function ensureGenesis(db) {
  if (db.data.chain.length) return;
  const genesis = {
    index: 0,
    timestamp: Date.now(),
    vote: { topicId: 'genesis', candidate: '-', voterHash: '-' },
    previousHash: '0'.repeat(64),
    nonce: 0,
    hash: ''
  };
  const mined = mine(genesis, 1);
  genesis.nonce = mined.nonce;
  genesis.hash = mined.hash;
  db.data.chain.push(genesis);
  await db.write();
}
