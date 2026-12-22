// Squelette qui a la forme de la page (mot à gauche, vidéo à droite).
// Server Component sans donnée : il s'affiche immédiatement.
export default function LessonLoading() {
  return (
    <div
      className="grid w-full max-w-4xl items-center gap-8 md:grid-cols-2"
      aria-busy="true"
    >
      <div className="space-y-3">
        <div className="h-4 w-1/4 animate-pulse rounded bg-neutral-200" />
        <div className="h-10 w-2/3 animate-pulse rounded bg-neutral-200" />
      </div>
      <div className="aspect-video animate-pulse rounded-xl bg-neutral-200" />
    </div>
  );
}
