import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import config from '../config/index.js';
import apiRoutes from '../routes/api.js';
import createRequestLogger from '../app/Middleware/requestLogger.js';
import notFoundHandler from '../app/Middleware/notFoundHandler.js';
import errorHandler from '../app/Middleware/errorHandler.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: config.app.corsOrigin,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(createRequestLogger());

app.use('/api', apiRoutes);
app.use('/api', notFoundHandler);

if (config.app.nodeEnv === 'production' && fs.existsSync(config.app.distDir)) {
  app.use(express.static(config.app.distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(config.app.distDir, 'index.html'));
  });
} else {
  app.use(notFoundHandler);
}

app.use(errorHandler);

export default app;
