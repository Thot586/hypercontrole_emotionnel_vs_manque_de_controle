"""Typographie française pour les diapositives : espaces insécables, jamais de tiret cadratin.

from typographie import fr
fr("Mme R. a 12 ans : elle dit « non » !")  ->  espaces insécables posés

Mots à lier : complétez UNITES avec le vocabulaire du cours.
"""
import re

NB = " "
UNITES = r"%|ans|mois|semaines|jours|séances|patients|participants|personnes|adultes|études|points|chapitres|questions"


def fr(s):
    if not s:
        return s
    s = s.replace("\u2014", ",")  # jamais de tiret cadratin
    s = re.sub(r" ([:;?!»])", NB + r"\1", s)
    s = re.sub(r"« ", "«" + NB, s)
    s = re.sub(r"\b(Mme|Mlle|Dr|Pr|M\.) ", lambda m: m.group(1) + NB, s)
    s = re.sub(rf"(\d) ({UNITES})\b", lambda m: m.group(1) + NB + m.group(2), s)
    s = re.sub(r"(\d) (\d{3})\b", r"\1" + NB + r"\2", s)
    return s


if __name__ == "__main__":
    print(repr(fr("Mme R. a 12 ans : elle dit « non » ! Sur 1 000 patients.")))
