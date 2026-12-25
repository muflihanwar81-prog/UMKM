import { PrismaClient } from '@prisma/client';
import config from '../../config/index.js';

const globalForPrisma = globalThis;

/**
 * Singleton PrismaClient instance to prevent exhausting connections on dev reload.
 */
export const prisma =
  globalForPrisma.__prisma ??
  new PrismaClient({
    log: config.app.nodeEnv === 'development' ? ['warn', 'error'] : ['error'],
  });

if (config.app.nodeEnv !== 'production') {
  globalForPrisma.__prisma = prisma;
}

export default prisma;
