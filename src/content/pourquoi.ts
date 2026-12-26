import type { ArtId } from '../art';

/** Volet 2 : pourquoi suivre une méthode systématisée. Présenté à l'oral. */

export const pourquoi = {
  title: 'Pourquoi suivre une méthode systématisée ?',
  lead: [
    'Une [[methode|méthode systématisée]] suit des étapes fixées à l’avance.',
    'Par exemple : un entretien en 5 temps, inspiré de la GPM.',
  ],

  tableau: {
    id: 'tableau',
    short: 'Le tableau',
    title: 'Apports et limites d’une méthode systématisée',
    columns: [
      { id: 'apporte', title: 'Ce qu’elle apporte', art: 'ico-sprout' as ArtId },
      { id: 'complique', title: 'Ce qu’elle complique', art: 'ico-warning' as ArtId },
    ],
    rows: [
      { id: 'general', title: 'En général', sub: 'Pour tous les soignants' },
      { id: 'pratique', title: 'Dans notre pratique', sub: 'Dans notre service' },
    ],
  },

  jeu: {
    id: 'jeu',
    short: 'Le jeu',
    affirmation: 'Une méthode systématisée allège la [[charge|charge cognitive]] et augmente la probabilité de réussir.',
    question: 'Une méthode aide-t-elle à réussir ?',
    kicker: 'Hypothèse',
    title: 'Le jeu des bâtonnets',
    sub: 'Pour vérifier l’hypothèse.',
    url: 'https://thot586.github.io/jeu_des_batonnets/',
  },

  conclusion: {
    id: 'conclusion',
    short: 'Conclusion',
    title: 'Conclusion',
    charge: {
      title: 'Une méthode peut alléger la charge cognitive',
      lines: ['Les étapes sont décidées à l’avance.', 'L’esprit peut garder de la place pour la personne.'],
    },
    complexite: {
      title: 'La psychiatrie est plus complexe que le jeu des bâtonnets',
      rows: [
        ['Les règles ne changent pas.', 'Chaque personne est différente.'],
        ['Tout se voit sur la table.', 'Une partie reste cachée.'],
        ['Un seul but : gagner.', 'Plusieurs buts, parfois opposés.'],
        ['Avec la méthode, le résultat est prévisible.', 'Avec la méthode, le résultat reste incertain.'],
      ] as [string, string][],
    },
    humain: {
      title: 'L’humain garde sa place dans le soin',
      lead: ['Une maladie a 3 faces.', 'La méthode aide surtout pour la première.'],
      faces: [
        {
          id: 'disease',
          word: 'Disease',
          fr: 'La maladie vue par le soignant',
          scene: { src: './img/piece-microscope.webp', alt: 'Un microscope avec une lame de verre.' },
          lines: ['Symptômes, diagnostic, traitement.', 'Ce qui s’observe et se mesure.'],
          aide: 'La méthode aide ici.',
          methode: true,
        },
        {
          id: 'illness',
          word: 'Illness',
          fr: 'La maladie vécue par la personne',
          scene: { src: './img/piece-carnet.webp', alt: 'Un carnet ouvert, avec un nuage de pluie dessiné.' },
          lines: ['Ce qu’elle ressent, ce qu’elle craint.', 'Ce qu’elle comprend de sa maladie.'],
          aide: 'L’écoute et la relation aident ici.',
          methode: false,
        },
        {
          id: 'sickness',
          word: 'Sickness',
          fr: 'La maladie vue par les autres',
          scene: { src: './img/piece-tablee.webp', alt: 'Une table et 6 chaises. 1 chaise est différente des autres.' },
          lines: ['Le regard des proches et de la société.', 'Le statut de malade, le travail, les droits.'],
          aide: 'La relation et le travail social aident ici.',
          methode: false,
        },
      ],
      source: 'D’après Marinker, 1975.',
    },
    fin: [
      'Les méthodes systématisées peuvent aider pour la partie technique.',
      'La rencontre avec la personne reste indispensable.',
    ],
  },
};
