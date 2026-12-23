import "server-only";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// null si personne n'est connecté.
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// Pour les Server Actions d'administration.
export async function requireAdmin() {
  const session = await getSession();
  if (session?.user.role !== "ADMIN") throw new Error("Accès refusé");
  return session;
}

// Pour les pages d'administration, AVANT de lire les données.
export async function requireAdminPage() {
  const session = await getSession();
  if (!session) redirect("/LogIn");
  if (session.user.role !== "ADMIN") notFound();
  return session;
}
