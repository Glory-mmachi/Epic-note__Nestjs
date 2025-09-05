import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import session from 'express-session';
import { PrismaService } from './prisma/prisma.service';

// class SQLiteStore {
//   constructor(private prisma: PrismaService) {}
//   async get(sid: string): Promise<string | null> {
//     try {
//       const session = await this.prisma.session.findUnique({ where: { id } });
//       if (!session || session?.expiresAt < new Date()) {
//         return null;
//       }
//       return JSON.parse(session.data);
//     } catch (error) {
//       console.error(error);
//       return null;
//     }
//   }

//   async set(data: any): Promise<any> {
//     return await this.prisma.session.create({ data });
//   }
//   async destroy(id: string) {
//     return await this.prisma.session.delete({ where: { id } });
//   }
// }

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(
    session({
      name: '_en_session',
      secret: process.env.SESSION_SECRET || 'super-secret-key',
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: Number(process.env.SESSION_MAX_AGE) || 1000 * 60 * 60 * 24 * 3,
        httpOnly: true,
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap().catch(() => {});
