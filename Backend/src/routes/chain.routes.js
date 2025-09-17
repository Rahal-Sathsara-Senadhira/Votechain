import { Router } from 'express';
import { getChain, castVote, getResults, verifyChain } from '../controllers/chain.controller.js';
import { auth } from '../middleware/auth.js';

const r = Router();

r.get('/chain', getChain);
r.post('/vote', auth(true), castVote); // authenticated vote (server anonymizes)
r.get('/results/:topicId', getResults);
r.get('/verify', verifyChain);

export default r;
