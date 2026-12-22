import Link from "next/link";

// 404 propre au cours, affichée par notFound(), avec le menu du site.
export default function LessonNotFound() {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-2xl font-bold">
        Ce cours n&apos;est pas (encore) au programme
      </h1>
      <p>Vérifiez l&apos;adresse, ou parcourez la liste des cours.</p>
      <Link href="/Lesson" className="underline">
        Voir tous les cours
      </Link>
    </section>
  );
}
