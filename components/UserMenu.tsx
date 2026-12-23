import Link from 'next/link';
import { getSession } from '@/lib/session';
import { SignOutButton } from '@/components/SignOutButton';

export async function UserMenu() {
  const session = await getSession();
  if (!session) return <Link href="/connexion">Se connecter</Link>;
  return (
    <p>
      Bonjour {session.user.name} <SignOutButton />
    </p>
  );
}
// dans le layout : <Suspense fallback={null}><UserMenu /></Suspense>