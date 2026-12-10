import Link from "next/link";

export default function HomePage() {
  const niveaux = [1, 2, 3, 4];
  const niveauActuel = 1;


  return (
    <div className="flex flex-col-reverse gap-6 items-center">
      {niveaux.map((niv) => {
        const debloque = niv <= niveauActuel;
        return (
          <div
            key={niv}
            className={`w-20 h-20 rounded-full flex items-center justify-center font-bold ${
              debloque
                ? 'bg-orange-400 text-white shadow-md'
                : 'bg-orange-200 text-orange-700 opacity-60'
            }`}
          >
            {debloque ? `LEVEL ${niv}` : 'vérouillé'}
          </div>
        );
      })}
    </div>
  );
}