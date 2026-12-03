// Réglages généraux du blog : modifie-les ici, ils s'appliquent partout.

export const NOM_DU_SITE = 'Être Responsable';
export const SLOGAN = 'Être humain, être responsable';
export const DESCRIPTION_DU_SITE =
  'Parler de développement durable et de RSE sans jargon, sans culpabilisation, sans posture.';
export const LIEN_PORTFOLIO = 'https://projetdd.my.canva.site/portfolio-responsable';

// Newsletter : colle entre les apostrophes l'adresse de ton formulaire Brevo
// (celle qui suit action=" dans le code HTML fourni par Brevo, elle commence par https://).
// Tant qu'elle est vide, le formulaire s'affiche mais n'envoie rien.
export const LIEN_FORMULAIRE_BREVO = '';

// Les catégories d'articles. Dans un article, écris le nom exactement comme ici.
export const CATEGORIES = [
  {
    nom: 'Comprendre',
    slug: 'comprendre',
    description: 'Les concepts et acronymes du durable, expliqués simplement.',
    teinte: 'sauge',
  },
  {
    nom: 'Agir',
    slug: 'agir',
    description: '« À mon échelle, qu’est-ce que je peux faire vraiment ? »',
    teinte: 'lin',
  },
  {
    nom: 'RSE au travail',
    slug: 'rse-au-travail',
    description: 'La responsabilité des organisations, sans greenwashing.',
    teinte: 'mousse',
  },
  {
    nom: 'Ressentir',
    slug: 'ressentir',
    description: 'Émotions, paradoxes, fatigue écologique : on en parle.',
    teinte: 'pierre',
  },
] as const;

export const NOMS_CATEGORIES = CATEGORIES.map((c) => c.nom) as unknown as [
  (typeof CATEGORIES)[number]['nom'],
  ...(typeof CATEGORIES)[number]['nom'][],
];
