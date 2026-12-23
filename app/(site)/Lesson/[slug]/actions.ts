"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { reviewSchema } from "@/lib/schemas";
import { getSession } from "@/lib/session";

export type ReviewState = {
  errors?: Partial<Record<"rating" | "comment", string[]>>;
  values?: { rating: string; comment: string };
  message?: string; // erreur qui ne concerne aucun champ
  ok?: boolean;
};

export async function addReview(
  slug: string,
  prevState: ReviewState,
  formData: FormData,
): Promise<ReviewState> {
  const session = await getSession();
  if (!session) return { message: "Connectez-vous pour publier un avis." };

  const raw = {
    rating: formData.get("rating"),
    comment: formData.get("comment"),
  };

  const values = {
    rating: String(raw.rating ?? ""),
    comment: String(raw.comment ?? ""),
  };

  const result = reviewSchema.safeParse(raw);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  const cours =
    typeof slug === "string"
      ? await db.cours.findUnique({ where: { slug }, select: { id: true } })
      : null;
  if (!cours) return { message: "Cours introuvable.", values };

  await db.review.create({ data: { ...result.data, coursId: cours.id, userId: session.user.id } });
  revalidatePath(`/Lesson/${slug}`); // la fiche du cours à jour revient avec la réponse
  return { ok: true };
}

export async function deleteReview(reviewId: number): Promise<void> {
  const session = await getSession();
  if (!session) throw new Error("Non connecté");
  // La condition sur userId empêche de supprimer l'avis d'un autre.
  const { count } = await db.review.deleteMany({
    where: { id: reviewId, userId: session.user.id },
  });
  if (count === 0) throw new Error("Accès refusé");
  revalidatePath("/Lesson/[slug]", "page");
}
