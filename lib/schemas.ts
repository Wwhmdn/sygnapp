import { z } from "zod";

// Exo 2 : la forme attendue d'un avis. Le schéma est la seule défense réelle :
// les attributs HTML (required, min, max, maxLength) se retirent dans les
// DevTools, et la requête peut être rejouée en cURL (exo 3).
export const reviewSchema = z.object({
  rating: z.coerce // FormData ne contient que du texte : on convertit en nombre
    .number({ error: "La note doit être un nombre." })
    .int({ error: "La note doit être un entier." })
    .min(1, { error: "Note entre 1 et 5." })
    .max(5, { error: "Note entre 1 et 5." }),
  comment: z
    .string({ error: "Le commentaire est obligatoire." })
    .trim()
    .min(10, { error: "Au moins 10 caractères." })
    .max(500, { error: "500 caractères maximum." }),
});

export type ReviewInput = z.infer<typeof reviewSchema>; // le type TypeScript, gratuit
export const coursSchema = z.object({
  mot: z.string().trim().min(1, { error: "Le mot est obligatoire." }).max(60),
  slug: z.string().trim().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, { error: "Slug : minuscules, chiffres et tirets." }),
  niveau: z.coerce.number().int().min(1, { error: "Niveau : 1 minimum." }),
  ordre: z.coerce.number().int().min(1, { error: "Ordre : 1 minimum." }),
  videoUrl: z.string().trim().regex(/^(https:\/\/|\/(?!\/))\S+$/, { error: "URL en https:// ou chemin commençant par /." }),
});
