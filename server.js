import app from './bootstrap/app.js';
import config from './config/index.js';
import prisma from './app/Models/prisma.js';

const server = app.listen(config.app.port, () => {
  console.log(`${config.app.name} API listening on http://localhost:${config.app.port}`);
});

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect().catch(() => {});
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
