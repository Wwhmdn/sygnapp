import "server-only"; // erreur de build si un Client Component l'importe
import { db } from "@/lib/db";

// Toutes les lectures de la base, au même endroit. Les pages appellent ces
// fonctions ; le jour où une requête change, on la corrige ici seulement.
// Aucune n'est en cache : le composant qui les attend doit être sous <Suspense>.

/** Tous les cours, par niveau puis par ordre dans le niveau. */
export async function getCours() {
  return db.cours.findMany({
    orderBy: [{ niveau: "asc" }, { ordre: "asc" }],
  });
}

/** Un cours à partir de son slug (/Lesson/[slug]). null si le slug est inconnu. */
export async function getCoursBySlug(slug: string) {
  return db.cours.findUnique({
    where: { slug }, // findUnique : uniquement sur un champ @unique ou @id
  });
}
