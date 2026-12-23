# SygnApp

Application d'apprentissage de la langue des signes. Projet de cours Next.js, BUT MMI 3.

Lien : https://sygnapp.vercel.app

## Comptes de test

| Rôle        | E-mail           | Mot de passe |
|-------------|------------------|--------------|
| Admin       | miya09@gmail.com | miya1234     |
| Utilisateur | test@test.fr     | test1234     |

## État d'avancement

### Ce qui marche

- Inscription, connexion et déconnexion (Better Auth)
- Liste des cours par niveau (`/Lesson`)
- Fiche d'un cours avec vidéo (`/Lesson/[slug]`) et 404 pour un slug inconnu
- Avis réservés aux connectés, chacun ne peut supprimer que les siens
- Administration des cours (`/Admin`) : créer, lire, modifier, supprimer, réservée au rôle `ADMIN`

### Ce qui manque

- Quiz
- Classement