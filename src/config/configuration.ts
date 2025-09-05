import { z } from 'zod';

const schema = z.object({
  PORT: z.string().default('3000'),
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  SESSION_SECRET: z
    .string({ message: 'SESSION_SECRET is not set' })
    .default('some-secrett'),
  SESSION_MAX_AGE: z
    .preprocess((v) => Number(v), z.number().int().positive())
    .default(86400000),
  BCRYPT_SALT_ROUNDS: z
    .preprocess((v) => Number(v), z.number().int().min(4).max(15))
    .default(10),
});

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace NodeJS {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface ProcessEnv extends z.infer<typeof schema> {}
  }
}

export function init() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    console.error(
      '❌ Invalid environment variable',
      parsed.error.flatten().fieldErrors,
    );
    throw new Error('Invalid environment variable');
  }
  return parsed.data;
}

export default () => {
  const env = init();
  return {
    port: env.PORT,
    nodeEnv: env.NODE_ENV,
    session: {
      secret: env.SESSION_SECRET,
      maxAge: env.SESSION_MAX_AGE,
    },
    bcrypt: {
      saltRounds: env.BCRYPT_SALT_ROUNDS,
    },
  };
};
