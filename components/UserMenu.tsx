import Link from 'next/link';
import { getSession } from '@/lib/session';
import { SignOutButton } from '@/components/SignOutButton';

export async function UserMenu() {
  const session = await getSession();

  if (!session) return <Link href="/Account">SE CONNECTER</Link>;

  return (
    <>
      <Link href="/Account">MON COMPTE</Link>
      {session.user.role === 'ADMIN' && <Link href="/Admin">ADMIN</Link>}
      <p>
        Bonjour {session.user.name} <SignOutButton />
      </p>
    </>
  );
}