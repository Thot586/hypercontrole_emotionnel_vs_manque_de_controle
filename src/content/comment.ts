import type { Part } from './types';

/**
 * Volet 1 : comment accompagner.
 * 3 parties : repérer le profil, surcontrôle, manque de contrôle émotionnel.
 * Mme R. et M. K. sont des cas fictifs, suivis dans tout le guide.
 */

const SECURITE = [
  '**Danger immédiat ?**',
  'Appliquez tout de suite la procédure d’urgence du service.',
  'Prévenez le médecin.',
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
                oc: ['nuit', 'Cela renforce le [[perfectionnisme]]. Félicitez plutôt l’essai.'],
                uc: ['aide', 'Cela encourage les progrès.'],
              },
              {
                gesture: 'Attendre qu’elle demande de l’aide',
                oc: ['nuit', 'Elle demande rarement. Allez vers elle.'],
                uc: ['prudence', 'Elle demande souvent. Répondez de façon régulière.'],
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
        summary: 'Regardez la personne sur plusieurs jours, pas sur un seul moment.',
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
        summary: 'Ce qu’il faut écrire, avec 2 exemples.',
        art: 'ico-clipboard',
        blocks: [
          {
            kind: 'list',
            title: 'Dans vos transmissions',
            items: [
              'Écrivez des faits : ce que la personne a dit, fait, montré.',
              'Notez le profil observé : surcontrôle ou manque de contrôle.',
              'Notez ce que vous avez proposé, et sa réaction.',
              'Notez la prochaine étape prévue.',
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
              'Évitez les jugements comme « manipulateur » ou « il cherche l’attention ».',
              'Ces mots divisent l’équipe et abîment le soin.',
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
              'Montrez de la chaleur avant de demander un effort.',
              'Posez des questions au lieu de deviner.',
              'Laissez des silences. La personne a besoin de temps.',
              'Félicitez l’essai, pas le résultat.',
              'Reconnaissez vos propres erreurs, simplement.',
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
                title: 'Elle se fige ou se tait : relâchez',
                lines: [
                  'Penchez-vous un peu en arrière.',
                  'Regardez ailleurs quelques secondes.',
                  'Parlez d’autre chose.',
                ],
              },
              {
                title: 'Revenez plus tard',
                lines: ['Reprenez la question, doucement.', 'Ne laissez pas tomber le sujet.'],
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
            lines: ['Ces exercices ne sont pas des examens.', 'Félicitez l’essai, même imparfait.'],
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
                  'Faites le Big 3 + 1 avant un moment difficile.',
                  'Relisez avec elle le carnet de la question de l’inconfort.',
                  'Mettez à jour le [[plan-securite|plan de sécurité]].',
                ],
              },
              {
                title: 'Aide-soignant',
                lines: [
                  'Accueillez avec chaleur, chaque jour.',
                  'Proposez un petit défi dans le quotidien.',
                  'Signalez un repli ou un repas sauté.',
                ],
              },
              {
                title: 'Ergothérapeute',
                lines: [
                  'Cuisinez sans suivre la recette exactement.',
                  'Bricolez sans modèle.',
                  'Choisissez des activités où l’erreur est prévue.',
                ],
              },
              {
                title: 'Psychomotricien',
                lines: [
                  'Travaillez la posture, la respiration et le visage.',
                  'Inventez des mouvements.',
                  'Proposez des jeux d’expression.',
                ],
              },
              {
                title: 'Éducateur',
                lines: ['Prévoyez un petit imprévu pendant les sorties.', 'Jouez pour le plaisir, sans compter les points.'],
              },
              {
                title: 'Psychologue',
                lines: ['Travaillez le [[perfectionnisme]].', 'Entraînez le Match + 1 en groupe.'],
              },
              {
                title: 'Médecin',
                lines: ['Repérez le profil.', 'Évaluez le risque.', 'Coordonnez l’équipe.'],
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
            lines: ['Posez la question directement.', 'Parler du suicide ne donne pas l’idée du suicide.'],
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
                title: 'Soyez actif',
                lines: ['Parlez, réagissez, proposez.', 'Un soignant silencieux inquiète la personne.'],
              },
              {
                title: 'Cherchez à comprendre',
                lines: ['Demandez ce qui s’est passé juste avant.', 'Restez curieux, sans juger.'],
              },
              {
                title: 'Reconnaissez l’émotion',
                lines: ['Dites que sa colère ou sa peur se comprend.', 'Parlez quand même du geste.'],
              },
              {
                title: 'Expliquez le trouble',
                lines: [
                  'Nommez le diagnostic.',
                  'Expliquez l’[[hypersensibilite|hypersensibilité au rejet]].',
                  'Dites que la plupart des personnes vont mieux.',
                ],
              },
              {
                title: 'Priorité à la vie quotidienne',
                lines: ['Travail, études, activités d’abord.', 'Les relations amoureuses ensuite.'],
              },
              {
                title: 'Restez vous-même',
                lines: ['Dites votre inquiétude, sincèrement.', 'Gardez vos limites.', 'Le soignant ne peut pas tout régler.'],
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
              'Ce schéma montre ce que vit la personne face à un rejet.',
              'Il aide à retracer une crise avec elle.',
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
                team: ['Gardez un lien régulier et prévisible.', 'Prévenez à l’avance de vos absences.'],
              },
              {
                id: 'menacee',
                name: 'Menacée',
                art: 'ill-menace',
                feels: ['Un rejet survient, réel ou ressenti.', 'Colère, angoisse, appels à l’aide.', 'Parfois un geste contre soi.'],
                team: ['Restez calme et présent.', 'Nommez l’émotion.', 'Cherchez ce qui a déclenché la crise.'],
              },
              {
                id: 'seule',
                name: 'Seule',
                art: 'ill-seul',
                feels: ['Elle se sent abandonnée.', 'Elle agit sans réfléchir.', 'Elle peut se méfier de tout.'],
                team: ['Rassurez par votre présence.', 'Baissez le bruit et la lumière.', 'Vérifiez sa sécurité.'],
              },
              {
                id: 'desespoir',
                name: 'Désespoir',
                art: 'ill-desespoir',
                feels: ['Elle se sent sans valeur et sans soutien.', 'Le risque de suicide est le plus élevé.'],
                team: ['Évaluez le danger tout de suite.', 'Ne la laissez pas seule.', 'Appelez le médecin.'],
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
                lines: ['Comment s’est passée la semaine ?', 'Vérifiez la sécurité.'],
                say: '« Depuis jeudi, avez-vous pensé à vous faire du mal ? »',
              },
              {
                title: 'Choisir un événement précis',
                lines: ['Un seul événement récent.', 'Pas toute l’histoire de la vie.'],
                say: '« Parlons de la dispute de samedi. »',
              },
              {
                title: 'Retracer l’événement',
                lines: ['Utilisez les 4 états.', 'Trouvez le moment du rejet.'],
                say: '« Quand elle n’a pas répondu, vous vous êtes senti seul ? »',
              },
              {
                title: 'Chercher une solution concrète',
                lines: ['Dans la vie de tous les jours.', 'Travail, logement, proches, habitudes.'],
                say: '« La prochaine fois, que pourriez-vous faire pendant l’attente ? »',
              },
              {
                title: 'Fixer une petite tâche',
                lines: ['Une seule tâche, simple à vérifier.', 'Vérifiez-la à l’entretien suivant.'],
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
                title: 'Restez calme',
                lines: ['Parlez lentement, à voix basse.', 'Gardez une distance sûre.'],
              },
              {
                title: 'Nommez l’émotion',
                lines: ['Montrez que vous restez.'],
                say: '« Vous êtes très en colère. Je reste là. »',
              },
              {
                title: 'Cherchez le déclencheur',
                lines: ['Le plus souvent, un rejet réel ou ressenti.'],
                say: '« Que s’est-il passé juste avant ? »',
              },
              {
                title: 'Évaluez le danger',
                lines: [
                  'Idées de mort ? Projet précis ? Moyens à portée ?',
                  'Alcool ou drogue ? Perte récente ?',
                  'Danger élevé : appelez le médecin.',
                ],
              },
              {
                title: 'Reprenez à froid',
                lines: [
                  'Le lendemain, retracez la crise avec la personne.',
                  'Mettez à jour le [[plan-crise|plan de crise]] ensemble.',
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
              'Prévenez la personne des absences et des changements.',
            ],
          },
          {
            kind: 'cards',
            cards: [
              {
                title: 'Infirmier',
                lines: ['Menez des entretiens courts, en 5 temps.', 'Écrivez le plan de crise avec la personne.'],
              },
              {
                title: 'Aide-soignant',
                lines: [
                  'Restez présent, calme et régulier.',
                  'Repérez l’état de la personne : en lien, menacée, seule.',
                  'Prévenez vite l’équipe.',
                ],
              },
              {
                title: 'Médecin',
                lines: ['Annoncez et expliquez le diagnostic.', 'Évaluez la sécurité.', 'Limitez les médicaments.'],
              },
              {
                title: 'Psychologue',
                lines: ['Retracez les crises avec la personne.', 'Proposez une thérapie adaptée, si besoin.'],
              },
              {
                title: 'Assistant social',
                lines: ['Travail, études, logement, droits.', 'La vie quotidienne passe en premier.'],
              },
              {
                title: 'Ergothérapeute et éducateur',
                lines: ['Organisez la journée avec la personne.', 'Soutenez un projet d’activité ou de travail.'],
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
