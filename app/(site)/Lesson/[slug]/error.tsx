"use client"; // obligatoire pour une frontière d'erreur

// Erreur lisible et bouton « Réessayer ».
// Le menu reste visible : il est dans (site)/layout.tsx, au-dessus de cette frontière.
export default function LessonError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  console.error(error); // visible dans la console du navigateur

  return (
    <div role="alert" className="space-y-4 rounded border border-red-300 p-6">
      <h1 className="text-2xl font-bold">Cours indisponible</h1>
      <p>Impossible d&apos;afficher ce cours pour le moment.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded border px-3 py-1"
      >
        Réessayer
      </button>
    </div>
  );
}
