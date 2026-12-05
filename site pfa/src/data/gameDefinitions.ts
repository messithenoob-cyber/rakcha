import type { GameDefinition } from '../types/domain'

export const GAME_DEFINITIONS: GameDefinition[] = [
  {
    id: 'tala3ni',
    name: 'Tala3ni',
    tagline: 'Trouve le bon proverbe ou le bon nom.',
    rules: 'Un thème apparaît. Chacun cite vite un proverbe populaire ou une personnalité qui colle au thème.',
    accent: 'coral',
  },
  {
    id: 'a9na3ni',
    name: 'A9na3ni',
    tagline: 'Convaincs la table.',
    rules: 'À tour de rôle, parle du sujet et convaincs les autres. Le groupe vote la meilleure défense.',
    accent: 'saffron',
  },
  {
    id: 't7al7iz',
    name: 'T7al7iz',
    tagline: 'Le premier qui sait marque.',
    rules: 'Une question rapide apparaît. Le premier joueur à répondre correctement gagne le point.',
    accent: 'teal',
  },
  {
    id: 'mouch-kifi',
    name: 'Mouch kifi',
    tagline: 'Même question, réponses différentes.',
    rules: 'Tout le monde répond à la même question. Deux réponses identiques font perdre 5 points à leurs auteurs.',
    accent: 'lilac',
  },
  {
    id: '3awed',
    name: '3awed',
    tagline: 'Répète, puis ajoute.',
    rules: 'Répète toute la chaîne précédente et ajoute une nouvelle réponse. Une erreur coûte une vie ou des points.',
    accent: 'coral',
  },
  {
    id: 'ey-walla-le',
    name: 'Ey walla Le',
    tagline: 'Vrai ou faux sur moi ?',
    rules: 'Un joueur raconte quelque chose sur lui. Les autres votent vrai ou faux et les bons devinent gagnent.',
    accent: 'teal',
  },
]
