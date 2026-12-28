"""Instantanés du PIB nominal de la Côte d'Ivoire tirés de UNdata (table 1.1, « Official Country Data »).

UNdata rediffuse les comptes que la Côte d'Ivoire a transmis à la Division de statistique des Nations unies,
série par série, avec leur système de comptabilité nationale. Table 1.1 (emplois du PIB, prix courants),
code pays 384 :

- série 10 (SCN 1968) : 1970-2000 ;
- série 100 (SCN 1993) : 2005-2014 ;
- série 1000 (SCN 2008) : 2015-2023, égale à la base 2015 du guide (`ci-pib-nominal`) sur 2015-2022.

Aucun segment ne chevauche un autre (2001-2004 manquent). Le script écrit les deux anciennes séries
**brutes** (chacune dans sa base, sans raccord : décision Q87 a de l'auteur, 26/12/2026) dans
`data/seriescache/`, et un fichier de contrôle `data/controles/ci-pib-undata-controles.csv` :

- série 1000 = base 2015 (`ci-pib-nominal`) ;
- rapport base 2015 / ancienne série sur les années communes (ampleur des changements de base, publiée en note) ;
- série 10 face à EDEN avant 1990 (EDEN décalé d'un à deux ans avant 1985 : constat du 26/12) ;
- identité PIB = P.3 + P.5 + P.6 − P.7 par série et par année.

Pages lues dans le corpus régional (lecture seule) :
`${POLICY_GUIDES_SOURCES}/cote-divoire/corpus/national-sources/undata/undata-sna-g101-c384-pNN.html`.

    uv run python scripts/undata_pib.py [--dossier CHEMIN]
"""

from __future__ import annotations

import argparse
import csv
import os
from pathlib import Path

from ppg_core.undata_sna import tidy

RACINE = Path(__file__).resolve().parent.parent
CACHE = RACINE / "data" / "seriescache"
CONTROLES = RACINE / "data" / "controles"
SOURCES = Path(os.environ.get("POLICY_GUIDES_SOURCES") or "~/data/policy-guides-sources").expanduser()
DEFAUT = SOURCES / "cote-divoire" / "corpus" / "national-sources" / "undata"
SOURCE = ("UNdata, National Accounts Official Country Data, table 1.1, Côte d'Ivoire, série {s} ({sna}), "
          "capture du 2026-12-26")
SNA = {"10": "SCN 1968", "100": "SCN 1993", "1000": "SCN 2008"}
# série UNdata -> (fichier, libellé de base). Années de base : la table 1.2 capturée n'a pas de colonne
# « Base Year » (recapture en attente) ; le libellé s'en tient au système et à la série.
ANCIENNES = {
    "10": ("ci-pib-nominal-undata-scn68", "SCN 1968 (série UNdata 10)"),
    "100": ("ci-pib-nominal-undata-scn93", "SCN 1993 (série UNdata 100)"),
}
TOLERANCE = 0.15  # milliards : arrondi au dixième des deux côtés, plus marge


def _num(x: str) -> float:
    return float(x.replace(",", "."))


def _lire_cache(nom: str) -> dict[int, float]:
    with open(CACHE / f"{nom}.csv", encoding="utf-8") as f:
        return {int(r["periode"]): _num(r["valeur"]) for r in csv.DictReader(f)}


def _ecrire(chemin: Path, lignes: list[dict], champs: list[str]) -> None:
    chemin.parent.mkdir(parents=True, exist_ok=True)
    with open(chemin, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=champs, lineterminator="\n")
        w.writeheader()
        w.writerows(lignes)


def agregats(dossier: Path, groupe: int = 101) -> dict[tuple[str, str], dict[int, float]]:
    """{(série, code SCN): {année: milliards FCFA}}."""
    out: dict[tuple[str, str], dict[int, float]] = {}
    for r in tidy(dossier, groupe, 384):
        if r["value"] is None or r["currency"] != "CFA franc":
            continue
        if r["code"] == "P.3" and r["item"] != "Final consumption expenditure":
            continue  # P.3 désigne aussi ses composantes
        out.setdefault((str(r["series"]), r["code"]), {})[int(r["year"])] = r["value"] / 1e9
    return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dossier", type=Path, default=DEFAUT)
    a = ap.parse_args(argv)
    ag = agregats(a.dossier)

    for s, (nom, base) in ANCIENNES.items():
        pib = ag[(s, "B.1*g")]
        _ecrire(CACHE / f"{nom}.csv",
                [{"periode": y, "valeur": f"{v:.1f}", "base": base, "source": SOURCE.format(s=s, sna=SNA[s])}
                 for y, v in sorted(pib.items())],
                ["periode", "valeur", "base", "source"])
        print(f"{nom}: {min(pib)}-{max(pib)}")

    b2015 = _lire_cache("ci-pib-nominal")
    eden = _lire_cache("ci-pib-nominal-eden-long")
    ctl = []

    def ligne(controle, s, y, v, ref, statut):
        ctl.append({"controle": controle, "serie": s, "annee": y, "valeur": f"{v:.1f}",
                    "reference": f"{ref:.4f}" if controle.startswith("rapport") else f"{ref:.1f}",
                    "ecart": "" if controle.startswith("rapport") else f"{v - ref:.1f}", "statut": statut})

    for y, v in sorted(ag[("1000", "B.1*g")].items()):
        if y in b2015:
            # 2023 : la base 2015 du guide reprend le FMI (WEO) en attendant un millésime EDEN
            ok = abs(v - b2015[y]) <= max(TOLERANCE, 2e-5 * v)  # millésimes : écart ≤ 0,002 %
            ligne("serie 1000 = base 2015", "1000", y, v, b2015[y], "ok" if ok else ("info" if y >= 2023 else "ecart"))
    for s in ANCIENNES:
        for y, v in sorted(ag[(s, "B.1*g")].items()):
            if y in b2015:
                ligne("rapport base 2015 / serie", s, y, v, b2015[y] / v, "info")
    for y, v in sorted(ag[("10", "B.1*g")].items()):
        if y in eden and y < 1990:
            ok = abs(v - eden[y]) <= max(TOLERANCE, 0.01 * eden[y])
            ligne("SCN 1968 face a EDEN avant 1990", "10", y, v, eden[y], "ok" if ok else "ecart (EDEN decale)")
    for s in SNA:
        for y, v in sorted(ag[(s, "B.1*g")].items()):
            try:
                somme = ag[(s, "P.3")][y] + ag[(s, "P.5")][y] + ag[(s, "P.6")][y] - ag[(s, "P.7")][y]
            except KeyError:
                continue
            ok = abs(v - somme) <= max(TOLERANCE, 0.001 * v)
            ligne("PIB = P.3 + P.5 + P.6 - P.7", s, y, v, somme, "ok" if ok else "ecart")
    _ecrire(CONTROLES / "ci-pib-undata-controles.csv", ctl,
            ["controle", "serie", "annee", "valeur", "reference", "ecart", "statut"])
    resume: dict[tuple[str, str], int] = {}
    for r in ctl:
        resume[(r["controle"], r["statut"])] = resume.get((r["controle"], r["statut"]), 0) + 1
    for (c, st), n in sorted(resume.items()):
        print(f"  {c} : {st} {n}")
    bloquants = [r for r in ctl if r["controle"] == "serie 1000 = base 2015" and r["statut"] == "ecart"]
    return 1 if bloquants else 0


if __name__ == "__main__":
    raise SystemExit(main())
