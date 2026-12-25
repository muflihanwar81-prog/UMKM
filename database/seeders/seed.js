import prisma from '../../app/Models/prisma.js';

async function main() {
  console.log('Seed script ready. Tambahkan data awal di database/seeders/seed.js saat model sudah dibuat.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
