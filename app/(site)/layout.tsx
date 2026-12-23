import Link from "next/link";
import { Suspense } from "react";
import { UserMenu } from "@/components/UserMenu";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-800">
      {/* MENU GAUCHE */}
      <aside className="w-60 bg-white border-r p-6 flex flex-col gap-5 font-bold text-orange-500">
         <Link href="/Lesson">MON COURS</Link>
        <div> MON CLASSEMENT</div>
        <Link href="/">ACCUEIL</Link>
        <Link href="/Quizz">QUIZZ</Link>
        <Link href="/Account">MON COMPTE</Link>
        <Suspense fallback={null}>
          <UserMenu />
        </Suspense>
        
      </aside>

      {/* ZONE CENTRALE (où s'affiche la page d'accueil) */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        {children}
      </main>

      {/* PANNEAU DROIT (stats) */}
      <aside className="w-64 bg-white border-l p-6 flex flex-col gap-4">
        <div className="flex justify-around text-xl font-bold">
          <span>3 activité</span>
          <span>3 vie</span>
        </div>
        <div className="bg-orange-400 text-white p-4 rounded-xl text-center text-sm">
          Niveaux restants avant le classement : 2
        </div>
        <div className="bg-orange-400 text-white p-4 rounded-xl text-center font-bold">
          Niveau 1
        </div>
      </aside>
    </div>
  );
}