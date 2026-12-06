import type { Part } from './types';

/**
 * Volet 1 : comment accompagner.
 * 3 parties : repérer le profil, surcontrôle, manque de contrôle émotionnel.
 * Mme R. et M. K. sont des cas fictifs, suivis dans tout le guide.
 */

const SECURITE = [
  '**Danger immédiat ?**',
  'Appliquer tout de suite la procédure d’urgence du service.',
  'Prévenir le médecin.',
];

export const parties: Part[] = [
  {
    id: 'reperer',
    num: 1,
    tone: 'neutral',
    title: 'Repérer le profil',
    short: 'Repérer le profil',
    art: 'ico-loupe',
    lead: [
      'Face aux émotions, 2 profils opposés existent.',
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
                oc: ['Une souffrance cachée.', 'Des [[geste|gestes contre soi]] faits en secret.'],
                uc: ['Des [[geste|gestes contre soi]] visibles.', 'Souvent juste après un rejet.'],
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
            kind: 'effects',
            rows: [
              {
                gesture: 'Poser un cadre strict',
                oc: ['nuit', 'La personne se fige encore plus.'],
                uc: ['aide', 'Le cadre l’aide à se calmer.'],
              },
              {
                gesture: 'Apprendre à contrôler ses émotions',
                oc: ['nuit', 'Elle se contrôle déjà trop.'],
                uc: ['aide', 'C’est l’objectif principal.'],
              },
              {
                gesture: 'Proposer de la nouveauté et du jeu',
                oc: ['aide', 'C’est l’objectif principal.'],
                uc: ['prudence', 'Utile plus tard, quand le cadre tient.'],
              },
              {
                gesture: 'Féliciter un résultat parfait',
                oc: ['nuit', 'Cela renforce le [[perfectionnisme]]. Féliciter l’essai aide davantage.'],
                uc: ['aide', 'Cela encourage les progrès.'],
              },
              {
                gesture: 'Attendre qu’elle demande de l’aide',
                oc: ['nuit', 'Elle demande rarement. L’équipe va vers elle.'],
                uc: ['prudence', 'Elle demande souvent. Une réponse régulière la rassure.'],
              },
            ],
          },
          {
            kind: 'note',
            tone: 'alerte',
            lines: [
              '**Erreur fréquente :** traiter un surcontrôle comme un manque de contrôle.',
              'Par exemple, ajouter des règles à une personne déjà rigide.',
            ],
          },
        ],
      },
      {
        id: 'doute',
        title: 'Si vous hésitez',
        summary: 'Le profil se juge sur plusieurs jours, pas sur un seul moment.',
        blocks: [
          {
            kind: 'text',
            lines: [
              'Le surcontrôle et le manque de contrôle ne sont pas des diagnostics.',
              'Ce sont 2 façons de gérer ses émotions.',
              'Une personne en surcontrôle peut exploser une fois.',
              'Souvent après des mois de retenue.',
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
        summary: 'Les repères qui aident toute l’équipe, avec 2 exemples.',
        art: 'ico-clipboard',
        blocks: [
          {
            kind: 'list',
            title: 'Ce qui facilite la transmission',
            items: [
              'Des faits : ce que la personne a dit, fait, montré.',
              'Le profil observé : surcontrôle ou manque de contrôle.',
              'Ce qui a été proposé, et la réaction de la personne.',
              'La prochaine étape prévue.',
            ],
          },
          {
            kind: 'example',
            title: 'Exemple pour Mme R.',
            lines: [
              'Dit que tout va bien. A mangé seule. N’est pas venue à l’atelier.',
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
    art: 'ill-mme-r',
    lead: [
      'La personne retient ses émotions et suit des règles strictes.',
      'Objectif : plus de souplesse et plus de liens avec les autres.',
      'Ces outils viennent de la [[rodbt|RO-DBT]].',
    ],
    safety: SECURITE,
    sections: [
      {
        id: 'attitude-surcontrole',
        title: 'Votre attitude',
        summary: 'Ce qui aide la personne à s’ouvrir, et les phrases à dire.',
        art: 'ico-heart',
        blocks: [
          {
            kind: 'list',
            title: 'Ce qui aide',
            items: [
              'Montrer de la chaleur avant de demander un effort.',
              'Poser des questions au lieu de deviner.',
              'Laisser des silences. La personne a besoin de temps.',
              'Féliciter l’essai, pas le résultat.',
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
                lines: ['Reprendre la question, doucement.', 'Garder le sujet en tête.'],
                say: '« Je vous laisse y penser. J’y reviens tout à l’heure. »',
              },
            ],
          },
        ],
      },
      {
        id: 'exercices',
        title: '4 exercices à faire avec la personne',
        summary: 'D’abord avec vous, puis seule. Quelques minutes suffisent.',
        art: 'ico-smile',
        blocks: [
          {
            kind: 'exercises',
            items: [
              {
                id: 'big3',
                title: 'Big 3 + 1 : détendre le corps',
                frames: [
                  { art: 'ill-b31', caption: 'Se pencher un peu en arrière.' },
                  { art: 'ill-b32', caption: 'Respirer lentement, profondément.' },
                  { art: 'ill-b33', caption: 'Sourire bouche fermée.' },
                  { art: 'ill-b34', caption: 'Lever un peu les sourcils.' },
                ],
                when: 'Avant un repas en groupe, un entretien ou une visite.',
                how: [
                  'Faire les 4 gestes dans l’ordre.',
                  'Un corps détendu rend le contact plus facile.',
                  'Les autres se sentent aussi plus à l’aise.',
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
                  'Une infirmière dit à Mme R. qu’elle semble tendue.',
                  'Mme R. note : « Pourquoi cette remarque me vexe-t-elle autant ? »',
                ],
              },
              {
                id: 'defi',
                title: 'Le petit défi',
                art: 'ill-novelty',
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
        summary: 'Des idées concrètes pour chaque métier.',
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
            title: 'Après chaque activité, 3 questions',
            items: ['« Qu’aviez-vous prévu ? »', '« Que s’est-il vraiment passé ? »', '« Qu’en retenez-vous ? »'],
          },
        ],
      },
      {
        id: 'detresse',
        title: 'La détresse cachée',
        summary: 'Le « ça va » cache parfois un danger. Posez la question.',
        art: 'ico-shield',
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
              '« Avez-vous pensé à mourir ? »',
            ],
            avoid: ['« Vous n’allez pas faire de bêtise ? »'],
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
              { title: 'Une date pour relire le plan', lines: ['Fixée avec elle.'] },
            ],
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
    art: 'ill-m-k',
    lead: [
      'Les émotions montent vite et fort.',
      'La personne a très peur d’être rejetée.',
      'La méthode [[gpm|GPM]] guide toute l’équipe, sans formation longue.',
    ],
    safety: SECURITE,
    intro: [{ kind: 'figure99' }],
    sections: [
      {
        id: 'attitude-gpm',
        title: 'Votre attitude : 6 repères',
        summary: '6 repères pour l’équipe, et les phrases à dire ou à éviter.',
        art: 'ico-heart',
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
                  'Nommer le diagnostic.',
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
        title: 'Comprendre la crise : 4 états',
        summary: 'La crise suit souvent un rejet, réel ou ressenti. Chaque état demande une réponse.',
        blocks: [
          {
            kind: 'text',
            lines: [
              'Face à un rejet, la personne passe souvent par 4 états.',
              'Les retracer avec elle aide à comprendre la crise.',
            ],
          },
          {
            kind: 'states',
            states: [
              {
                id: 'lien',
                name: 'En lien',
                art: 'ill-connecte',
                feels: ['Elle se sent soutenue.', 'Elle coopère.', 'Elle guette le moindre signe de rejet.'],
                team: ['Garder un lien régulier et prévisible.', 'Prévenir à l’avance des absences.'],
              },
              {
                id: 'menacee',
                name: 'Menacée',
                art: 'ill-menace',
                feels: ['Un rejet survient, réel ou ressenti.', 'Colère, angoisse, appels à l’aide.', 'Parfois un geste contre soi.'],
                team: ['Rester calme et présent.', 'Nommer l’émotion.', 'Chercher ce qui a déclenché la crise.'],
              },
              {
                id: 'seule',
                name: 'Seule',
                art: 'ill-seul',
                feels: ['Elle se sent abandonnée.', 'Elle agit sans réfléchir.', 'Elle peut se méfier de tout.'],
                team: ['Rassurer par sa présence.', 'Baisser le bruit et la lumière.', 'Vérifier sa sécurité.'],
              },
              {
                id: 'desespoir',
                name: 'Désespoir',
                art: 'ill-desespoir',
                feels: ['Elle se sent sans valeur et sans soutien.', 'Le risque de suicide est le plus élevé.'],
                team: ['Évaluer le danger tout de suite.', 'Rester avec elle.', 'Appeler le médecin.'],
              },
            ],
          },
          {
            kind: 'note',
            tone: 'info',
            lines: [
              'Quand un soutien revient, la personne revient souvent à l’état « en lien ».',
              'Un mot, un appel ou une visite peuvent suffire.',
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
        summary: 'Une trame courte, la même à chaque fois. Exemple avec M. K.',
        art: 'ico-chairs',
        blocks: [
          {
            kind: 'steps',
            steps: [
              {
                title: 'Faire le point',
                lines: ['Comment s’est passée la semaine ?', 'Vérifier la sécurité.'],
                say: '« Depuis jeudi, avez-vous pensé à vous faire du mal ? »',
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
                say: '« D’ici mardi, appelez la mission locale. »',
              },
            ],
          },
        ],
      },
      {
        id: 'crise',
        title: 'Pendant une crise',
        summary: 'Les 5 étapes à suivre, et ce qu’il faut éviter.',
        art: 'ico-warning',
        blocks: [
          {
            kind: 'steps',
            steps: [
              {
                title: 'Rester calme',
                lines: ['Parler lentement, à voix basse.', 'Garder une distance sûre.'],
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
                title: 'Évaluer le danger',
                lines: [
                  'Idées de mort ? Projet précis ? Moyens à portée ?',
                  'Alcool ou drogue ? Perte récente ?',
                  'Danger élevé : appeler le médecin.',
                ],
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
              'Aucun médicament ne soigne le trouble borderline lui-même.',
              'Un médicament aide parfois un symptôme, pour peu de temps.',
              'Une hospitalisation reste courte, avec un but annoncé dès l’entrée.',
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
                  'Repérer l’état de la personne : en lien, menacée, seule.',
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
    art: 'ill-mme-r' as const,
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
    art: 'ill-m-k' as const,
    lines: [
      '26 ans. Hospitalisé après des coupures sur les bras.',
      'Crie quand un soignant arrive en retard.',
      'Menace de partir, puis demande de l’aide.',
    ],
  },
];
