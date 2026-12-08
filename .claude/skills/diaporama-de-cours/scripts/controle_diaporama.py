"""Contrôle automatique d'un diaporama .pptx, à relancer à chaque version.

Cherche sur les diapositives et dans les notes :
- tirets cadratins ;
- formulations robotiques et traces de document de travail ;
- « Séance », « Module N », durées sur les diapositives ;
- titres « Du X au Y », « Vers… » ;
- sigles absents de la ligne « Sigles : … » de leur diapositive ou de ses notes ;
- espaces insécables manquants (Mme R., Dr X, 1 000) ;
- citations (Auteur, année) sans référence, références jamais citées, si --refs est donné ;
- charte des quiz, si --quiz est donné.

Usage :
  python3 controle_diaporama.py cours.pptx [--refs references.txt] [--quiz quiz.json] [--sigles-connus OK,PDF]
references.txt : une référence APA par ligne.
quiz.json : [{"diapo": 41, "bonne": "B", "options": {"A": "…", "B": "…", "C": "…", "D": "…"}}, …]
Sort avec le code 1 s'il trouve un défaut bloquant.
"""
import argparse
import json
import re
import sys

from pptx import Presentation

NB = " "

ROBOTIQUE = [
    "la leçon est simple", "retenez", "le principe tient", "c'est tout l'intérêt", "le meilleur réflexe",
    "ce qui change tout", "rassurez-vous", "c'est tout à fait normal", "pas grave du tout", "au bon endroit",
    "regardons", "voyons ensemble", "prenons le temps", "plus simple qu'il n'y paraît", "mieux vaut",
    "un excellent point de départ", "changer la vie", "ouvre beaucoup de portes", "l'animation vous montre",
    "et voilà", "à vous de", "plutôt que", "revenons", "s'enrichit au fil",
]
TRAVAIL = [
    "construit pour l'enseignement", "pour ancrer", "question de la séance", "références au format",
    "part d'une idée simple", "annoncer le", "insister sur",
]
SIGLES_COURANTS = {"OK", "PDF", "QR", "TV", "URL", "DOI", "APA", "II", "III", "IV", "VI", "VII", "VIII", "IX", "XI", "XII"}


def textes(prs):
    out = []
    for i, s in enumerate(prs.slides, 1):
        corps = "\n".join(sh.text_frame.text for sh in s.shapes if sh.has_text_frame)
        for sh in s.shapes:
            if sh.has_table:
                corps += "\n" + "\n".join(c.text for r in sh.table.rows for c in r.cells)
        titre = ""
        if s.shapes.title is not None and s.shapes.title.has_text_frame:
            titre = s.shapes.title.text_frame.text
        notes = s.notes_slide.notes_text_frame.text if s.has_notes_slide else ""
        out.append((i, titre, corps, notes))
    return out


