import type { Review } from "@/lib/types";
import { deleteReview } from "./actions";


export function Reviews({ reviews, userId }: { reviews: Review[]; userId?: string }) {
  if (reviews.length === 0) return <p>Aucun avis pour l&apos;instant.</p>;

  return (
    <ul className="space-y-2">
      {reviews.map((r) => (
        <li key={r.id}>
          <b>{r.user.name}</b> · {r.rating}/5 · {r.comment}
          {r.userId === userId && (
            <form action={deleteReview.bind(null, r.id)} className="inline">
              <button type="submit" className="ml-2 text-sm text-red-600 underline">Supprimer</button>
            </form>
          )}
        </li>
      ))}
    </ul>
  );
}
