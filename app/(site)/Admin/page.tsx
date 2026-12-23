import Link from "next/link";
import { Suspense } from "react";
import { getCours } from "@/lib/data";
import { requireAdminPage } from "@/lib/session";
import { deleteCours } from "./actions";
import { CoursForm } from "./CoursForm";

export default function AdminPage() {
  return (
    <section className="w-full max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Administration des cours</h1>
      <Suspense fallback={<p role="status">Chargement…</p>}>
        <Admin />
      </Suspense>
    </section>
  );
}

async function Admin() {
  await requireAdminPage();
  const cours = await getCours();
  return (
    <>
      <ul className="space-y-2">
        {cours.map((c) => (
          <li key={c.id} className="flex items-center gap-4 rounded-xl border bg-white p-3">
            <span className="flex-1">Niveau {c.niveau} · {c.mot}</span>
            <Link href={`/Admin/${c.id}`} className="underline">Modifier</Link>
            <form action={deleteCours.bind(null, c.id)}>
              <button type="submit" className="text-red-600 underline">Supprimer</button>
            </form>
          </li>
        ))}
      </ul>
      <h2 className="text-xl font-semibold">Nouveau cours</h2>
      <CoursForm />
    </>
  );
}
