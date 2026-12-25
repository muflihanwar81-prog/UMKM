import fs from 'node:fs';
import path from 'node:path';
import morgan from 'morgan';
import config from '../../config/index.js';

/**
 * Configures HTTP request logging to console and storage/logs/app.log.
 */
export function createRequestLogger() {
  if (config.app.nodeEnv === 'test') {
    return (_req, _res, next) => next();
  }

  fs.mkdirSync(config.app.logDir, { recursive: true });
  const logStream = fs.createWriteStream(path.join(config.app.logDir, 'app.log'), {
    flags: 'a',
  });

  const fileLogger = morgan('combined', { stream: logStream });
  const consoleLogger = morgan('dev');

  return (req, res, next) => {
    fileLogger(req, res, () => {
      consoleLogger(req, res, next);
    });
  };
}

export default createRequestLogger;
