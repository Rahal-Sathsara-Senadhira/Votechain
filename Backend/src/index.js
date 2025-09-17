import http from 'http';
import { createApp } from './app.js';
import { connectMongo } from './db/mongo.js';
import { createLowdb } from './db/lowdb.js';
import { ensureGenesis } from './bootstrap/ensureGenesis.js';
import { attachWSS } from './sockets/ws.js';
import { setBroadcaster as setChainBroadcaster } from './services/chain.service.js';
import { setBroadcaster as setTopicBroadcaster } from './services/topic.service.js';

// ---- Required env checks (read directly from process.env)
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET;
const VOTE_SALT = process.env.VOTE_SALT;
const CHAIN_PATH = process.env.CHAIN_PATH || './data/chain.json';
const DIFFICULTY = Math.max(1, Math.min(6, parseInt(process.env.DIFFICULTY || '3', 10)));
['MONGO_URI', 'JWT_SECRET', 'VOTE_SALT'].forEach((k) => {
  if (!process.env[k]) {
    console.error(`❌ Missing ${k} in .env`);
    process.exit(1);
  }
});

const app = createApp();
const server = http.createServer(app);

// Databases
await connectMongo(MONGO_URI);
export const db = await createLowdb(CHAIN_PATH);
await ensureGenesis(db);

// WebSocket (for live updates to dashboards)
export const { broadcast } = attachWSS(server);
setChainBroadcaster(broadcast);
setTopicBroadcaster(broadcast);

server.listen(PORT, () => {
  console.log(`✅ VoteChain backend listening on http://localhost:${PORT}`);
});
