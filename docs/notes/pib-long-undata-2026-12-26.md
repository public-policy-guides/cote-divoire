# PIB nominal long de la Côte d'Ivoire : UNdata, EDEN, FMI (26/12/2026)

Rôle D4 du guide (comptes nationaux longs, décision Q63 a ; méthode : `../core-uemoa/docs/notes/comptes-nationaux-longs.md`
§ 6). Aucune collecte neuve : pages UNdata déjà capturées (`WA/corpus/national-sources/undata/`, table 1.1, groupe 101,
code 384), instantanés du guide (`data/seriescache/`), JSON DBnomics du corpus BCEAO (`WA/corpus/bceao/dbnomics/PIBN.json`).

Reproduire (sorties dans `build/undata/`, non suivies) :

```sh
C=~/data/policy-guides-sources/cote-divoire/corpus/national-sources/undata
uv run ppg-undata-sna tidy -g 101 -c 384 --cache $C -o build/undata/ci-101-tidy.csv
# entrée de ppg-splice : base 2015 (data/seriescache/ci-pib-nominal.csv, officielle) + séries UNdata 1000, 100, 10 (B.1*g)
uv run ppg-splice build/undata/ci-pib-splice-in.csv --order base2015,undata-1000,undata-100,undata-10 \
  --official base2015 --anchor 1996 -o build/undata/ci-pib-long-1996.csv --diagnostics build/undata/ci-pib-diag-1996.csv
```

## Constats (vérifiés sur les fichiers cités)

1. **UNdata série 1000 (SCN 2008) = base 2015 du guide** (`ci.pib_nominal`, EDEN) sur 2015-2022, à l'arrondi ; 2023 :
   48 294 contre 48 999 (−1,4 %, millésimes différents).
2. **Aucun chevauchement entre segments UNdata** : série 10 (SCN 1968) 1970-2000, série 100 (SCN 1993) 2005-2014,
   série 1000 2015-2023. Le raccord passe donc par la base 2015 rétropolée (1990-2014), qui chevauche les deux anciennes.
3. **La rétropolation officielle 1996-2014 est un coefficient constant** : base 2015 / ancienne base = 1,3823 sur
   2005-2014 (série 100, écart ≤ 0,02 %) et 1,3824 en 1996-1997 (série 10). Même coefficient pour les deux anciennes bases.
4. **1990-1995 n'est pas ce coefficient** : rapport base 2015 / série 10 de 1,151 (1990) à 1,290 (1993), 1,363 (1995).
   La base 2015 de 1990-1995 ne se déduit pas de la série 10 publiée par UNdata (autre millésime de l'ancienne base :
   le FMI, SM/96/276, donne 2 939,3 pour 1990 contre 3 238 dans UNdata).
5. **Le WEO avant 1990 = série 10 × ~1,38** : écart de −0,1 à +1,9 % sur 1980-1988 avec le coefficient 1,38237 ancré
   en 1996 (1989 : +9,8 %). La série longue du FMI applique donc, à peu près, le coefficient officiel de 1996-2014.
6. **EDEN avant 1985 est décalé dans le temps** (instantané `ci-pib-nominal-eden-long.csv` = JSON DBnomics du corpus,
   série AAASR1015A0BP, identiques) : 1975-1984 = série 10 d'UNdata de **deux ans plus tôt** (EDEN 1983 = 2 291,4 =
   UNdata 1981 ; EDEN 1984 = 2 486,6 = UNdata 1982) ; 1972-1973 décalés d'un an ; 1974 (559,1) et 1978 (939,9) absents
   d'UNdata. Le FMI tranche pour UNdata : SM/86/128, tabl. II, p. 93 (`ci-pib-fmi-1981-2001.csv`) donne 2 291,5 pour 1981
   et 2 486,6 pour 1982. 1985-1988 sont alignés ; 1989 (3 109,5) suit le FMI (SM/96/276 : 3 112,8), pas UNdata (3 418).
   Conséquence : `ci.pib_nominal_eden_long` est inutilisable avant 1985 (caveat posé dans `catalog.yml`). Aucune page
   publiée ne l'emploie (vérifié par recherche dans `site/fr`).

## Trois raccords possibles avant 1990 (série 10 rapportée à la base 2015)

| Ancre | Coefficient | 1980 | 1989 | Écart au WEO 1980-1988 |
|---|---|---|---|---|
| 1990 (première année commune, défaut de `ppg-splice`) | 1,15059 | 2 474 | 3 933 | −15 à −17 % |
| moyenne 1990-2000 | 1,31894 | 2 836 | 4 508 | −3 à −5 % |
| 1996 (coefficient officiel constant de 1996-2014) | 1,38237 | 2 972 | 4 725 | −0,1 à +1,9 % |

Dispersion des rapports sur 1990-2000 : 12,8 % autour de la moyenne ; le choix d'ancre déplace le niveau de 1970-1989
de ±20 %. C'est un choix de fond (décision Q-PIB-long ci-dessous).

## Décision (Q-PIB-long) — close : remplacée par Q87 a (26/12)

L'auteur a tranché pour tous les pays (Q87 a) : séries montrées ensemble sans raccord ; ratios au PIB de
normalisation par période, sans coefficient ; relevés documentaires au PIB du même document. Les options
ci-dessous, fondées sur une ancre de raccord, sont abandonnées ; elles restent pour mémoire.

### Options posées (pour mémoire)

- **A. Ancre 1996 (recommandée)** : série 10 × 1,38237 pour 1970-1989, base 2015 ensuite. + coefficient de la
  rétropolation officielle (constant sur 1996-2014, deux anciennes bases) ; recoupe le WEO à 2 % près. − le saut de
  1989-1990 (4 725 → 3 726) reste, parce que la base 2015 de 1990-1995 n'est pas le coefficient constant (constat 4).
- B. Ancre 1990 (défaut de l'outil) : continuité en 1990. − 15 % sous le WEO ; s'appuie sur la seule année la plus
  atypique du rapport.
- C. Garder le WEO comme série longue (statu quo du catalogue) : déjà instantané. − méthode du FMI non publiée ; ne
  remonte qu'à 1980.
- D. Ne rien publier avant 1990 (décision du 4/12 : la série principale commence en 1990). − perd 1970-1989.

Ce qui ferait changer la recommandation : un document de l'ANStat ou de la BCEAO qui décrit la rétropolation de
1990-1995 (il expliquerait le constat 4 et pourrait donner une ancre officielle plus précoce).

Avec A, l'étape suivante serait : instantané `ci-pib-nominal-undata-long.csv` (`ppg-splice`, coefficient et années
tracés), entrée `ci.pib_nominal_undata_long` au catalogue avec `controle_de: ci.pib_nominal_weo` (tolérance 2,5 % sur
1980-1988), puis annexe PIB.

## Reports

- Signaler le décalage d'EDEN aux sessions Sénégal et Mali et à core-uemoa : vérifier leurs séries EDEN avant 1985
  (le Sénégal a trouvé EDEN aligné sur la série 20 en 1970-1978 : le défaut n'est peut-être qu'ivoirien).
- Table 1.2 (prix constants) : recapture en attente d'accord (core-uemoa § 6).
- Table 4.5 (S13, 1989-2000) : non capturée.
