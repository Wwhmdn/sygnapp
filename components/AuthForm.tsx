"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const field = "w-full rounded-xl border border-orange-200 bg-white px-3 py-2 font-normal";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const register = mode === "register";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email"));
    const password = String(data.get("password"));
    const result = register
      ? await authClient.signUp.email({ name: String(data.get("name")), email, password })
      : await authClient.signIn.email({ email, password });

    if (result.error) {
      setError(result.error.message ?? "Une erreur est survenue.");
      setPending(false);
      return;
    }
    // Rechargement complet : le menu relit la session.
    window.location.assign("/Account");
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">{register ? "Inscription" : "Connexion"}</h1>
      {register && (
        <label className="block">
          Pseudo
          <input name="name" required minLength={2} maxLength={30} autoComplete="nickname" className={field} />
        </label>
      )}
      <label className="block">
        E-mail
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="block">
        Mot de passe
        <input name="password" type="password" required minLength={8} autoComplete={register ? "new-password" : "current-password"} className={field} />
      </label>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <button type="submit" disabled={pending} className="w-full rounded-xl bg-orange-500 px-4 py-2 font-bold text-white disabled:opacity-50">
        {pending ? "Envoi…" : register ? "Créer mon compte" : "Se connecter"}
      </button>
      <p>
        <Link href={register ? "/LogIn" : "/Registration"} className="underline">
          {register ? "J'ai déjà un compte" : "Créer un compte"}
        </Link>
      </p>
    </form>
  );
}
