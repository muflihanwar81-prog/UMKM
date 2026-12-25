import 'dotenv/config';
import { appConfig } from './app.js';
import { databaseConfig } from './database.js';
import { authConfig } from './auth.js';

export const config = {
  app: appConfig,
  database: databaseConfig,
  auth: authConfig,
};

export default config;
