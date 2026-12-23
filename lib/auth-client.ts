import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields } from 'better-auth/client/plugins';
import type { auth } from '@/lib/auth';

// côté navigateur : signUp, signIn, signOut, useSession
export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()], // le client connaît le champ role
});