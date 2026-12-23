import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCoursBySlug } from "@/lib/data";
import { Suspense } from "react";
import { ReviewSection } from "./ReviewSection";

type Props = { params: Promise<{ slug: string }> };

// Titre de l'onglet = le mot du cours.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cours = await getCoursBySlug(slug);
  if (!cours) return { title: "Cours introuvable" };
  return { title: cours.mot };
}

// La page lit la base à chaque requête (pas de cache pour l'instant).
export default async function LessonSlugPage({ params }: Props) {
  const { slug } = await params;

  const cours = await getCoursBySlug(slug);
  if (!cours) notFound(); // interrompt le rendu, affiche not-found.tsx

  return (
    <article className="w-full max-w-4xl space-y-6">
      <p>
        <Link href="/Lesson" className="underline">
          ← Tous les cours
        </Link>
      </p>

      {/* Le mot à gauche, la vidéo à droite (l'un sous l'autre sur mobile). */}
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-2">
          <p className="font-bold text-orange-500">Niveau {cours.niveau}</p>
          <h1 className="text-4xl font-bold">{cours.mot}</h1>
        </div>

        {/* key : le lecteur repart de zéro quand on change de cours */}
        <video
          key={cours.id}
          src={cours.videoUrl}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full rounded-xl bg-black"
        >
          Votre navigateur ne sait pas lire cette vidéo.
        </video>
      </div>

      <section id="avis" className="space-y-3">
        <h2 className="text-2xl font-semibold">Avis</h2>
        <Suspense fallback={<p role="status">Chargement des avis…</p>}>
          <ReviewSection slug={cours.slug} reviews={cours.reviews} />
        </Suspense>
      </section>
    </article>
  );
}
