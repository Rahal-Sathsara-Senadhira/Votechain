import { Router } from 'express';
import authRoutes from './auth.routes.js';
import topicsRoutes from './topics.routes.js';
import chainRoutes from './chain.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/topics', topicsRoutes);
router.use('/', chainRoutes); // /chain, /vote, /results/:topicId, /verify

export default router;
