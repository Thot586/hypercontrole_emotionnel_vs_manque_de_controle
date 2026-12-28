import type { ViewId } from '../routes';

type Parcours = {
  situation: string[];
  objectif: string;
  question: string;
  reponse: string[];
  source?: { id: string; label: string };
};

export const parcours = {
  reperer: {
    situation: ['R. dit « ça va » depuis plusieurs jours.', 'K. crie après un retard, puis demande de l’aide.'],
    objectif: 'Distinguer ce que l’équipe observe et ce qu’elle doit encore vérifier.',
    question: 'Un seul éclat de colère suffit-il à reconnaître le profil de K. ?',
    reponse: [
      'L’éclat décrit un moment.',
      'Le profil se discute après plusieurs jours d’observation en équipe.',
      'Repérer les réactions habituelles, les demandes d’aide et les relations.',
    ],
  },
  surcontrole: {
    situation: ['R. répond « ça va » et refuse poliment l’aide proposée.'],
    objectif: 'Formuler une question directe face à des signes de détresse.',
    question: 'R. s’isole davantage. Comment vérifier si elle pense au suicide ?',
    reponse: [
      'Poser une question directe : « Avez-vous pensé à vous suicider ? »',
      'Parler du suicide ne donne pas l’idée du suicide.',
      'La conduite à tenir figure dans « La détresse cachée ».',
    ],
    source: { id: 's-dazzi', label: 'Dazzi et coll., 2014' },
  },
  gpm: {
    situation: ['K. crie quand un soignant arrive en retard.', 'Il veut partir, puis demande de l’aide.'],
    objectif: 'Formuler une réponse calme et repérer le danger éventuel.',
    question: 'Que dire à K. pour reconnaître son émotion et comprendre la situation ?',
    reponse: [
      '« Je vois que vous êtes très en colère. Aidez-moi à comprendre. »',
      'Une phrase brève reconnaît l’émotion et invite à en parler.',
      'Vérifier le danger comme indiqué dans « Pendant une crise ».',
    ],
    source: { id: 's-charbon', label: 'Charbon et coll., 2022' },
  },
  tableau: {
    situation: ['Deux soignants reprennent un entretien avec la même trame.'],
    objectif: 'Nommer un apport de la trame et un point à ajuster.',
    question: 'Un sujet important surgit trop tôt. Comment utiliser la trame ?',
    reponse: [
      'Écouter le sujet apporté par la personne.',
      'La trame garde les étapes en mémoire.',
      'L’ordre peut s’ajuster à ce qui se passe dans l’entretien.',
    ],
  },
  jeu: {
    situation: ['Deux personnes jouent aux bâtonnets avec les mêmes règles.', 'L’une connaît déjà la méthode.'],
    objectif: 'Distinguer la prédiction du résultat et sa portée pour les soins.',
    question: 'Une victoire avec la méthode suffit-elle pour conclure sur les soins ?',
    reponse: [
      'La partie montre ce qui arrive sous des règles fixes.',
      'En psychiatrie, les informations sont partielles et les buts peuvent différer.',
      'Le jeu aide à discuter la méthode et ses limites.',
    ],
  },
  conclusion: {
    situation: ['Une même maladie a des effets sur le soin et le travail.', 'La personne peut aussi craindre le regard de ses proches.'],
    objectif: 'Distinguer ce qui se mesure, le vécu et le regard social.',
    question: 'Dans quel registre placer la crainte de perdre son emploi ?',
    reponse: [
      'La crainte ressentie appartient au vécu de la personne.',
      'Les conséquences pour son emploi relèvent de la dimension sociale.',
      'Ces deux dimensions complètent ce que le soignant mesure.',
    ],
    source: { id: 's-marinker', label: 'Marinker, 1975' },
  },
} satisfies Record<Exclude<ViewId, 'accueil' | 'glossaire'>, Parcours>;

export type PartieDeCours = keyof typeof parcours;

export function exerciceDe(partie: PartieDeCours): Parcours {
  return parcours[partie];
}
