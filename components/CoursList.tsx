import Link from "next/link";
import { getCours } from "@/lib/data";

// Server Component async : le HTML arrive rempli, sans effet ni état client.
// Les cours sont regroupés par niveau (la requête les renvoie déjà triés).
export async function CoursList() {
  const cours = await getCours();

  if (cours.length === 0) return <p>Aucun cours pour le moment.</p>;

  const niveaux = [...new Set(cours.map((c) => c.niveau))];

  return (
    <div className="space-y-8">
      {niveaux.map((niveau) => (
        <section key={niveau} className="space-y-3">
          <h2 className="text-xl font-semibold text-orange-500">
            Niveau {niveau}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {cours
              .filter((c) => c.niveau === niveau)
              .map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/Lesson/${c.slug}`}
                    className="block rounded-xl border bg-white p-4 font-bold hover:border-orange-400 hover:text-orange-500"
                  >
                    {c.mot}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
