import type { ArtId } from '../art';

/** Volet 2 : pourquoi suivre une méthode systématisée. Présenté à l'oral. */

export const pourquoi = {
  title: 'Pourquoi suivre une méthode systématisée ?',
  lead: [
    'Une [[methode|méthode systématisée]] suit des étapes fixées à l’avance.',
    'Par exemple : l’entretien en 5 temps de la méthode GPM.',
  ],

  tableau: {
    id: 'tableau',
    short: 'Le tableau',
    title: 'Apports et limites d’une méthode systématisée',
    hint: ['Écrivez une idée par ligne.', 'Le tableau s’agrandit tout seul.'],
    columns: [
      { id: 'apporte', title: 'Ce qu’elle apporte', art: 'ico-sprout' as ArtId },
      { id: 'complique', title: 'Ce qu’elle complique', art: 'ico-puzzle' as ArtId },
    ],
    rows: [
      { id: 'general', title: 'En général', sub: 'Pour tous les soignants, partout' },
      { id: 'pratique', title: 'Dans notre pratique', sub: 'Dans notre service, avec nos patients' },
    ],
  },

  jeu: {
    id: 'jeu',
    short: 'Le jeu',
    affirmation: 'Une méthode systématisée allège la [[charge|charge cognitive]] et augmente la probabilité de réussir.',
    title: 'Le jeu des bâtonnets',
    url: 'https://thot586.github.io/jeu_des_batonnets/',
  },

  conclusion: {
    id: 'conclusion',
    short: 'Conclusion',
    title: 'Conclusion',
    charge: {
      title: 'Une méthode allège la charge cognitive',
      lines: ['Les étapes sont décidées à l’avance.', 'L’esprit garde de la place pour la personne en face.'],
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
          art: 'ico-clipboard' as ArtId,
          lines: ['Symptômes, diagnostic, traitement.', 'Ce qui s’observe et se mesure.'],
          aide: 'La méthode aide ici.',
          methode: true,
        },
        {
          id: 'illness',
          word: 'Illness',
          fr: 'La maladie vécue par la personne',
          art: 'ico-heart' as ArtId,
          lines: ['Ce qu’elle ressent, ce qu’elle craint.', 'Ce qu’elle comprend de sa maladie.'],
          aide: 'L’écoute et la relation aident ici.',
          methode: false,
        },
        {
          id: 'sickness',
          word: 'Sickness',
          fr: 'La maladie vue par les autres',
          art: 'ico-team' as ArtId,
          lines: ['Le regard des proches et de la société.', 'Le statut de malade, le travail, les droits.'],
          aide: 'La relation et le travail social aident ici.',
          methode: false,
        },
      ],
      source: 'D’après Marinker, 1975.',
    },
    fin: [
      'Les méthodes systématisées aident dans la partie technique du soin.',
      'La rencontre avec la personne reste indispensable.',
    ],
  },
};
