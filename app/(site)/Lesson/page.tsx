import type { Metadata } from "next";
import { Suspense } from "react";
import { CoursList } from "@/components/CoursList";

export const metadata: Metadata = { title: "Mon cours" };

// Coquille statique : le titre part tout de suite. Ce qui lit la base est sous
// <Suspense>, sinon Next.js bloque le prérendu (Cache Components).
export default function LessonPage() {
  return (
    <section className="w-full max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">Mon cours</h1>
      <Suspense fallback={<p role="status">Chargement des cours…</p>}>
        <CoursList />
      </Suspense>
    </section>
  );
}
