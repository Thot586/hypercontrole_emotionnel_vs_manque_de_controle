---
name: ecriture-sans-formules
description: "Règles d'écriture de tous ces projets, quel que soit l'outil (sites, applications, diapositives, notes, vidéos, sous-titres, documents, messages d'interface) : aucune formulation robotique, enfantine ou forcée, ton assertif mais jamais directif, aucun mode d'emploi de la page ni trace de document de travail, aucun tiret cadratin, mots difficiles reliés au glossaire. Donne les motifs refusés avec leurs corrections et un script de contrôle. À charger avant d'écrire ou de relire le moindre texte montré à un public, même un titre ou un bouton, avec le skill falc pour les textes lus par le public."
---

# Écrire sans formules

Le texte dit le fait concret, en mots du métier.
Test à chaque phrase : un collègue l'écrirait-il ainsi ?

Ces règles ont été posées au fil des corrections du propriétaire, sur les diaporamas GALAPSY,
le site du DU de pair-aidance et le site « Dysrégulation émotionnelle ».
Chaque motif refusé l'a été au moins une fois.

## Les règles

1. **Jamais de tiret cadratin**, nulle part : texte, notes, code, commentaires, messages de commit.
   Le demi-cadratin sert seulement aux intervalles (pages 131-139).
2. **Le fait concret, pas la formule.** Qui, quoi, combien, dans quelle situation.
   Un titre est une affirmation factuelle ou un intitulé sobre.
3. **Aucune annonce de leçon ni réassurance creuse.** Le texte ne commente pas ce qu'il dit.
4. **Ton assertif, jamais directif.** Le lien est envoyé à des collègues :
   - gestes à l'infinitif : « Poser la question directement. » ;
   - descriptions plutôt qu'ordres : « Ce qui facilite la transmission » plutôt qu'un « Ce qu'il faut écrire » ;
   - aucun jugement implicite sur la pratique des autres ;
   - aucun mot qui évoque une surveillance : « enregistré », « contrôlé », « tracé ».
5. **Aucun mode d'emploi de la page.** Ce que le lecteur voit ou découvre en l'utilisant ne s'écrit pas :
   « le tableau s'agrandit tout seul », « un clic ouvre le glossaire », « Entrée : écran suivant »,
   « 4 sous-parties à ouvrir selon vos besoins », « ce schéma montre », « l'animation vous montre ».
   Même rejet que les traces de document de travail : « construit pour l'enseignement », « question de la séance »,
   « pour ancrer la séance », « références au format APA 7 ».
6. **Pas de titre étiquette suivi d'un compte** : « Votre attitude : 6 repères », « Après l'activité, 3 questions ».
   Ni résumé qui répète ce compte.
7. **Les mots du public, pas le jargon** ni la cuisine interne. Sigles et mots rares expliqués :
   sur un site, par le glossaire (`[[id]]`, surligné, définition au survol, clic vers l'entrée) ;
   sur une diapositive, en note « Sigles : … ».
8. **Textes lus par le public : facile à lire et à comprendre.** Charger le skill `falc` :
   une idée par phrase, 12 mots au plus, « vous », ni « nous » ni « on », ni parenthèse ni point-virgule,
   nombres en chiffres.
9. **Diapositives : style télégraphique**, faits courts, groupes nominaux, ponctuation gardée.
   Les phrases complètes vont dans les notes.
10. **Typographie française** : espace insécable avant « : ; ? ! » et dans « 19 décembre », « Mme R. », « 12 mots ».
    Apostrophe typographique ’ dans le texte affiché.

La liste complète des motifs refusés, avec leurs corrections, est dans `references/motifs-refuses.md`.
La lire avant d'écrire un texte long ou de relire un site entier.

## Contrôler

`scripts/check-text.mjs` cherche les motifs refusés et les phrases trop longues dans les chaînes du code.

```bash
cp .claude/skills/ecriture-sans-formules/scripts/check-text.mjs scripts/
# package.json : "check:text": "node scripts/check-text.mjs src/content src/components src/App.tsx"
npm run check:text
```

Options : `--max-mots 12`, `--libre sources.ts` (fichiers à longueur libre), `--phrase-ok "…"` (phrase admise).
Le script ne remplace pas la relecture : il attrape les motifs connus, pas un ton forcé nouveau.
Quand un nouveau motif est refusé, l'ajouter au script **et** à `references/motifs-refuses.md`.

Pour un diaporama, le skill `diaporama-de-cours` a son propre contrôle, avec la même liste.

## Relire

- [ ] Chaque titre dit un fait ou nomme simplement ce qui suit.
- [ ] Aucune phrase ne commente le texte, la page ou la manière de travailler.
- [ ] Aucun ordre adressé aux collègues, aucun jugement implicite.
- [ ] Chaque sigle, chaque mot rare est expliqué là où il apparaît.
- [ ] Aucun tiret cadratin.
- [ ] Lu à voix haute, rien ne sonne comme une affiche ou un slogan.
