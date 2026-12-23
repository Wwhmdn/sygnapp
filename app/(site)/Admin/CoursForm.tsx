"use client";

import { useActionState } from "react";
import { type CoursState, saveCours } from "./actions";

const fields = [
  ["mot", "Mot", "text"],
  ["slug", "Slug (URL)", "text"],
  ["niveau", "Niveau", "number"],
  ["ordre", "Ordre", "number"],
  ["videoUrl", "URL de la vidéo", "text"],
] as const;

type Defaults = { id: number; mot: string; slug: string; niveau: number; ordre: number; videoUrl: string };

export function CoursForm({ cours }: { cours?: Defaults }) {
  const [state, action, pending] = useActionState<CoursState, FormData>(saveCours.bind(null, cours?.id ?? null), {});
  return (
    <form action={action} className="w-full space-y-3">
      {fields.map(([name, label, type]) => (
        <label key={name} className="block">
          {label}
          <input name={name} type={type} required defaultValue={state.values?.[name] ?? cours?.[name]} className="w-full rounded-xl border border-orange-200 bg-white px-3 py-2 font-normal" />
        </label>
      ))}
      {state.message && <p role="alert" className="text-red-600">{state.message}</p>}
      <button type="submit" disabled={pending} className="rounded-xl bg-orange-500 px-4 py-2 font-bold text-white disabled:opacity-50">
        {cours ? "Enregistrer" : "Ajouter le cours"}
      </button>
    </form>
  );
}
