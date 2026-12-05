# Tounsi Games — étape 1

## Approche

Application React + Vite + Tailwind en français, mobile-first, avec Firebase côté client pour Auth et Firestore realtime. Les styles utilisent des propriétés logiques et un contrôle LTR/RTL afin de rester compatibles avec les pseudos, messages et futurs contenus arabes.

## Périmètre de cette étape

- Initialisation Vite, TypeScript, Tailwind et configuration Firebase par variables `VITE_*`.
- Authentification email/mot de passe et téléphone/SMS avec collecte obligatoire d'un nom d'utilisateur unique.
- Modèle Firestore typé pour utilisateurs, noms réservés, cartes, salons, clans, batailles et scores.
- Règles Firestore et index de base.
- Fixtures d'environ dix cartes par jeu, prêtes pour un seed administrateur.

## Direction visuelle

Trois pistes courtes : carnet de jeu méditerranéen (0,06), néon arcade sombre (0,07), atelier éditorial pastel (0,05). Choix : carnet de jeu méditerranéen.

- **Mouvement** : illustration éditoriale méditerranéenne, formes découpées et cartes imprimées.
- **Principes** : lisibilité instantanée, chaleur sociale, contrastes doux, gestes tactiles évidents.
- **Couleurs** : crème papier comme surface, encre violette pour la lecture, corail et safran pour l'énergie, teal pour les validations.
- **Mise en page** : pile de cartes décalées et sections en ruban plutôt qu'une grille rigide.
- **Signatures** : motif de petits points, cartes avec coins arrondis et accent vertical coloré.
- **Interaction** : feedback bref, vocabulaire direct et actions principales accessibles au pouce.
- **Animation** : transitions de 160–220 ms, micro-rotation des cartes au survol, aucune animation nécessaire à la compréhension.
- **Typographie** : système sans-serif natif, niveaux très contrastés, nombres de score en graisse forte.
- **Essence** : le salon de jeux tunisois qui transforme une question en défi collectif. Chaleureux, vif, complice.
- **Voix** : phrases courtes et familières. Exemples : « On joue ? » et « À toi de bluffer. »
- **Signature** : une carte corail inclinée autour d'un point safran.

## Structure

- `src/context` : session Firebase et profil applicatif.
- `src/lib` : initialisation Firebase, accès Firestore et seed.
- `src/types` : contrats de données partagés.
- `src/data` : définitions des jeux et cartes initiales.
- `src/pages` / `src/components` : écrans et UI réutilisable.
- `firestore.rules` / `firestore.indexes.json` : sécurité et requêtes.
