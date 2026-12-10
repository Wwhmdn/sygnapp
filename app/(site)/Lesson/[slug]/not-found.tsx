
export default function notFound() {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-2xl font-bold">
        Cette video n&apos;est pas (encore) au programme
      </h1>
      <p>Vérifiez l&apos;adresse, ou parcourez le catalogue.</p>
    </section>
  );
}
import Link from "next/link";

// Exo 1 : 404 propre à la fiche, affichée par notFound(), avec le header du site.
export default function LessonNotFound() {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-2xl font-bold">
        Ce cours n&apos;est pas (encore) au programme
      </h1>
      <p>Vérifiez l&apos;adresse, ou parcourez le catalogue.</p>
      <Link href="/Lesson" className="underline">
        Voir tous les cours
      </Link>
    </section>
  );
}
