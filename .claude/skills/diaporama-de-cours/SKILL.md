---
name: diaporama-de-cours
description: "Règles, trame, principes pédagogiques et contrôles pour produire ou retoucher un diaporama de cours ou de formation (PowerPoint, Google Slides, diapositives Claude), ou une présentation de projet : style télégraphique, notes complètes, plan rappelé entre les chapitres, aucune durée, quiz et vrai ou faux bien construits, citations APA, sigles en note, cas fictifs, illustrations autonomes, vidéos pas à pas, site compagnon. Fournit un script qui contrôle un .pptx à chaque version. À charger avant de concevoir, d'écrire, de corriger ou de convertir la moindre diapositive."
---

# Diaporama de cours

Un bon chapitre fait travailler la mémoire des étudiants plutôt que de les exposer au contenu.
Les diapositives montrent, les notes disent. Le support se suit seul, sans orateur.

Tiré du guide « Construire un diaporama de cours : leçons, principes et structure »
(Doc Claude, https://claude.ai/artifact/KVtRfZ4GkZArsKnTgs64D1), écrit après les 3 modules d'Antananarivo
(15 chapitres, environ 650 diapositives), puis enrichi par les diaporamas GALAPSY, remédiation cognitive
et la formation sur le surcontrôle.

## Choisir le format

- Diapositives Claude (type Slides) par défaut si la session l'offre : modifiables, exportables en PowerPoint ou PDF.
- PowerPoint quand il est demandé ou quand un .pptx existe : skill `pptx`, ou un moteur Python maison pour un gros volume
  (exemple : `assets/moteur-exemple-deckkit.py`).
- Google Slides : convertir seulement la dernière version, vidéos insérées depuis Drive.
Les règles ci-dessous valent pour tous les formats.

## Les règles

Chacune a été violée au moins une fois avant d'être écrite. Détail : `references/regles.md`.

1. Aucun tiret cadratin, nulle part.
2. Aucun méta-commentaire ni trace de document de travail (« construit pour l'enseignement », « question de la séance »).
3. Ni ton robotique ni ton infantilisant : skill `ecriture-sans-formules`. Titres en affirmations adultes.
4. Aucune durée sur les diapositives. « Chapitre », jamais « Séance ». Pas de « Module N » côté étudiants.
5. Quiz et vrai ou faux : les questions d'abord, les réponses ensuite, sur des diapositives séparées.
   Un vrai ou faux mélange des affirmations vraies et fausses.
6. Plan général rappelé à l'ouverture et à la clôture de chaque chapitre, pour situer où l'on en est.
7. APA 7 : toute affirmation sourcée porte (Auteur, année), « Note. D'après … » sous les figures,
   toute référence listée est citée et inversement.
8. Sigles expliqués en note de pied (« Sigles : … »), seulement ceux présents sur la diapositive.
9. Cas : initiales seulement, jamais celles des enseignants. « Cas fictif » dans les notes.
10. Quiz formatifs sans nom ni note. Tous les enseignants et contributeurs crédités.
11. Vidéos et animations pausables, support autonome.
12. **Style télégraphique** sur la diapositive, ponctuation gardée ; les phrases complètes vont dans les notes.
13. **Ne jamais surcharger** : une idée par diapositive, peu de diapositives, l'essentiel seulement.
14. Illustrations autonomes au feutre (skill `illustrations-autonomes`), jamais sur un titre.
    Partie pratique : vidéo pas à pas (skill `videos-pas-a-pas`).

## La trame

Ouverture du cours, puis chaque chapitre dans le même ordre : plan, vrai ou faux, cas en 3 temps, objectifs,
parties, activité faisable dans la salle, 3 idées à retenir, quiz, clôture avec plan et devoir utile, références.
Détail, volumes et règles de chaque diapositive : `references/trame.md`.

Principes pédagogiques et leurs sources : `references/principes.md`.
Pièges déjà rencontrés et leurs parades : `references/pieges.md`.

## L'ordre de travail

1. **Fichier de principes** : contexte, public, salle, règles de style, frontières entre cours. Donné à chaque rédacteur ou agent.
2. **Carte des contenus** : situations professionnelles visées, objectifs, cas, puis pour chaque chapitre ses points
   essentiels avec comprendre, retenir, servir, et la source.
3. Relecture de la carte : remarques classées bloquant, à corriger, note, avec une correction courte et collable.
4. **Chapitre pilote** validé avec le propriétaire, puis les autres chapitres.
5. Contrôle automatique de chaque version, puis rendu en images regardé diapositive par diapositive.
6. Livraison : diaporama, quiz PDF, vidéos en fichiers séparés, version Google si projection depuis Google.

## Contrôler

```bash
python3 scripts/controle_diaporama.py cours.pptx --refs references.txt --quiz quiz.json
```

Il cherche tirets cadratins, formulations refusées, « Séance » et « Module N », durées, titres en parcours,
sigles sans note, espaces insécables manquants, citations et références orphelines, charte des quiz.
`scripts/typographie.py` pose les espaces insécables à la construction.
Rendu en images : `soffice --headless --convert-to pdf`, puis chaque page regardée (débordements, pieds de page, chevauchements).

## Avant de livrer

- [ ] Plan général à l'ouverture et à la clôture de chaque chapitre.
- [ ] Aucun tiret cadratin, aucune durée, aucun « Séance » ni « Module N ».
- [ ] Aucun méta-commentaire, titres en affirmations, style télégraphique, notes complètes.
- [ ] Vrai ou faux mélangé, questions puis réponses séparées.
- [ ] Cas en 3 temps, initiales seulement, indice trompeur présent, fin honnête.
- [ ] Activité faisable dans la salle réelle.
- [ ] Quiz conforme à la charte, corrections expliquées et sourcées.
- [ ] Citations et références croisées, « Note. D'après … » sous chaque figure, « Sigles : … » pour chaque sigle.
- [ ] Faits locaux et culturels vérifiés, précisés dans les notes.
- [ ] Rien de redondant avec les autres chapitres ou cours.
- [ ] Vidéos pausables, lisibles sans son. Rendu regardé en images : aucun débordement.
- [ ] Enseignants et contributeurs crédités. Version Google issue de la dernière livraison.
