import { Router } from 'express';
import {
  listTopics,
  myTopics,
  getTopic,
  createTopic,
  updateTopic,
  openTopic,
  closeTopic
} from '../controllers/topics.controller.js';
import { auth } from '../middleware/auth.js';

const r = Router();

r.get('/', listTopics);
r.get('/mine', auth(true), myTopics);
r.get('/:id', getTopic);
r.post('/', auth(true), createTopic);
r.patch('/:id', auth(true), updateTopic);
r.post('/:id/open', auth(true), openTopic);
r.post('/:id/close', auth(true), closeTopic);

export default r;
