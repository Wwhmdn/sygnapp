import "server-only"; // erreur de build si un Client Component l'importe
import { db } from "@/lib/db";

// Tous les cours, par niveau puis par ordre dans le niveau. 
export async function getCours() {
  return db.cours.findMany({
    orderBy: [{ niveau: "asc" }, { ordre: "asc" }],
  });
}

// Un cours à partir de son slug (/Lesson/[slug]). null si le slug est inconnu. 
export async function getCoursBySlug(slug: string) {
  return db.cours.findUnique({
    where: { slug },
    include: {
      reviews: {
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true } } }, // jamais l'e-mail
      },
    },
  });
}

