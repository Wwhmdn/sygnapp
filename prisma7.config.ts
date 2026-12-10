import 'dotenv/config'; // Prisma 7 ne lit plus .env tout seul
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts', // lancé par « npx prisma db seed »
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});