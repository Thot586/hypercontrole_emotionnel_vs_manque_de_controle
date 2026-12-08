# Pièges rencontrés, parades, outils

La plupart des erreurs ne venaient pas du fond mais de détails répétés sur des centaines de diapositives.
La parade est presque toujours un contrôle automatique plutôt qu'une relecture à l'œil.

## Pièges et parades

| Piège | Ce qui s'est passé | Parade |
| --- | --- | --- |
| Langage de document de travail | « construit pour l'enseignement », « Question de la séance » sur les diapositives | Formulations interdites cherchées automatiquement à chaque version |
| Quiz devinables | Bonne réponse souvent la plus longue, lettres déséquilibrées, suites régulières (A B C D) | Charte : lettres équilibrées, jamais 3 fois la même d'affilée, bonne réponse la plus longue dans 25 % des questions au plus, ni absolus ni énoncés négatifs ; vérifiée par script |
| Vrai ou faux tout vrai | Toutes les affirmations d'ouverture étaient vraies | Au moins une vraie et une fausse ; réponses sur des diapositives séparées |
| Sigles orphelins | Sigles sans note, ou note listant des sigles absents de la diapositive | Note générée par diapositive à partir des sigles présents ; contrôle « sigle sans note » |
| Bibliographie incohérente | Année périmée, ordre APA faux pour les auteurs collectifs, référence non citée | Croisement automatique citations et références ; tri APA codé ; vérification PubMed ou Crossref |
| Fait local approximatif | Un prêt « pour la succession », peu crédible tel quel | Vérifier le droit et les usages (ici loi n° 68-012 : acte de notoriété, frais) et préciser en note |
| Redondance entre cours | Le stress ou la culture traités deux fois | Écrire les frontières entre modules avant de rédiger : qui traite quoi, une seule fois |
| Activité irréaliste | Groupes de 4, jeux de rôle dans un grand amphithéâtre | Seul, voisin, salle à main levée |
| Pied de diapositive qui déborde | Note de figure et sigles sur 2 blocs | Une ligne fusionnée, taille réduite seulement si elle dépasse |
| Typographie française | « Mme » séparé de « L. » en fin de ligne, milliers coupés | Espaces insécables automatiques (`scripts/typographie.py`) |
| Texte qui déborde d'un cadre | Mesure à l'œil | Largeur du texte mesurée avec la police réelle avant de placer (exemple : `wrap_lines` du moteur) |
| Pictogramme sur un titre | Icône posée sans tenir compte de la longueur du titre | Position calculée depuis la largeur mesurée du titre ; contrôle sur le rendu en images |
| Vidéos muettes dans Google Slides | Les vidéos intégrées au PowerPoint ne passent pas à la conversion | Déposer les MP4 sur Drive, puis les insérer dans la présentation Google ; garder une archive hors ligne |
| Conversion d'une vieille version | La version Google venait d'un fichier antérieur à une correction | Convertir seulement la dernière livraison, ou reporter les corrections dans la version Google |
| Envoi Drive bloqué | Fichiers de plus de 3 Mo refusés par l'outil d'envoi | Le propriétaire dépose le PowerPoint ; les vidéos, plus légères, passent |
| Gros chantier interrompu | Limites d'usage atteintes en plein milieu | Travail découpé par chapitre, fichier de suivi à jour, reprise sans tout refaire |
| Périmètre déontologique | Un cours d'« entretien clinique » pour des non-cliniciens | Recadrer l'intitulé et le contenu : accompagner, soutenir, orienter, sans diagnostic |
| Rappel hors sujet | Un rappel « danger immédiat » dans une formation interne dont l'équipe connaît déjà les procédures | Écrire pour le public réel : but technique, pas de rappel qu'il connaît |

## Contrôles automatiques à relancer à chaque version

- Formulations interdites, tirets cadratins, « Séance » ou durées.
- Citations croisées avec les références, ordre APA, années cohérentes.
- Sigles sans note.
- Charte des quiz : lettres, longueurs, suites.
- Débordements de texte et pieds de page, sur le rendu en images.

Tout est dans `scripts/controle_diaporama.py`, sauf le rendu en images.

## Outils

| Besoin | Outil | À retenir |
| --- | --- | --- |
| Diaporama | Type Slides de Claude, ou skill `pptx`, ou moteur Python maison pour un gros volume | Une trame codée une fois rend 15 chapitres cohérents |
| Vidéos pas à pas | Skill `videos-pas-a-pas` | Sans son, étapes numérotées, sous-titres lisibles |
| Quiz PDF | Skill `pdf` | Liens question vers correction, champ « Mon score » |
| Sujets d'examen, plans, notes de travail | Docs Claude | Modifiables et exportables en Word ou PDF |
| Projection depuis Google | Drive et Google Slides connectés | Vidéos insérées depuis Drive, corrections reportées directement |
| Vérifier une référence | PubMed, Crossref | Toute référence non vérifiée reste marquée « À vérifier » |
| Gros volume | Plusieurs agents, un chapitre chacun | Chacun reçoit le fichier de principes et une mission écrite |
| Application compagnon | Site web, skill `conception-site-web` | Elle reflète les ajouts du diaporama |
