/**
 * Glossaire. Chaque mot surligné du site renvoie ici.
 * Définitions courtes, en mots simples : une idée par phrase.
 */
export type Term = {
  id: string;
  term: string;
  /** Mot étranger ou sigle : sa forme complète. */
  full?: string;
  definition: string[];
};

export const glossaire: Term[] = [
  {
    id: 'dysregulation',
    term: 'Dysrégulation émotionnelle',
    definition: [
      'Difficulté à régler la force de ses émotions.',
      'Les émotions sont trop retenues, ou elles débordent.',
      'Le surcontrôle et le manque de contrôle en sont 2 formes.',
    ],
  },
  {
    id: 'surcontrole',
    term: 'Surcontrôle',
    definition: [
      'Façon de gérer ses émotions : la personne les retient trop.',
      'Elle suit des règles strictes.',
      'Elle montre peu ce qu’elle ressent.',
    ],
  },
  {
    id: 'manque-controle',
    term: 'Manque de contrôle émotionnel',
    definition: [
      'Façon de gérer ses émotions : elles montent vite et fort.',
      'La personne a du mal à les freiner.',
      'Elle agit souvent sur le coup.',
    ],
  },
  {
    id: 'souple',
    term: 'Contrôle souple',
    definition: [
      'Retenir ses émotions quand c’est utile.',
      'Les laisser s’exprimer quand c’est possible.',
      'C’est le but, pour les 2 profils.',
    ],
  },
  {
    id: 'borderline',
    term: 'Trouble de la personnalité borderline',
    definition: [
      'Trouble durable des émotions et des relations.',
      'La personne a très peur d’être abandonnée.',
      'Ses émotions changent vite.',
      'Elle peut se faire du mal.',
    ],
  },
  {
    id: 'rodbt',
    term: 'RO-DBT',
    full: 'Radically Open Dialectical Behavior Therapy',
    definition: [
      'Thérapie créée par Thomas Lynch pour le surcontrôle.',
      'En français : thérapie comportementale dialectique radicalement ouverte.',
      'Elle aide la personne à s’ouvrir aux autres et à la nouveauté.',
    ],
  },
  {
    id: 'gpm',
    term: 'GPM',
    full: 'Good Psychiatric Management',
    definition: [
      'Méthode de soin du trouble de la personnalité borderline.',
      'En français : bonne prise en charge psychiatrique.',
      'Créée par John Gunderson, pour tous les soignants.',
    ],
  },
  {
    id: 'hypersensibilite',
    term: 'Hypersensibilité au rejet',
    definition: [
      'Très grande sensibilité aux signes de rejet.',
      'Un retard ou un mot peut être vécu comme un abandon.',
      'Pour la méthode GPM, c’est le cœur du trouble borderline.',
    ],
  },
  {
    id: 'geste',
    term: 'Geste contre soi',
    definition: [
      'Blessure faite volontairement à son propre corps.',
      'Par exemple : se couper, se brûler, avaler des médicaments.',
    ],
  },
  {
    id: 'perfectionnisme',
    term: 'Perfectionnisme',
    definition: [
      'Besoin que tout soit parfait.',
      'La moindre erreur est vécue comme un échec.',
    ],
  },
  {
    id: 'big3',
    term: 'Big 3 + 1',
    definition: [
      'Exercice de la RO-DBT : 3 gestes, plus 1.',
      'Se pencher en arrière, respirer lentement, sourire bouche fermée.',
      'Puis lever un peu les sourcils.',
    ],
  },
  {
    id: 'match',
    term: 'Match + 1',
    definition: [
      'Exercice de la RO-DBT pour créer des liens.',
      'Répondre au même niveau de confidence que l’autre.',
      'Puis ajouter un petit détail plus personnel.',
    ],
  },
  {
    id: 'plan-securite',
    term: 'Plan de sécurité',
    definition: [
      'Document écrit avec la personne, à un moment calme.',
      'Il liste les signes d’alerte, ce qui apaise, les personnes à appeler.',
      'La personne le garde sur elle.',
    ],
  },
  {
    id: 'plan-crise',
    term: 'Plan de crise',
    definition: [
      'Même principe que le plan de sécurité.',
      'Il dit aussi ce que fait l’équipe pendant une crise.',
    ],
  },
  {
    id: 'methode',
    term: 'Méthode systématisée',
    definition: [
      'Méthode qui suit des étapes fixées à l’avance.',
      'Les étapes restent les mêmes à chaque fois.',
    ],
  },
  {
    id: 'charge',
    term: 'Charge cognitive',
    definition: [
      'Quantité d’effort mental demandée en même temps.',
      'Quand elle est trop forte, les erreurs augmentent.',
    ],
  },
  {
    id: 'disease',
    term: 'Disease',
    full: 'mot anglais',
    definition: [
      'La maladie vue par le soignant.',
      'Les symptômes, le diagnostic, le traitement.',
    ],
  },
  {
    id: 'illness',
    term: 'Illness',
    full: 'mot anglais',
    definition: [
      'La maladie vécue par la personne.',
      'Ce qu’elle ressent, ce qu’elle craint, ce qu’elle comprend.',
    ],
  },
  {
    id: 'sickness',
    term: 'Sickness',
    full: 'mot anglais',
    definition: [
      'La maladie vue par les autres.',
      'Le regard des proches et de la société, le statut de malade.',
    ],
  },
];

export const glossaireParId: Record<string, Term> = Object.fromEntries(glossaire.map((t) => [t.id, t]));
