import type { Part, SceneData } from './types';

const portraits = {
  mmeR: { src: './img/portrait-mme-r.webp', alt: 'Portrait de Mme R.' },
  mK: { src: './img/portrait-m-k.webp', alt: 'Portrait de M. K.' },
} satisfies Record<string, SceneData>;

/**
 * Volet 1 : comment accompagner.
 * 3 parties : repérer le profil, surcontrôle, manque de contrôle émotionnel.
 * Mme R. et M. K. sont des cas fictifs, suivis dans tout le guide.
 */

export const parties: Part[] = [
  {
    id: 'reperer',
    num: 1,
    tone: 'neutral',
    title: 'Repérer le profil',
    short: 'Repérer le profil',
    art: 'ico-loupe',
    lead: [
      'Un modèle décrit 2 profils opposés face aux émotions.',
      'Chaque profil demande une aide différente.',
    ],
    intro: [{ kind: 'cases' }],
    sections: [
      {
        id: 'signes',
        title: 'Les signes à observer',
        summary: 'Ce que la personne montre, dit, et fait ressentir à l’équipe.',
        blocks: [
          {
            kind: 'compare',
            rows: [
              {
                label: 'Les émotions',
                oc: ['Peu visibles.', 'Le visage reste neutre, même dans la peine.'],
                uc: ['Très visibles.', 'Elles montent vite et fort.'],
              },
              {
                label: 'Les paroles',
                oc: ['« Ça va. »', '« Je vais me débrouiller. »'],
                uc: ['« Personne ne m’aide. »', '« Je n’en peux plus. »'],
              },
              {
                label: 'Les règles',
                oc: ['Elle suit les règles exactement.', 'Elle aime l’ordre et le détail.'],
                uc: ['Elle agit sur le coup.', 'Elle dépasse souvent les règles.'],
              },
              {
                label: 'Les relations',
                oc: ['Elle reste à distance.', 'Elle demande rarement de l’aide.'],
                uc: ['Ses relations sont intenses.', 'Elle a très peur d’être abandonnée.'],
              },
              {
                label: 'Ce que ressent l’équipe',
                oc: ['Peu d’inquiétude.', 'La personne passe inaperçue.'],
                uc: ['Beaucoup d’inquiétude et de fatigue.', 'L’équipe se divise parfois.'],
              },
              {
                label: 'Le risque',
                oc: ['Une souffrance cachée.', 'Des [[geste|gestes contre soi]], souvent en secret.', 'Un risque de suicide, parfois peu visible.'],
                uc: ['Des [[geste|gestes contre soi]], souvent visibles.', 'Souvent juste après un rejet.', 'Un risque de suicide élevé.'],
              },
            ],
          },
          {
            kind: 'cards',
            cards: [
              {
                title: 'Le surcontrôle est fréquent dans',
                lines: [
                  'L’anorexie mentale.',
                  'La dépression qui dure.',
                  'Le trouble de la personnalité obsessionnelle.',
                ],
              },
              {
                title: 'Le manque de contrôle est fréquent dans',
                lines: ['Le [[borderline|trouble de la personnalité borderline]].', 'Certaines addictions.'],
              },
            ],
          },
        ],
      },
      {
        id: 'effets',
        title: 'Ce qui aide l’un peut nuire à l’autre',
        summary: 'Le même geste n’a pas le même effet sur les 2 profils.',
        blocks: [
          {
            kind: 'text',
            lines: [
              'Les 2 profils partent de points opposés.',
              'En surcontrôle, la personne retient trop ses émotions.',
              'Elle vit souvent isolée, attachée à ses règles et à ses habitudes.',
              'En manque de contrôle, ses émotions montent vite et débordent.',
              'Elle agit souvent sur le coup.',
              'Chaque geste de l’équipe se choisit donc selon le profil.',
              'Ces repères restent des pistes, à ajuster à la personne.',
            ],
          },
          {
            kind: 'effects',
            title: 'Le cadre et les règles',
            rows: [
              {
                gesture: 'Poser un cadre strict, avec des règles précises',
                oc: [
                  'nuit',
                  'Elle suit déjà trop de règles.',
                  'Le cadre la rend encore plus rigide.',
                  '**Ce qui aide :** assouplir une règle à la fois, avec elle.',
                ],
                uc: ['aide', 'Un cadre clair et stable l’aide à se calmer.', 'Elle sait à quoi s’attendre, et l’angoisse baisse.'],
              },
              {
                gesture: 'Annoncer à l’avance le programme et les changements',
                oc: ['prudence', 'Utile au début : l’imprévu l’inquiète.', 'Ensuite, introduire peu à peu de petits imprévus.'],
                uc: ['aide', 'Un changement annoncé limite le sentiment d’abandon.', 'C’est vrai aussi pour les absences des soignants.'],
              },
              {
                gesture: 'Rappeler les conséquences d’un comportement',
                oc: ['prudence', 'Elle se juge déjà très sévèrement.', 'Une remarque brève et calme suffit.'],
                uc: ['aide', 'Des conséquences connues de tous peuvent l’aider à changer.', 'Elles ne servent pas à punir.'],
              },
            ],
          },
          {
            kind: 'effects',
            title: 'Les émotions',
            rows: [
              {
                gesture: 'Inviter la personne à dire ce qu’elle ressent',
                oc: ['aide', 'Elle montre peu ses émotions.', 'Les dire peut l’aider à créer des liens.', 'Proposer sans insister, à petites doses.'],
                uc: [
                  'prudence',
                  'En pleine crise, en parler longtemps peut attiser l’émotion.',
                  'Nommer l’émotion en 1 phrase, puis chercher une solution.',
                ],
              },
              {
                gesture: 'Apprendre à garder le contrôle de ses émotions',
                oc: ['nuit', 'Elle se contrôle déjà trop.', '**Ce qui aide :** apprendre à relâcher et à exprimer.'],
                uc: ['aide', 'Apprendre à freiner l’émotion est l’objectif principal.'],
              },
              {
                gesture: 'Montrer ses propres émotions de soignant',
                oc: ['aide', 'Un soignant expressif l’autorise à l’être aussi.', 'Un sourire, une surprise, un rire partagé.'],
                uc: ['prudence', 'Une émotion forte du soignant peut faire monter la sienne.', 'Rester calme, posé et chaleureux.'],
              },
              {
                gesture: 'Laisser un silence après une question',
                oc: ['aide', 'Elle a besoin de temps pour répondre.', 'Le silence lui laisse cette place.'],
                uc: ['prudence', 'Un long silence peut être vécu comme un rejet.', 'Rester actif : relancer, montrer son intérêt.'],
              },
            ],
          },
          {
            kind: 'effects',
            title: 'Le lien et la présence',
            rows: [
              {
                gesture: 'Laisser la personne seule pour qu’elle se calme',
                oc: ['prudence', 'Un peu d’espace l’aide sur le moment.', 'Revenir ensuite vers elle : l’isolement entretient le surcontrôle.'],
                uc: [
                  'nuit',
                  'Seule, sa détresse monte.',
                  'Le sentiment d’abandon peut déclencher la crise.',
                  '**Ce qui aide :** rester présent et calme près d’elle.',
                ],
              },
              {
                gesture: 'Attendre qu’elle demande de l’aide',
                oc: ['nuit', 'Elle demande rarement de l’aide.', '**Ce qui aide :** aller vers elle, régulièrement.'],
                uc: ['prudence', 'Elle demande souvent.', 'Des temps d’échange prévus et réguliers la rassurent.'],
              },
              {
                gesture: 'Plaisanter, taquiner avec bienveillance',
                oc: ['aide', 'L’humour doux l’aide à se détendre.', 'Il l’aide aussi à rire d’elle-même.'],
                uc: ['prudence', 'Elle peut se sentir moquée.', 'Plaisanter seulement quand le lien est solide.'],
              },
            ],
          },
          {
            kind: 'effects',
            title: 'Le corps et les activités',
            rows: [
              {
                gesture: 'Proposer de la nouveauté et du jeu',
                oc: ['aide', 'Sortir des routines est l’objectif principal.', 'Un jeu, un trajet différent, un plat nouveau.'],
                uc: ['prudence', 'Utile plus tard, quand le cadre tient.'],
              },
              {
                gesture: 'Proposer un sport intense ou une compétition',
                oc: ['prudence', 'Elle risque de s’y épuiser, par [[perfectionnisme]].', 'Le jeu et la détente l’aident davantage.'],
                uc: ['aide', 'Un effort physique intense peut faire baisser une émotion forte.', 'Vérifier d’abord que sa santé le permet.'],
              },
              {
                gesture: 'Proposer de détendre le corps',
                oc: ['aide', 'Un corps détendu rend le contact plus facile.', 'Le [[big3|Big 3 + 1]] sert à cela.'],
                uc: ['aide', 'Respirer lentement peut aussi aider l’émotion à redescendre.'],
              },
            ],
          },
          {
            kind: 'effects',
            title: 'Les félicitations et les erreurs',
            rows: [
              {
                gesture: 'Féliciter un résultat parfait',
                oc: ['nuit', 'Cela renforce le [[perfectionnisme]].', '**Ce qui aide :** féliciter l’essai, même imparfait.'],
                uc: ['aide', 'Cela encourage les progrès.'],
              },
              {
                gesture: 'Montrer que l’erreur est permise',
                oc: ['aide', 'Elle vit l’erreur comme un échec grave.', 'Un soignant qui reconnaît ses erreurs la rassure.'],
                uc: ['aide', 'Reconnaître ses propres erreurs renforce le lien.'],
              },
              {
                gesture: 'Corriger la personne devant le groupe',
                oc: ['nuit', 'La honte la fait se fermer.', '**Ce qui aide :** en parler seul à seul, en peu de mots.'],
                uc: ['nuit', 'Elle peut le vivre comme une humiliation.', '**Ce qui aide :** en parler seul à seul, en peu de mots.'],
              },
            ],
          },
          {
            kind: 'effects',
            title: 'Quand la tension monte',
            rows: [
              {
                gesture: 'Insister pour qu’elle parle tout de suite',
                oc: ['nuit', 'Sous la pression, elle se ferme davantage.', '**Ce qui aide :** baisser la pression, puis revenir plus tard.'],
                uc: ['prudence', 'Utile une fois l’émotion redescendue.', 'Avant, l’aider d’abord à se calmer.'],
              },
              {
                gesture: 'Rassurer longuement, avec beaucoup de mots',
                oc: ['prudence', 'Trop de mots la mettent sous pression.', 'Peu de mots, une voix calme, une posture détendue.'],
                uc: ['prudence', 'Rassurer apaise un moment.', 'Reconnaître l’émotion, puis chercher une solution concrète, aide davantage.'],
              },
              {
                gesture: 'Ignorer un comportement de crise',
                oc: ['nuit', 'Sa détresse est discrète.', 'Sans attention, elle passe inaperçue.'],
                uc: ['nuit', 'Sans réponse, la détresse peut monter d’un cran.', '**Ce qui aide :** répondre avec calme, toujours de la même façon.'],
              },
            ],
          },
          {
            kind: 'cards',
            title: 'Ce qui aide les 2 profils',
            cards: [
              { title: 'Une équipe cohérente', lines: ['Les mêmes réponses, d’un soignant à l’autre.', 'La personne sait à quoi s’attendre.'] },
              { title: 'Reconnaître ce qu’elle vit', lines: ['Dire ce que vous percevez, sans juger.', 'Ensuite seulement, proposer une solution.'] },
              { title: 'Expliquer', lines: ['Dire ce qui se passe, et pourquoi.', 'Décrire son profil avec des mots simples.'] },
              { title: 'Viser la vie quotidienne', lines: ['Le travail, les loisirs, les liens.', 'Ces progrès demandent souvent du temps.'] },
            ],
          },
          {
            kind: 'note',
            tone: 'alerte',
            lines: [
              '**Erreur possible :** traiter un surcontrôle comme un manque de contrôle.',
              'Par exemple, ajouter des règles à une personne déjà rigide.',
              '**L’erreur inverse :** traiter un manque de contrôle comme un surcontrôle.',
              'Par exemple, retirer le cadre pour aider la personne à se détendre.',
            ],
          },
        ],
      },
      {
        id: 'doute',
        title: 'Si vous hésitez',
        summary: 'Le profil se juge sur plusieurs jours, avec toute l’équipe.',
        blocks: [
          {
            kind: 'text',
            lines: [
              'Le surcontrôle et le manque de contrôle ne sont pas des diagnostics.',
              'Ce sont 2 façons de gérer ses émotions.',
              'Une personne en surcontrôle peut exploser une fois.',
              'Parfois après des mois de retenue.',
              'Une crise isolée ne suffit pas pour conclure.',
            ],
          },
          {
            kind: 'list',
            title: 'Questions à vous poser en équipe',
            items: [
              'Comment est la personne la plupart du temps ?',
              'Que disent ses proches de son caractère ?',
              'Que ressent l’équipe face à elle ?',
              'Demande-t-elle de l’aide, ou faut-il aller vers elle ?',
            ],
          },
          {
            kind: 'text',
            lines: ['Le médecin et le psychologue confirment le profil avec l’équipe.'],
          },
        ],
      },
      {
        id: 'transmettre',
        title: 'Transmettre à l’équipe',
        summary: 'Ce que l’équipe a besoin de savoir. Exemples pour Mme R. et M. K.',
        art: 'ico-team',
        blocks: [
          {
            kind: 'list',
            title: 'Ce qui facilite la transmission',
            items: [
              'Des faits : ce que la personne a dit, fait, montré.',
              'Le profil observé : surcontrôle ou manque de contrôle.',
              'Ce qui a été proposé, et la réaction de la personne.',
              'La prochaine étape prévue.',
              'Toute parole de mort et tout geste contre soi.',
            ],
          },
          {
            kind: 'example',
            title: 'Exemple pour Mme R.',
            lines: [
              'Dit que tout va bien. A mangé seule. N’est pas venue à l’atelier.',
              'Idées de mort : question posée, elle dit non.',
              'Petit défi proposé : choisir sa place à table.',
              'L’a fait, puis a souri.',
              'Suite : l’inviter à l’atelier cuisine de mardi.',
            ],
          },
          {
            kind: 'example',
            title: 'Exemple pour M. K.',
            lines: [
              'A crié et menacé de partir après un appel de sa compagne.',
              'Crise retracée avec lui : il s’est senti abandonné.',
              'Apaisé en 20 minutes, sans médicament.',
              'Idées de mort recherchées : aucune. Médecin prévenu.',
              'Suite : mettre à jour son [[plan-crise|plan de crise]] demain.',
            ],
          },
          {
            kind: 'note',
            tone: 'info',
            lines: [
              'Les jugements comme « manipulateur » ou « il cherche l’attention » divisent l’équipe.',
              'Ils abîment aussi le soin.',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'surcontrole',
    num: 2,
    tone: 'oc',
    title: 'Surcontrôle : aider la personne à s’assouplir',
    short: 'Surcontrôle',
    scene: portraits.mmeR,
    lead: [
      'La personne retient ses émotions et suit des règles strictes.',
      'Objectif : plus de souplesse et plus de liens avec les autres.',
      'Ces outils viennent de la [[rodbt|RO-DBT]].',
      'Cette thérapie est encore peu étudiée.',
    ],
    sections: [
      {
        id: 'detresse',
        title: 'La détresse cachée',
        summary: 'Le « ça va » cache parfois un danger. Poser la question directement.',
        art: 'ico-shield',
        toujoursOuverte: true,
        blocks: [
          {
            kind: 'list',
            title: 'Signes silencieux',
            items: [
              'Elle s’isole davantage.',
              'Elle veut tout faire encore plus parfaitement.',
              'Elle range ou donne ses affaires.',
              'Elle dit « tout est réglé ».',
              'Elle refuse poliment toute aide.',
              'Elle mange moins ou maigrit.',
            ],
          },
          {
            kind: 'text',
            lines: ['Poser la question directement.', 'Parler du suicide ne donne pas l’idée du suicide.'],
          },
          {
            kind: 'say',
            say: [
              '« Certaines personnes se font du mal en cachette. Cela vous arrive-t-il ? »',
              '« Avez-vous pensé à vous suicider ? »',
            ],
            avoid: ['« Vous n’allez pas faire de bêtise ? »'],
          },
          {
            kind: 'list',
            title: 'Si la réponse est oui',
            items: [
              'Rester avec la personne.',
              'Prévenir le médecin tout de suite.',
              'Mettre à distance ce qui peut la blesser.',
              'Danger immédiat : appeler le 15.',
            ],
          },
          {
            kind: 'steps',
            title: 'Le plan de sécurité, écrit au calme avec elle',
            steps: [
              { title: 'Les signes d’alerte', lines: ['Ce qui annonce que ça va mal.'] },
              { title: 'Ce qui l’apaise', lines: ['Ce qu’elle peut faire seule, tout de suite.'] },
              { title: 'Une personne à appeler', lines: ['Avec son numéro, vérifié.'] },
              {
                title: 'Une phrase prête',
                lines: ['Demander de l’aide est très dur pour elle.', 'Une phrase écrite à l’avance l’aide.'],
                say: '« Je ne vais pas bien. J’ai besoin de parler. »',
              },
              { title: 'Les secours', lines: ['Le 3114, à toute heure.', 'Danger immédiat : le 15.'] },
              { title: 'Mettre le danger à distance', lines: ['Ranger ou retirer ce qui peut la blesser.'] },
              { title: 'Une date pour relire le plan', lines: ['Fixée avec elle.'] },
            ],
          },
        ],
      },
      {
        id: 'attitude-surcontrole',
        title: 'Votre attitude',
        summary: 'Ce qui aide la personne à s’ouvrir, et les phrases à dire.',
        art: 'ico-bubbles',
        blocks: [
          {
            kind: 'list',
            title: 'Ce qui aide',
            items: [
              'Montrer de la chaleur avant de demander un effort.',
              'Poser des questions au lieu de deviner.',
              'Laisser des silences. La personne a besoin de temps.',
              'Féliciter l’essai, même si le résultat est imparfait.',
              'Reconnaître ses propres erreurs, simplement.',
            ],
          },
          {
            kind: 'say',
            say: [
              '« Vous dites que ça va. Votre visage semble fermé. Je me trompe peut-être ? »',
              '« Qu’est-ce qui a été le plus dur aujourd’hui ? »',
              '« Merci d’avoir essayé. »',
              '« Je me suis trompé tout à l’heure. »',
            ],
            avoid: [
              '« Lâchez prise. »',
              '« Exprimez vos émotions. »',
              '« Je vois bien que vous n’allez pas bien. »',
              '« Parfait, comme d’habitude ! »',
            ],
          },
          {
            kind: 'steps',
            title: 'Si la personne se ferme : relâcher, puis revenir',
            steps: [
              {
                title: 'Vous posez une question directe',
                lines: ['Vous regardez la personne.', 'Vous attendez sa réponse.'],
              },
              {
                title: 'Elle se fige ou se tait : relâcher',
                lines: [
                  'Se pencher un peu en arrière.',
                  'Regarder ailleurs quelques secondes.',
                  'Parler d’autre chose.',
                ],
              },
              {
                title: 'Revenir plus tard',
                lines: [
                  'Reprendre la question, doucement.',
                  'Garder le sujet en tête.',
                  'Une question sur le suicide ne se reporte pas.',
                ],
                say: '« Je vous laisse y penser. J’y reviens tout à l’heure. »',
              },
            ],
          },
        ],
      },
      {
        id: 'exercices',
        title: '4 exercices à faire avec la personne',
        summary: 'D’abord avec vous, puis seule. Chacun prend quelques minutes.',
        art: 'ico-sprout',
        blocks: [
          {
            kind: 'exercises',
            items: [
              {
                id: 'big3',
                title: 'Big 3 + 1 : détendre le corps',
                video: {
                  src: './video/big3.mp4',
                  poster: './video/big3-affiche.jpg',
                  portrait: { src: './video/big3-portrait.mp4', poster: './video/big3-portrait-affiche.jpg' },
                  title: 'Big 3 + 1 : détendre le corps, pas à pas',
                  steps: [
                    {
                      t: 0,
                      label: 'Début',
                      title: 'Big 3 + 1 : détendre le corps',
                      lines: ['4 gestes, avant un moment difficile.', 'Mme R. est un cas fictif.'],
                    },
                    {
                      t: 6.5,
                      label: 'Avant',
                      title: 'Avant le repas en groupe',
                      lines: [
                        'Midi. Mme R. va déjeuner en groupe.',
                        'Son corps se crispe : dos raide, visage fermé.',
                        'Le soignant s’assoit en face d’elle.',
                        'Le soignant propose de faire les 4 gestes ensemble.',
                        'Mme R. est d’accord.',
                      ],
                    },
                    {
                      t: 28.5,
                      label: '1 Se pencher',
                      title: 'Se pencher un peu en arrière',
                      lines: [
                        'Le soignant se penche en arrière.',
                        'Mme R. fait comme lui.',
                        'Le dos s’appuie contre le dossier.',
                        'Le corps sort de la position d’alerte.',
                      ],
                    },
                    {
                      t: 42.9,
                      label: '2 Respirer',
                      title: 'Respirer lentement',
                      lines: [
                        'Les 2 respirent au même rythme.',
                        'Inspirer lentement par le nez.',
                        'Souffler, encore plus lentement.',
                        'Le cœur ralentit, les épaules descendent.',
                      ],
                    },
                    {
                      t: 60.3,
                      label: '3 Sourire',
                      title: 'Sourire, bouche fermée',
                      lines: [
                        'Le soignant sourit le premier.',
                        'Mme R. lui rend un petit sourire, lèvres fermées.',
                        'Le visage se détend, et l’autre le voit.',
                      ],
                    },
                    {
                      t: 73.5,
                      label: '+1 Sourcils',
                      title: 'Lever les sourcils, un court instant',
                      lines: [
                        'Le soignant lève les sourcils.',
                        'Mme R. fait le même geste.',
                        'Ce geste dit bonjour, sans un mot.',
                      ],
                    },
                    {
                      t: 88.1,
                      label: 'Après',
                      title: 'À table',
                      lines: [
                        'Mme R. rejoint le groupe, plus détendue.',
                        'Elle sourit et lève les sourcils pour dire bonjour.',
                        'Les autres lui répondent plus facilement.',
                        'Les 4 gestes ont pris moins d’une minute.',
                      ],
                    },
                    {
                      t: 103.3,
                      label: 'Conclusion',
                      title: 'Un corps détendu rend le contact plus facile',
                      lines: ['Avant un moment difficile, 4 gestes faits ensemble.', 'Ensuite, Mme R. peut les faire seule.'],
                    },
                  ],
                },
                frames: [
                  {
                    scene: {
                      src: './img/geste-pencher.webp',
                      alt: 'Mme R. s’appuie au dossier, les mains ouvertes. Elle se détend.',
                    },
                    caption: 'Se pencher un peu en arrière.',
                  },
                  {
                    scene: {
                      src: './img/geste-respirer.webp',
                      alt: 'Les yeux fermés, une main sur le ventre, Mme R. souffle. Elle s’apaise.',
                    },
                    caption: 'Respirer lentement, profondément.',
                  },
                  {
                    scene: {
                      src: './img/geste-sourire.webp',
                      alt: 'Mme R. sourit, bouche fermée. Son visage est détendu.',
                    },
                    caption: 'Sourire bouche fermée.',
                  },
                  {
                    scene: {
                      src: './img/geste-sourcils.webp',
                      alt: 'Mme R. lève un peu les sourcils. Contente, elle dit bonjour sans un mot.',
                    },
                    caption: 'Lever un peu les sourcils.',
                  },
                ],
                when: 'Avant un repas en groupe, un entretien ou une visite.',
                how: [
                  'Faire les 4 gestes dans l’ordre.',
                  'Un corps détendu peut rendre le contact plus facile.',
                  'Les autres peuvent se sentir aussi plus à l’aise.',
                ],
                example: ['« Avant d’entrer dans la salle, faites les 4 gestes avec moi. »'],
              },
              {
                id: 'match',
                title: 'Match + 1 : partager un peu plus',
                art: 'ico-speech',
                when: 'Pendant une conversation, en atelier ou en groupe.',
                how: [
                  'Écouter ce que l’autre dit de lui.',
                  'Répondre avec une information du même niveau.',
                  'Ajouter un petit détail plus personnel.',
                ],
                example: [
                  'Un patient : « J’ai passé un week-end calme. »',
                  'Mme R. : « Moi aussi. J’ai lu un roman. J’ai même pleuré à la fin. »',
                ],
              },
              {
                id: 'inconfort',
                title: 'La question de l’inconfort',
                art: 'ico-question',
                when: 'La personne se sent gênée, vexée ou critiquée.',
                how: [
                  'Ne pas se défendre tout de suite.',
                  'Se demander : « Qu’est-ce que j’ai à apprendre ici ? »',
                  'Noter ses idées dans un carnet.',
                  'Ne pas chercher la bonne réponse.',
                ],
                example: [
                  'Un soignant dit à Mme R. qu’elle semble tendue.',
                  'Mme R. note : « Pourquoi cette remarque me vexe-t-elle autant ? »',
                ],
              },
              {
                id: 'defi',
                title: 'Le petit défi',
                scene: {
                  src: './img/defi-bonjour.webp',
                  alt: 'Mme R. lève la main et dit bonjour la première. Le soignant sourit et la salue aussi.',
                  legende: 'Dire bonjour en premier.',
                },
                when: 'Chaque jour, une fois.',
                how: [
                  'Choisir une petite action nouvelle et sans danger.',
                  'Avant : écrire ce qu’elle craint.',
                  'Après : écrire ce qui s’est vraiment passé.',
                ],
                example: ['Mme R. craint d’être regardée si elle change de place.', 'Après : personne n’a rien remarqué.'],
                ideas: [
                  'Changer de place à table.',
                  'Prendre un autre chemin.',
                  'Dire bonjour en premier.',
                  'Goûter un plat inconnu.',
                ],
              },
            ],
          },
          {
            kind: 'note',
            tone: 'info',
            lines: ['Ces exercices ne sont pas des examens.', 'Un essai imparfait mérite aussi d’être félicité.'],
          },
        ],
      },
      {
        id: 'metiers-surcontrole',
        title: 'Dans les activités du service',
        summary: 'Ce que chaque métier peut proposer à la personne.',
        art: 'ico-team',
        blocks: [
          {
            kind: 'cards',
            cards: [
              {
                title: 'Infirmier',
                lines: [
                  'Le Big 3 + 1 avant un moment difficile.',
                  'Relire avec elle le carnet de la question de l’inconfort.',
                  'Mettre à jour le [[plan-securite|plan de sécurité]].',
                ],
              },
              {
                title: 'Aide-soignant',
                lines: [
                  'Un accueil chaleureux, chaque jour.',
                  'Un petit défi proposé dans le quotidien.',
                  'Signaler un repli ou un repas sauté.',
                  'Signaler tout de suite une parole de mort.',
                ],
              },
              {
                title: 'Ergothérapeute',
                lines: [
                  'Cuisiner sans suivre la recette exactement.',
                  'Bricoler sans modèle.',
                  'Des activités où l’erreur est prévue.',
                ],
              },
              {
                title: 'Psychomotricien',
                lines: [
                  'Travailler la posture, la respiration et le visage.',
                  'Inventer des mouvements.',
                  'Des jeux d’expression.',
                ],
              },
              {
                title: 'Éducateur',
                lines: ['Glisser un petit imprévu dans les sorties.', 'Jouer pour le plaisir, sans compter les points.'],
              },
              {
                title: 'Psychologue',
                lines: ['Travail sur le [[perfectionnisme]].', 'Entraînement au Match + 1 en groupe.'],
              },
              {
                title: 'Médecin',
                lines: ['Repérer le profil.', 'Évaluer le risque.', 'Coordonner l’équipe.'],
              },
            ],
          },
          {
            kind: 'list',
            title: 'Questions après chaque activité',
            items: ['« Qu’aviez-vous prévu ? »', '« Que s’est-il vraiment passé ? »', '« Qu’en retenez-vous ? »'],
          },
        ],
      },
    ],
  },

  {
    id: 'gpm',
    num: 3,
    tone: 'uc',
    title: 'Manque de contrôle émotionnel : la méthode GPM',
    short: 'Manque de contrôle',
    scene: portraits.mK,
    lead: [
      'Les émotions montent vite et fort.',
      'La personne a très peur d’être rejetée.',
      'La méthode [[gpm|GPM]] est faite pour le [[borderline|trouble borderline]].',
      'Elle guide toute l’équipe, sans formation longue.',
    ],
    intro: [{ kind: 'figure99' }],
    sections: [
      {
        id: 'crise',
        title: 'Pendant une crise',
        summary: 'Les gestes dans l’ordre, et ce qui aggrave la crise.',
        art: 'ico-warning',
        toujoursOuverte: true,
        blocks: [
          {
            kind: 'steps',
            steps: [
              {
                title: 'Rester calme',
                lines: ['Parler lentement, à voix basse.', 'Garder une distance sûre.'],
              },
              {
                title: 'Vérifier le danger',
                lines: [
                  'Blessure grave ou médicaments avalés : appeler le 15.',
                  'Idées de mort ? Projet précis ? Moyens à portée ?',
                  'Alcool ou drogue ? Perte récente ?',
                  'Au moindre doute : prévenir le médecin tout de suite.',
                  'Retirer ce qui peut blesser. Rester avec la personne.',
                ],
              },
              {
                title: 'Nommer l’émotion',
                lines: ['Montrer que vous restez.'],
                say: '« Vous êtes très en colère. Je reste là. »',
              },
              {
                title: 'Chercher le déclencheur',
                lines: ['Le plus souvent, un rejet réel ou ressenti.'],
                say: '« Que s’est-il passé juste avant ? »',
              },
              {
                title: 'Reprendre à froid',
                lines: [
                  'Le lendemain, retracer la crise avec la personne.',
                  'Mettre à jour le [[plan-crise|plan de crise]] ensemble.',
                ],
              },
            ],
          },
          {
            kind: 'list',
            title: 'À éviter',
            items: [
              'Répondre à la colère par la colère.',
              'Menacer ou punir.',
              'Tout prendre en charge à sa place.',
              'Ajouter un médicament à chaque crise.',
            ],
          },
          {
            kind: 'note',
            tone: 'info',
            lines: [
              'Aucun médicament n’a montré qu’il soigne le trouble borderline.',
              'Le médecin peut en proposer un, pour un temps limité.',
              'Une hospitalisation se prévoit courte, avec un but clair.',
            ],
          },
        ],
      },
      {
        id: 'attitude-gpm',
        title: 'Votre attitude',
        summary: 'Ce qui aide la personne à se sentir comprise. Les phrases à dire ou à éviter.',
        art: 'ico-bubbles',
        blocks: [
          {
            kind: 'cards',
            cards: [
              {
                title: 'Être actif',
                lines: ['Parler, réagir, proposer.', 'Un soignant silencieux inquiète la personne.'],
              },
              {
                title: 'Chercher à comprendre',
                lines: ['Demander ce qui s’est passé juste avant.', 'Rester curieux, sans juger.'],
              },
              {
                title: 'Reconnaître l’émotion',
                lines: ['Dire que sa colère ou sa peur se comprend.', 'Parler quand même du geste.'],
              },
              {
                title: 'Expliquer le trouble',
                lines: [
                  'Parler du diagnostic annoncé par le médecin.',
                  'Expliquer l’[[hypersensibilite|hypersensibilité au rejet]].',
                  'Dire que la plupart des personnes vont mieux.',
                ],
              },
              {
                title: 'Priorité à la vie quotidienne',
                lines: ['Travail, études, activités d’abord.', 'Les relations amoureuses ensuite.'],
              },
              {
                title: 'Rester soi-même',
                lines: ['Dire son inquiétude, sincèrement.', 'Garder ses limites.', 'Le soignant ne peut pas tout régler.'],
              },
            ],
          },
          {
            kind: 'say',
            say: [
              '« Je vois que vous êtes très en colère. Aidez-moi à comprendre. »',
              '« Je suis inquiet pour vous. »',
              '« Je dois partir. Je reviens à 16 heures. »',
            ],
            avoid: [
              '« Vous êtes manipulateur. »',
              '« Calmez-vous ! »',
              '« Si vous continuez, je pars. »',
              '« Ne vous inquiétez pas, je m’occupe de tout. »',
            ],
          },
        ],
      },
      {
        id: 'etats',
        title: 'Les états de la crise',
        summary: 'La crise suit souvent un rejet, réel ou ressenti. Pour chaque état, ce que vit la personne et ce qui aide.',
        blocks: [
          {
            kind: 'text',
            lines: [
              'La GPM décrit 4 états liés au rejet.',
              'Les retracer avec elle aide à comprendre la crise.',
            ],
          },
          {
            kind: 'states',
            states: [
              {
                id: 'lien',
                name: 'En lien',
                scene: {
                  src: './img/etat-lien.webp',
                  alt: 'M. K. parle avec un soignant, assis face à lui. Il se sent en confiance.',
                },
                feels: ['Elle se sent soutenue.', 'Elle coopère.', 'Elle guette le moindre signe de rejet.'],
                team: ['Garder un lien régulier et prévisible.', 'Prévenir à l’avance des absences.'],
              },
              {
                id: 'menacee',
                name: 'Menacée',
                scene: {
                  src: './img/etat-menacee.webp',
                  alt: 'La chaise du soignant est vide, la porte s’entrouvre. M. K. se lève et crie : il a peur d’être laissé.',
                },
                feels: ['Un rejet survient, réel ou ressenti.', 'Colère, angoisse, appels à l’aide.', 'Parfois un geste contre soi.'],
                team: ['Rester calme et présent.', 'Nommer l’émotion.', 'Chercher ce qui a déclenché la crise.'],
              },
              {
                id: 'seule',
                name: 'Seule',
                scene: {
                  src: './img/etat-seule.webp',
                  alt: 'La porte est fermée, la chaise d’en face est vide. M. K. se replie, les bras serrés : il se sent seul.',
                },
                feels: ['Elle se sent abandonnée.', 'Elle agit sans réfléchir.', 'Elle peut se méfier de tout.'],
                team: ['Rassurer par sa présence.', 'Baisser le bruit et la lumière.', 'Vérifier sa sécurité.'],
              },
              {
                id: 'desespoir',
                name: 'Désespoir',
                scene: {
                  src: './img/etat-desespoir.webp',
                  alt: 'M. K. est assis, tête basse, désespéré. Le soignant reste assis en face de lui, sans le toucher.',
                },
                feels: ['Elle se sent sans valeur et sans soutien.', 'Le risque de suicide est très élevé.', 'Il existe aussi dans les autres états.'],
                team: ['Évaluer le danger tout de suite.', 'Rester avec elle.', 'Retirer ce qui peut la blesser.', 'Appeler le médecin, ou le 15 si urgence.'],
              },
            ],
          },
          {
            kind: 'note',
            tone: 'info',
            lines: [
              'Quand un soutien revient, la personne peut revenir « en lien ».',
              'Un mot, un appel ou une visite peuvent aider.',
              'La sécurité reste à vérifier.',
            ],
          },
          {
            kind: 'list',
            title: 'Pour retracer une crise avec la personne',
            items: [
              '« Que s’est-il passé juste avant ? »',
              '« À quel moment vous êtes-vous senti seul ? »',
              '« Qu’avez-vous pensé que l’autre allait faire ? »',
              '« Qu’est-ce qui aurait pu vous aider plus tôt ? »',
            ],
          },
        ],
      },
      {
        id: 'entretien',
        title: 'Un entretien en 5 temps',
        summary: 'Une trame courte, inspirée de la GPM. Exemple avec M. K.',
        art: 'ico-chairs',
        blocks: [
          {
            kind: 'steps',
            steps: [
              {
                title: 'Faire le point',
                lines: ['Comment s’est passée la semaine ?', 'Vérifier la sécurité.'],
                say: '« Depuis jeudi, avez-vous pensé à vous faire du mal ? Au suicide ? »',
              },
              {
                title: 'Choisir un événement précis',
                lines: ['Un seul événement récent.', 'Pas toute l’histoire de la vie.'],
                say: '« Parlons de la dispute de samedi. »',
              },
              {
                title: 'Retracer l’événement',
                lines: ['S’appuyer sur les 4 états.', 'Trouver le moment du rejet.'],
                say: '« Quand elle n’a pas répondu, vous vous êtes senti seul ? »',
              },
              {
                title: 'Chercher une solution concrète',
                lines: ['Dans la vie de tous les jours.', 'Travail, logement, proches, habitudes.'],
                say: '« La prochaine fois, que pourriez-vous faire pendant l’attente ? »',
              },
              {
                title: 'Fixer une petite tâche',
                lines: ['Une seule tâche, simple à vérifier.', 'La vérifier à l’entretien suivant.'],
                say: '« D’ici mardi, appelez un conseiller pour l’emploi. »',
              },
            ],
          },
        ],
      },
      {
        id: 'metiers-gpm',
        title: 'Le rôle de chaque métier',
        summary: 'Le même discours dans toute l’équipe.',
        art: 'ico-team',
        blocks: [
          {
            kind: 'text',
            lines: [
              'Toute l’équipe utilise les mêmes mots et les mêmes règles.',
              'Les décisions importantes se prennent en équipe.',
              'La personne est prévenue des absences et des changements.',
            ],
          },
          {
            kind: 'cards',
            cards: [
              {
                title: 'Infirmier',
                lines: ['Entretiens courts, en 5 temps.', 'Plan de crise écrit avec la personne.'],
              },
              {
                title: 'Aide-soignant',
                lines: [
                  'Présence calme et régulière.',
                  'Repérer son état : en lien, menacée, seule, désespoir.',
                  'Prévenir vite l’équipe.',
                ],
              },
              {
                title: 'Médecin',
                lines: ['Annoncer et expliquer le diagnostic.', 'Évaluer la sécurité.', 'Limiter les médicaments.'],
              },
              {
                title: 'Psychologue',
                lines: ['Retracer les crises avec la personne.', 'Proposer une thérapie adaptée, si besoin.'],
              },
              {
                title: 'Assistant social',
                lines: ['Travail, études, logement, droits.', 'La vie quotidienne passe en premier.'],
              },
              {
                title: 'Ergothérapeute et éducateur',
                lines: ['Organiser la journée avec la personne.', 'Soutenir un projet d’activité ou de travail.'],
              },
            ],
          },
        ],
      },
    ],
  },
];

/** Les 2 cas fictifs, présentés au début du guide. */
export const cas = [
  {
    id: 'mme-r',
    tone: 'oc' as const,
    name: 'Mme R.',
    profile: 'Surcontrôle',
    scene: portraits.mmeR,
    lines: [
      '34 ans. Hospitalisée pour une dépression qui dure.',
      'Polie et discrète. Dit toujours « ça va ».',
      'Sa chambre est toujours parfaitement rangée.',
    ],
  },
  {
    id: 'm-k',
    tone: 'uc' as const,
    name: 'M. K.',
    profile: 'Manque de contrôle',
    scene: portraits.mK,
    lines: [
      '26 ans. Hospitalisé après des coupures sur les bras.',
      'Crie quand un soignant arrive en retard.',
      'Menace de partir, puis demande de l’aide.',
    ],
  },
];
