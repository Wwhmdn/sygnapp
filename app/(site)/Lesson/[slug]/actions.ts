"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { reviewSchema } from "@/lib/schemas";

export type ReviewState = {
  errors?: Partial<Record<"author" | "rating" | "comment", string[]>>;
  values?: { author: string; rating: string; comment: string };
  message?: string; // erreur qui ne concerne aucun champ
  ok?: boolean;
};

export async function addReview(
  slug: string,
  prevState: ReviewState,
  formData: FormData,
): Promise<ReviewState> {
  const raw = {
    author: formData.get("author"),
    rating: formData.get("rating"),
    comment: formData.get("comment"),
  };

  const values = {
    author: String(raw.author ?? ""),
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

  await db.review.create({ data: { ...result.data, coursId: cours.id } });
  revalidatePath(`/Lesson/${slug}`); // la fiche du cours à jour revient avec la réponse
  return { ok: true };
}

export async function deleteReview(reviewId: number): Promise<void> {
  await db.review.delete({ where: { id: reviewId } }); // erreur si l'id n'existe pas
  revalidatePath("/Lesson/[slug]", "page");
}