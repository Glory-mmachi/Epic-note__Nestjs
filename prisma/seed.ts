import { PrismaClient } from '../src/generated/prisma/client';
import { getPasswordHash } from 'src/utils/auth';

const prisma = new PrismaClient();

async function main() {
  const hash = await getPasswordHash('password');
  const userEmail = 'Steve@mail.com';
  const userName = 'Steve Job';
  const user = await prisma.user.create({
    data: {
      email: userEmail,
      name: userName,
      password: {
        create: { hash },
      },
    },
  });

  await prisma.note.createMany({
    data: [
      {
        title: 'Welcoms note',
        content: 'This is your first note',
        userId: user.id,
      },
      {
        title: 'tedGet star',
        content: 'This is for you to get started',
        userId: user.id,
      },
    ],
  });
  console.log('Database seeded');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  // eslint-disable-next-line @typescript-eslint/no-misused-promises
  .finally(async () => {
    await prisma.$disconnect();
  });
