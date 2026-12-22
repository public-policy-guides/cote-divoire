# Période coloniale (1893-1960) — plan validé (2026-12-22)

Établi d'après : Cogneau, Dupraz, Mesplé-Somps, « Fiscal Capacity and Dualism in Colonial States: The French
Empire 1830-1962 », *Journal of Economic History* 81(2), 2021 (données openICPSR 133361, CC BY-SA 4.0, envoyées
par les auteurs) ; le chantier tunisien (`tunisia-data/scripts/protectorat/`, `tunisia/site/fr/series-longues.qmd`) ;
le plan sénégalais (`senegal/docs/notes/backlog-periode-coloniale.md`).

## Faits établis (vérifiés le 2026-12-22)

- La base Cogneau (`sources-afrique-ouest/corpus/cogneau/cogneau-series.csv`, extraite par `scripts/cogneau_extraire.py`)
  n'a **aucune série Côte d'Ivoire** : territoire « West Africa » = fédération AOF, 1905, 1907, tous les 3 ans
  1910-1958, annuel 1958-1967 ; francs 1937 PPA par habitant.
- Seule source par pays : document de travail PSE 2021-62 (Cogneau, Dupraz, Knebelmann, Mesplé-Somps), 1949-2018,
  mais 1949-1959 **estimés** (douane fédérale répartie au prorata) et sans valeurs annuelles publiées.
- Guide CI : une phrase non sourcée (`fiscalite/_impot_revenu.qmd` l. 35-36), un encadré « à reconstituer »
  (l. 104-110), un TODO (`_droits_enregistrement.qmd` l. 52). Ni référence Cogneau, ni glossaire (capitation, AOF).
- Sources primaires CI non inventoriées au registre : Journal officiel de la Côte d'Ivoire 1895-1985 (ANOM, BIB AOM
  50111), budgets de la colonie (ANOM, série CIV IX, p. ex. CIV IX 18 « Budget 1895 »), Gallica (à vérifier).
- Leçons tunisiennes : la reconstitution article par article a coûté plusieurs jours de saisie à l'image (OCR des
  chiffres inutilisable) ; la série mêle comptes et budgets ; citer la page imprimée, pas le classeur ; relecture
  contradictoire avant toute affirmation.

## Pas de doublon avec le Sénégal (consigne du 2026-12-22)

- Tout ce qui porte sur l'AOF (fédération) est **commun** et vit une seule fois dans `socle-uemoa` : données
  `donnees/aof-cogneau.csv` (+ LICENCE), module `socle_uemoa/aof.py` (`finances_aof(pays_de)` rend le texte et la
  figure, `CITATION`, `structure`, `figure_structure`), écrit pour SN, CI et ML. **En cours dans une autre session**
  (fichiers non suivis de socle-uemoa le 2026-12-22) : ne pas y toucher, attendre son commit.
- Le guide CI **appelle** `finances_aof("de la Côte d'Ivoire")` ; il ne recopie ni les chiffres AOF (parts de la
  capitation, ratio au PIB), ni la citation, ni la figure, ni le texte sénégalais (décret de 1860 sur la capitation,
  impôt sur le revenu du Sénégal des années 1930 : propres au Sénégal).
- Le guide CI n'ajoute que le propre à la Côte d'Ivoire : textes de la colonie (arrêtés locaux de la capitation,
  budget local), estimation 1949-1959 du document 2021-62 si retenue, renvois aux chapitres CI.
- Glossaire : le Sénégal a déjà `impot-capitation` et `AOF`. Une définition commune se signale au backlog de
  socle-uemoa (glossaire commun) plutôt que d'être recopiée d'un guide à l'autre.

## Plan

1. **Commun AOF (socle-uemoa)** — FAIT par la session Sénégal (message du 2026-12-22, non commité à cette date :
   `aof.py`, `donnees/aof-cogneau.csv` + LICENCE, `scripts/construire_aof_cogneau.py`, `tests/test_aof.py`). Ne pas
   le refaire. Choix retenu : **pas de montants en francs courants** pour l'AOF (unité FF ou FCFA après 1945 non
   établie) ; seulement francs 1937 PPA par tête, parts et ratio au PIB. Coordination :
   `senegal/docs/notes/backlog-periode-coloniale.md` § Coordination.
