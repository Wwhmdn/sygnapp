import Link from "next/link";
import { getSession } from "@/lib/session";
import type { Review } from "@/lib/types";
import { ReviewForm } from "./ReviewForm";
import { Reviews } from "./Reviews";

export async function ReviewSection({ slug, reviews }: { slug: string; reviews: Review[] }) {
  const session = await getSession();
  return (
    <>
      {session ? (
        <ReviewForm slug={slug} />
      ) : (
        <p>
          <Link href="/LogIn" className="underline">Connectez-vous</Link> pour donner votre avis.
        </p>
      )}
      <Reviews reviews={reviews} userId={session?.user.id} />
    </>
  );
}
