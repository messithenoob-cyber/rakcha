# Tounsi Games — suivi

## Projet initialisé avec React, Vite, Tailwind et Firebase

- [ ] Le projet démarre avec Vite sur le port configuré et expose les routes principales dans `public/manus-routes.json`.
- [ ] Les variables Firebase publiques sont documentées dans `.env.example`.
- [ ] Le code reste minimal et n'ajoute pas de bibliothèque de routage ou d'UI superflue.

## Authentification email ou téléphone et nom d'utilisateur unique

- [ ] L'utilisateur peut créer un compte ou se connecter par email et mot de passe.
- [ ] L'utilisateur peut demander un code SMS avec son numéro de téléphone puis le vérifier via Firebase Auth.
- [ ] Après authentification, un nom d'utilisateur obligatoire et unique est demandé et réservé dans Firestore.
- [ ] La session est réhydratée via `onAuthStateChanged` et la déconnexion est disponible.

## Modèle Firestore, règles et cartes initiales

- [ ] Les types couvrent utilisateurs, noms réservés, cartes, salons, clans, batailles et scores.
- [ ] Les règles limitent les profils aux propriétaires, les noms à une réservation atomique, les cartes aux administrateurs et les espaces multijoueurs aux membres.
- [ ] Les index nécessaires aux futurs classements, clans et salons sont présents.
- [ ] Environ dix cartes d'exemple par jeu sont stockées dans une fixture seedable.

## Étapes suivantes

- [ ] Page d'accueil avec les six jeux et leurs règles.
- [ ] Partie, minuteur de 60 secondes et synchronisation realtime.
- [ ] Salons, invitations, clans, batailles et classements.
