import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { getSession } from '@/lib/session';

export default function ComptePage() {
  return (
    <Suspense fallback={<p>Chargement…</p>}>
      <Compte />
    </Suspense>
  );
}

// la session lit la requête (headers) : sous <Suspense>, sinon le build échoue
async function Compte() {
  const session = await getSession();
  if (!session) redirect("/LogIn");
  return (
    <div>
      <h1 className="text-2xl font-bold">Mon compte</h1>
      <p>Pseudo : {session.user.name}</p>
      <p>E-mail : {session.user.email}</p>
    </div>
  );
}