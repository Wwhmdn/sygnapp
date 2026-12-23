"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { coursSchema } from "@/lib/schemas";
import { requireAdmin } from "@/lib/session";

export type CoursState = { message?: string; values?: Record<string, string> };

// id null : création ; sinon modification.
export async function saveCours(id: number | null, _prev: CoursState, formData: FormData): Promise<CoursState> {
  await requireAdmin();
  const values = Object.fromEntries(
    ["mot", "slug", "niveau", "ordre", "videoUrl"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
  const result = coursSchema.safeParse(values);
  if (!result.success) return { message: result.error.issues[0].message, values };

  const other = await db.cours.findUnique({ where: { slug: result.data.slug }, select: { id: true } });
  if (other && other.id !== id) return { message: "Ce slug existe déjà.", values };

  if (id === null) await db.cours.create({ data: result.data });
  else await db.cours.update({ where: { id }, data: result.data });

  revalidatePath("/Lesson", "layout");
  redirect("/Admin");
}

export async function deleteCours(id: number): Promise<void> {
  await requireAdmin();
  await db.cours.delete({ where: { id } });
  revalidatePath("/Admin");
  revalidatePath("/Lesson", "layout");
}