2. **Sections d'antécédents dans le guide CI (option A tunisienne)** : appel à `finances_aof` pour le commun, texte
   propre à la CI seulement, sans chiffre CI tiré de l'agrégat : `_impot_revenu` (capitation → impôt personnel ; impôt cédulaire des années 1930), droits de
   douane (budget général de l'AOF), enregistrement. Glossaire : capitation, AOF, budget général / budget local.
3. **Raccord 1949-1960** : encadré sur l'estimation CI du document 2021-62, présentée comme estimation des auteurs ;
   pas de page « séries longues » tant qu'il n'existe pas de série CI.
4. **Sources CI propres** : inventaire au registre (JO de la colonie, budgets locaux et comptes définitifs, ANOM,
   Gallica), sans saisie. Outils et modèles réutilisables sans recopie : `sources-afrique-ouest/scripts/gallica_openapi.py`
   (contourne le 403 de Gallica par l'API IIIF : vues, texte, chercher, fascicules) ; forme de
   `senegal/docs/notes/inventaire-budgets-coloniaux.md` (le budget général AOF, notice Gallica cb412724736, y est
   déjà inventorié : renvoyer, ne pas recopier) et de `textes-fiscaux-coloniaux.md` (l'IR sénégalais de 1932 est une
   délibération du Conseil colonial du Sénégal, propre au SN : chercher l'équivalent ivoirien, s'il existe). Saisie éventuelle ensuite, périmètre étroit : années de référence du Sénégal (1913, 1925,
   1937, 1949, 1955, 1959), recettes du budget local par grande famille.

## Décisions (utilisateur, 2026-12-22)

- Périmètre retenu : étapes 1 et 2. Étape 3 et saisie (4) seulement si les budgets CI s'avèrent numérisés.
- Figure AOF portée par socle-uemoa (commune Sénégal, Côte d'Ivoire, Mali).
- Ordre : étape 1 attend que socle-uemoa soit libre (travaux dbnomics en cours d'une autre session, non commités
  le 2026-12-22) ; étape 2 (texte, glossaire, références) peut commencer avant, chiffres AOF vérifiés sur les pages
  du JEH 2021 / document de travail, jamais sur la seule note `cogneau-finances-coloniales.md`.

## État au 2026-12-22 (soir)

- Partage confirmé par l'utilisateur : **la session CI ne s'occupe que de la Côte d'Ivoire ; l'AOF revient à la session
  Sénégal.** Inventaire AOF commun commencé par la session CI dans `west-africa/docs/notes/aof-sources-federales.md` (+ deux
  entrées `commun` du registre, paragraphe d'`inventaire.md`), **transmis à la session Sénégal** (non commité). Restent à la
  CI dans ce dépôt-là : deux entrées `cote_d_ivoire` du registre (JOCI cb32802066f ; budget local cb41280719z).
- Étape 2 rédigée (non commitée) : `site/fr/fiscalite/_impot_revenu.qmd` § « Aux origines » (`#sec-ir-colonial`) : capitation
  (arrêté du 14/05/1901), impôt personnel au budget local, **IR local présent dès le compte 1933** (absent en 1932 ; lu à
  l'image), IRVM 1940, appel unique à `finances_aof("de la Côte d'Ivoire")` ; 4 références `ci-arrete-capitation-1901`,
  `ci-compte-definitif-{1929-1932,1933-1936,1937-1940}` ; glossaire `impot-capitation`, `budget-local`. Rendu local OK
  avec `PYTHONPATH=~/projets/socle-uemoa/src` (aof.py non commité).
- **Bloquant pour la PR** : commit d'`aof.py` dans socle-uemoa (session Sénégal, relecture humaine), puis
  `uv lock --upgrade-package socle-uemoa`, rendu, golden recapturé.
