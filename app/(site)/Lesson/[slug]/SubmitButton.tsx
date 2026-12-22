"use client";

import { useFormStatus } from "react-dom";


export function SubmitButton() {
  const { pending } = useFormStatus(); // true pendant l'envoi

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded border px-4 py-2 disabled:opacity-50"
    >
      {pending ? "Envoi…" : "Publier"}
    </button>
  );
}
