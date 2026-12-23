"use client";

import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  async function signOut() {
    await authClient.signOut();
    window.location.assign("/LogIn");
  }
  return (
    <button type="button" onClick={signOut} className="text-left underline">
      Se déconnecter
    </button>
  );
}
