# Dysrégulation émotionnelle

Distinguer le surcontrôle émotionnel du manque de contrôle émotionnel. Support web pour l'équipe soignante.

**En ligne :** https://thot586.github.io/hypercontrole_emotionnel_vs_manque_de_controle/

## Contenu

1. **Comment accompagner**, à lire seul :
   - Partie 1 : repérer le profil.
   - Partie 2 : surcontrôle, aider la personne à s'assouplir.
   - Partie 3 : manque de contrôle émotionnel, la méthode GPM.
2. **Pourquoi suivre une méthode systématisée**, présenté à l'oral :
   - le tableau à remplir avec le public, imprimable en A4 paysage ;
   - l'affirmation et le jeu des bâtonnets ;
   - la conclusion.

Un glossaire explique les mots surlignés. Les sources suivent le glossaire.

## Navigation

- L'accueil donne le sommaire : chaque carte ouvre une partie, seule à l'écran.
- La barre du haut reste visible. Elle porte l'accueil, puis le retour sur toute autre vue.
  Sur ordinateur, elle nomme les 6 parties. Sur téléphone, elle nomme la partie en cours : la toucher ouvre le plan.
- Le plan et le thème s'ouvrent dans une fenêtre, avec « i » et « Fermer ».
- En haut de chaque partie, un lien mène à chaque sous-partie.
- Le glossaire se cherche par mot, avec ou sans accent.
- Entrée, → ou le bouton « Écran suivant » font défiler écran par écran.
  En bas de la page, ils ouvrent la partie suivante. ← remonte.
- Une télécommande de présentation marche aussi : elle envoie Page suivante et Page précédente.
- Chaque partie a son adresse, par exemple `#surcontrole` ou `#etats`.

## Le tableau

- Écrire une idée, puis Entrée. Maj + Entrée passe à la ligne.
- Cliquer sur une idée pour la modifier. La corbeille la supprime.
- Les idées restent sur l'ordinateur qui a rempli le tableau. Rien n'est envoyé.
- « Afficher en grand » le met en plein écran pour la séance.
- « Imprimer le tableau » n'imprime que lui, en A4 paysage, couleurs gardées.

## Travailler sur le site

```bash
npm install
npm run dev          # site local, rechargé à chaque modification
npm run check:text   # règles d'écriture
npm run build        # version publiée, dans dist/
npm run build:single # un seul fichier HTML avec ses images, dans dist-single/ (vidéos à côté)
```

## Images

- Les scènes peintes et les portraits sont dans `public/img/`. Ils se posent avec Pillow installé :
  `python tools/images/poser.py chemin/vers/rendus/*.png`.
  Le script écrit aussi `src/content/images.ts` : une image absente de cette liste ne s'affiche pas.
- Les 3 pièces 3D viennent de la bibliothèque, copiées dans `tools/images/pieces/` par
  `prendre.py tools/images/pieces microscope carnet tablee --format detoure`.
  `python tools/images/poser.py tools/images/pieces/*.webp` fond leur ombre et les pose dans `public/img/`.

## Publication

Chaque push sur `main` publie le site.
Réglage à faire une seule fois sur GitHub : **Settings > Pages > Source : GitHub Actions**.

## Crédits

Dr FENOHASINA T.J. Felicien - Psychiatre - développeur d'application web.
Polices : Jost et Atkinson Hyperlegible Next, licence SIL Open Font. La vidéo utilise aussi Bricolage Grotesque.
Style des boutons et des cartes : copie du socle commun dans `vendor/socle/`, jamais modifiée à la main.
