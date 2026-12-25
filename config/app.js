import path from 'node:path';

export const appConfig = {
  name: 'WarungCloud',
  serviceName: 'warungcloud-api',
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  rootDir: path.resolve(import.meta.dirname, '..'),
  distDir: path.resolve(import.meta.dirname, '..', 'dist'),
  publicDir: path.resolve(import.meta.dirname, '..', 'public'),
  logDir: path.resolve(import.meta.dirname, '..', 'storage', 'logs'),
};
