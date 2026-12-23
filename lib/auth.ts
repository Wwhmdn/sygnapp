import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { db } from '@/lib/db';

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: 'postgresql' }),
  trustedOrigins: [
    'http://localhost:3000',
    'https://sygnapp.vercel.app',
  ],
  emailAndPassword: { enabled: true }, // mot de passe : 8 caractères minimum par défaut
  user: {
    additionalFields: {
      role: { type: 'string', required: false, defaultValue: 'USER', input: false }, // Exo 3
    },
  },
  plugins: [nextCookies()], // en dernier : permet aux Server Actions de poser le cookie
});