def norm(t):
    return t.replace("’", "'").replace(NB, " ").lower()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pptx")
    ap.add_argument("--refs")
    ap.add_argument("--quiz")
    ap.add_argument("--sigles-connus", default="")
    a = ap.parse_args()
    prs = Presentation(a.pptx)
    diapos = textes(prs)
    connus = SIGLES_COURANTS | {s for s in a.sigles_connus.split(",") if s}
    bloquants, remarques = [], []
    sigles = {}

    for i, titre, corps, notes in diapos:
        tout = corps + "\n" + notes
        if "\u2014" in tout:
            bloquants.append(f"diapo {i} : tiret cadratin")
        n_corps, n_notes = norm(corps), norm(notes)
        for m in ROBOTIQUE + TRAVAIL:
            if m in n_corps:
                bloquants.append(f"diapo {i} : « {m} » sur la diapositive")
            elif m in n_notes and m in TRAVAIL:
                remarques.append(f"diapo {i} : « {m} » dans les notes")
        # « Séance » comme nom d'une partie du cours : « Séance 2 », ou en tête de ligne.
        if re.search(r"(^|\n)\s*S[ée]ance\b|\bS[ée]ance \d", corps):
            bloquants.append(f"diapo {i} : « Séance » pour une partie du cours (écrire « Chapitre »)")
        if re.search(r"\bmodule \d", n_corps):
            bloquants.append(f"diapo {i} : « Module N » dans un support étudiant")
        if re.search(r"\b\d+\s?(h|heures?|min|minutes?)\b", n_corps):
            remarques.append(f"diapo {i} : durée affichée, à retirer si c'est une durée du cours")
        if re.search(r"^\s*(Du|De la|D'une?) .{1,40} (au|à la|à une?) ", titre) or re.match(r"\s*Vers\b", titre):
            bloquants.append(f"diapo {i} : titre en parcours « {titre[:60]} »")
        # Sigles : présents sur la diapositive, absents de sa ligne « Sigles : ».
        ligne = " ".join(re.findall(r"Sigles?\s*:([^\n]*)", corps + "\n" + notes))
        if not re.search(r"r[ée]f[ée]rences|bibliographie", norm(titre)):
            for l in corps.split("\n"):
                lettres = [c for c in l if c.isalpha()]
                if lettres and sum(c.isupper() for c in lettres) > 0.8 * len(lettres):
                    continue  # étiquette en capitales, pas un sigle
                for s in re.findall(r"(?<![\w-])[A-Z][A-Z0-9]{1,5}(?:-[A-Z0-9]{1,5})*(?![\w-])", l):
                    if s in connus or s in ligne or re.fullmatch(r"[IVX]+", s) or sum(c.isdigit() for c in s) > 2:
                        continue
                    sigles.setdefault(s, set()).add(i)
        # Espaces insécables.
        if re.search(r"\b(Mme|Mlle|Dr|Pr|M\.) (?=[A-ZÀ-Ü])", corps):
            remarques.append(f"diapo {i} : espace normale après Mme, Dr, Pr ou M.")
        if re.search(r"\b\d{1,3} \d{3}\b", corps):
            remarques.append(f"diapo {i} : espace normale dans un nombre")

    for s, ds in sorted(sigles.items()):
        remarques.append(f"sigle {s} sans « Sigles : » sur sa diapositive : diapos {', '.join(map(str, sorted(ds)))}")

    if a.refs:
        refs = [r.strip() for r in open(a.refs, encoding="utf-8") if r.strip()]
        tout = " ".join(c + " " + n for _, _, c, n in diapos)
        cites = set(re.findall(r"([A-ZÀ-Ü][\wÀ-ÿ'’-]+)(?: et al\.)?,? \(?(\d{4})", tout))
        for r in refs:
            nom = re.split(r"[ ,]", r)[0]
            an = re.search(r"\((\d{4})", r)
            if an and (nom, an.group(1)) not in cites:
                bloquants.append(f"référence jamais citée : {r[:70]}")
        noms_refs = {(re.split(r'[ ,]', r)[0], (re.search(r'\((\d{4})', r) or [None, None])[1]) for r in refs}
        for nom, an in sorted(cites):
            if (nom, an) not in noms_refs and nom not in {"Note", "Sigles", "Chapitre"}:
                remarques.append(f"citation sans référence ? {nom}, {an}")

    if a.quiz:
        q = json.load(open(a.quiz, encoding="utf-8"))
        bonnes = [x["bonne"] for x in q]
        compte = {l: bonnes.count(l) for l in sorted(set(bonnes) | {"A", "B", "C", "D"})}
        if max(compte.values()) - min(compte.values()) > max(2, len(q) // 4):
            bloquants.append(f"quiz : lettres déséquilibrées {compte}")
        for k in range(len(bonnes) - 2):
            if bonnes[k] == bonnes[k + 1] == bonnes[k + 2]:
                bloquants.append(f"quiz : 3 fois {bonnes[k]} d'affilée à partir de la question {k + 1}")
        longue = sum(1 for x in q if len(x["options"][x["bonne"]]) == max(len(o) for o in x["options"].values()))
        if longue > 0.25 * len(q):
            bloquants.append(f"quiz : la bonne réponse est la plus longue dans {longue} questions sur {len(q)}")
        for x in q:
            for lettre, o in x["options"].items():
                if re.search(r"\b(toujours|jamais|aucun|tous|systématiquement)\b", o, re.I):
                    remarques.append(f"quiz diapo {x.get('diapo', '?')} {lettre} : absolu « {o[:50]} »")
            if re.search(r"\bne\b.*\bpas\b|\bn'.*\bpas\b", x.get("question", ""), re.I):
                remarques.append(f"quiz diapo {x.get('diapo', '?')} : énoncé négatif")

    for b in bloquants:
        print("✗", b)
    for r in remarques:
        print("·", r)
    print(f"\n{len(diapos)} diapositives, {len(bloquants)} défaut(s) bloquant(s), {len(remarques)} remarque(s).")
    sys.exit(1 if bloquants else 0)


if __name__ == "__main__":
    main()
