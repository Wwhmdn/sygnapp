import type { Review } from "@/lib/types";


export function Reviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return <p>Aucun avis pour l&apos;instant.</p>;

  return (
    <ul className="space-y-2">
      {reviews.map((r) => (
        <li key={r.id}>
          <b>{r.author}</b> · {r.rating}/5 · {r.comment}
        </li>
      ))}
    </ul>
  );
}
