import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes/index.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/error.js';

export function createApp() {
  const app = express();

  // CORS origins from .env (comma-separated)
  const corsOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: corsOrigins.length ? corsOrigins : true,
      credentials: true
    })
  );
  app.use(helmet());
  app.use(express.json({ limit: '200kb' }));
  app.use(morgan('dev'));

  app.get('/healthz', (_req, res) => res.json({ ok: true }));
  app.get('/', (_req, res) =>
    res.json({ name: 'VoteChain API', version: '1.0.0', difficulty: parseInt(process.env.DIFFICULTY || '3', 10) })
  );

  app.use(routes);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
