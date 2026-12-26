# ENV 2015 (Côte d'Ivoire) : choix du lot brut de référence

> **Corrigée et dépassée le 26/12** par `env-2015-genealogie.md` (règle de l'auteur : remonter aux données les plus en
> amont). Points erronés ci-dessous : `WB/hhcons2015.dta` est un produit TaxIneQ du 07/05/2020, pas de la Banque mondiale
> (son `weight` arrondit `pond`, d'où les 109 habitants) ; `baseindividu.apure` (24/05/2015) n'est pas postérieur à `.dta`
> (18/11/2015) ni à `.vf` (30/12/2016) ; le lot « WB » est la diffusion officielle de l'INS (IHSN 7330, 38 fichiers, dont
> `Section M` et `weight_original`, non détenus), découpée par l'INS le 07/01/2016 depuis ses bases apurées ; le dossier
> « AFD » est un mélange reçu par TaxIneQ (bases apurées INS de mai 2015 et retraitements 2015-2016). Horodatages Stata
> revérifiés le 26/12.

Statut : analyse en lecture seule, soumise à validation de l'auteur (Q36 a). Racine : `~/data/cote_d_ivoire/env/2015/`.
Contrôle d'intégrité : `sha256sum -c SHA256SUMS` sans écart sur les 72 fichiers. Tous les chiffres ci-dessous ont été
recalculés (scripts temporaires, lecture par colonnes) ; ce qui n'a pas été vérifié est dit.

## 1. Repères du profil de pauvreté (`DOC-ihsn/CIV_Profile de Pauvrete 2015.pdf`)

| Élément | Valeur | Page du PDF |
|---|---|---|
| Taux de pauvreté national (P0) | 46,3 % (urbain 35,9 ; rural 56,8) | p. 9, p. 21 (tableau 3.1), p. 82 |
| Seuil | 269 075 FCFA/an, soit 737 FCFA/jour ; dépense de consommation **par tête**, calculée pour Abidjan puis déflatée par région | p. 9, 18-19, 82 |
| Échantillon | 12 900 ménages (33 strates), taux de réponse 99,9 % | p. 15, p. 82 |
| Population estimée | 23 110 501 habitants | p. 82 |

## 2. Tableau comparatif des lots

| | **WB** | **AFD** | **LIS** |
|---|---|---|---|
| Fichiers | 38 (`Section *.dta`, `Agregats INS.dta`, `hhcons2015.dta`, `identifiant_H1_avec_activite.dta`, un `.do` du 7/1/2016) | 31 `.dta` + `read me.txt` + `typ.menage2.do` | 2 (`ci15ih`, `ci15ip`) + guide |
| Nature | Sections **découpées** par le `.do` à partir de `baseindividu_apure.dta` et d'autres bases AFD (le `.do` lit `$a\baseindividu_apure.dta`, `aliment_apureT.dta`, etc.) : WB dérive de AFD | Bases « apurées » de l'INS/AFD, plus bases de calcul de la pauvreté (`pauv.dta`, `percapita_expenditures.dta`) | Harmonisation LIS (403 variables ménage, 344 individu) |
| Alimentation (section M) | **Absente** : le `.do` (l. 400-416) la lit depuis `aliment_apureT.dta` (1 638 173 lignes), non diffusé. Autres bases listées au `read me.txt` (`aliment_apure`, `aliment_ouiM`, `depense_tot_M`) également absentes de AFD | **Absente** (même motif) | Agrégat `hcfood` seulement (pas de produit) |
| Autres sections | A, B, C, D, EA-ED, F, G1-G3, H1, I, Ja, Jb, K&O (579 979 lignes, avoirs), La-Lg, Na/Na1, Nb, O, P, Q1-Q3 ; H2 et `identifiant_H1…` illisibles ici (encodage non UTF-8) | Mêmes contenus sous d'autres noms (`avoirsmenage.apuret`, `culture*`, `elevage*`, `infosgenerales`, `logements`, `gouvernance`…), + 4 versions de `baseindividu` | Revenus, consommation par grand poste COICOP |
| Section G2 / G3 | Identiques par valeurs (doublon, octets différents) | n/a | n/a |
| Ménages | 12 899 (`Section 0`, `Agregats INS`, `hhcons2015`) | 12 899 | 12 899 |
| Individus | 47 635 (`Section A`) ; clé `(hh1, hh2, a0)` unique, 0 manquant | 47 635 ; clé `(hh1, hh2, a0)` unique dans `pauv`, `baseindividu.apure`, `.vf` | 47 635 ; clé `(hid, pid)` unique |
| Identifiants | `hh1`, `hh2` (ménage), `a0` (individu) ; `hhcons2015.hhid` = `hh1×1000+hh2` (vérifié 12 899/12 899) | `hh1`, `hh2`, `a0` | `hid` (1…12 899) **sans lien** avec `hh1/hh2` : ni l'ordre ni les poids ne s'alignent (14,6 % d'égalité de `npers`) ; jointure impossible sans table de passage |
| Jointure ménage-individu | `Section A` ↔ `Section 0` sur `(hh1, hh2)` : 12 899 ménages ; nb de lignes par ménage = `hhsize` (100 %) ; un chef (a2=1) par ménage | Idem (`hhsize` = lignes par ménage, 100 % ; 1 chef par ménage) | `hid` commun (100 % des individus ont un ménage) |
| Variables démographiques | `Section A` : `a1` sexe, `a2` lien, `a4aimput` âge imputé ; **identiques à `baseindividu.apure`** (47 635/47 635) | idem | `age`, `sex`, `relation` |
| Poids | **Pas de poids dans `Agregats INS`**. `hhcons2015.dta` : `weight` (entier, ménage) et `pond` (« pondérations finales corrigées »). Σ `weight×hhsize` = **23 110 392** (profil : 23 110 501) ; Σ `pond×hhsize` = 21 056 032 (ne sert pas de poids individu) | `pond` **au niveau individu** (varie dans le ménage, 19 valeurs max) : Σ = **23 110 501,00** (= profil, exact) | `ppopwgt` Σ = 23 110 501 (= profil) ; `hpopwgt` = poids ménage, Σ = 6 103 411 |
| Agrégat de consommation | `Agregats INS.dta` (ménage) : `depenseM` (total ménage, annuel), `depense_tete` = `depenseM/hhsize`, `depense_tete_dft` = `depense_tete/deflateur` (déflateur spatial 0,739–1,000 ; Abidjan = 1), `seuil` = 269 075, `P0`. Composantes : `depalim`, `deplog`, `depeducxm`, `depsantem`, `dephabitm`, `deptcom`, `deptreportm`, `depdivm`, `bien` (somme = `depenseM` à 1 FCFA près). Nominal et réel (déflaté) | Mêmes variables dans `pauv.dta` et `percapita_expenditures.dta` (niveau individu, + `P1`, `P2`) et dans `baseindividu.vf/.apure01` (+ `idmen`, `typologie_men`…) | `hc` (consommation totale ménage), `hcfood` etc. : **autre construction** (médiane `hc`/`depenseM` ≈ 1,6, corrélation ménage à ménage ≈ 0 en rapprochant par ordre, donc non établie) |
| `Agregats INS` = `pauv` ? | Égalité sur 12 899 ménages pour `deflateur, hhsize, depalim, depenseM, depense_tete(_dft), P0, deplog` (100 %) | | |
| Taux de pauvreté recalculé (`depense_tete_dft < seuil`, 269 075) | `P0` stocké = recalcul (100 %). **46,34 %** avec `weight×hhsize` ; urbain 35,92, rural 56,80. Avec `pond×hhsize` : 45,76 % ; sans poids : 36,26 % ; sans déflateur : 53,11 % | **46,34 %** avec `pond` individuel (Σ = 23 110 501) ; 51,63 % non pondéré individu | Non recalculable proprement : `hc/npers < 269 075` donne 29,2 % (non comparable, pas l'agrégat INS) |

Les 46,3 % du profil (p. 9, 21, 82) sont donc **reproduits à deux décimales** par WB (`Agregats INS` + `hhcons2015.weight`) et par AFD (`pauv.dta`), avec le même seuil et les mêmes dépenses.

## 3. Versions « apuré » concurrentes de l'AFD (`baseindividu*`)

Toutes ont 47 635 lignes. Comparaison par position et par clé, colonnes communes ; dates du système de fichiers non fiables (copies).

| Fichier | Format / colonnes | Contenu et écarts |
|---|---|---|
| `baseindividu.dta` (18/11/2015) | Stata 13 (fmt 117), 554 col. | Pas de `a0` (clé `id` = `hh1,hh2,a0`) ; contient déjà `pond`, `hhsize`, `depense_tete`, `P0`. **Valeurs identiques à `.vf` sur les 553 colonnes communes** (0 écart). Ancêtre de `.vf`. |
| `baseindividu.apure.dta` | Stata 12 (fmt 115), 560 col. | Base « apurée avec toutes les variables » (`read me`) : ajoute identités, noms, `a0`, etc. ; **sans** colonnes d'agrégats ni `P0` (98 colonnes de moins que `.dta` : indicateurs pauvreté/emploi). Diffère de `.dta`/`.vf` sur **58 colonnes**, ≤ 1 899 lignes chacune (`eb3b` 1 899, `dq7` 969, `eb10c` 425, `eb14` 337, `a4aimput` **233** : âge imputé corrigé, ex. 8 au lieu de 21). `Section A` du WB est égal à ce fichier (100 %). |
| `baseindividu.vf.dta` | fmt 117, 678 col. | « Base complète » : `.apure` + indicateurs pauvreté, emploi, typologie (`idmen`, `typologie_men`, `parente`, `sexe`…). Valeurs des colonnes communes = `.dta` ancien (donc **pas** les corrections d'âge de `.apure`). Ses agrégats = `pauv.dta` à 100 % (`pond`, `hhsize`, `depense_tete_dft`, `P0`, `age`) ; P0 pondéré = 46,34 %. |
| `baseindividu.apure01.dta` | fmt 115, 659 col. (= `.apure` + 99 colonnes de pauvreté/emploi ; `.vf` en a 19 de plus) | **Illisible ici** : pyreadstat échoue (allocation) ; pandas lit ~4 500 lignes valides, puis des valeurs aberrantes (clés `hh1/hh2/a0` à 6e-154, 41 165 doublons). Fichier corrompu ou largeur de ligne non standard ; à tester sous Stata. Non utilisable en l'état. |

Lecture : `.apure` porte des corrections de microdonnées (âge, emploi, instruction) **postérieures** à celles qui ont servi aux agrégats de pauvreté (`.vf`/`pauv` = état de `.dta`). L'agrégat publié (46,3 %) est donc calculé sur l'état « ancien » ; `age` de `pauv` = `age` de `.vf`. Effet des 233 âges corrigés sur le taux : non évalué (la consommation par tête ne dépend pas de l'âge, mais d'éventuelles échelles d'équivalence non utilisées ici).

## 4. Options

**Option A — WB seul.** Avantages : sections séparées, propres, nommage de l'enquête (`Section A`…), `Agregats INS` + `hhcons2015` (poids ménage) reproduisent 46,34 %. Inconvénients : le poids individu n'existe pas (on doit utiliser `weight×hhsize`, écart de 109 habitants sur 23,11 M) ; pas de section M ; H2 illisible ; `hhcons2015` (2020) est un produit dérivé (déflateur et variables de logement), sans provenance ; WB est un découpage de l'AFD, donc pas une source indépendante.

**Option B — AFD seul, `baseindividu.apure` + `pauv`/`percapita_expenditures`.** Avantages : poids individuel exact (23 110 501 = profil) ; toutes les bases d'origine (+ sections hors WB : `infosgenerales`, `gouvernance`…) ; correction d'âge. Inconvénients : noms de fichiers à points/versions concurrentes ; `.apure01` illisible ; section M absente ; `pauv` ≠ `.apure` sur l'âge (233 individus) et quelques autres colonnes ; `.apure` n'a pas les agrégats.

**Option C — combinaison (recommandée).** Individus, ménages, poids et agrégat de consommation depuis **AFD** : `baseindividu.apure.dta` (démographie et sections individuelles, état le plus corrigé) + `pauv.dta` (poids `pond`, `depense_tete_dft`, `seuil`, `deflateur`), clé `(hh1, hh2, a0)` ; sections ménage/avoirs/logement depuis AFD. **WB** sert de contrôle croisé (l'agrégat est identique à `pauv`, `Section A` = `.apure`) et de découpage par section pour la lisibilité. LIS : rejeté comme entrée (agrégat autre, pas de lien d'identifiant), gardé comme oracle d'effectifs et de poids (`ppopwgt` = `pond`).

Justification : (i) seul lot qui donne un poids individu égal à la population du profil ; (ii) WB dérive d'AFD ; (iii) le même agrégat dans les deux lots vérifie le 46,3 % ; (iv) aucune option ne fournit l'alimentation par produit.

## 5. Ce qui ferait changer la recommandation

- Un accès à `aliment_apureT.dta` (ou `aliment_apure`) : tranche la reconstruction des postes alimentaires par produit ; le lot qui le porte devient la référence de consommation.
- Si l'auteur veut le **poids ménage officiel** du WB (`hhcons2015.weight`) plutôt que `pond` AFD : écart négligeable (109 hab.), choix sans effet sur P0 à deux décimales.
- Si `.apure01` se lit sous Stata et se révèle une version plus tardive que `.apure` (colonnes de pauvreté recalculées) : réexaminer.
- Si l'équipe veut les **corrections d'âge** dans les agrégats : à recalculer (non fait).
- **Indécidable ici** : lequel de `.vf` (état ancien) ou `.apure` (corrigé) l'INS considère comme « faisant foi », faute de documentation : la provenance amont manque (PROVENANCE.md) et `read me.txt` cite `baseindividu_apure` comme base apurée et `baseindividu_VF` comme complète sans hiérarchie.

## 6. Reports et lacunes

- `baseindividu.apure01.dta`, `WB/Section H2.dta`, `WB/identifiant_H1_avec_activite.dta` : non lus (pandas/pyreadstat refusent encodage ou taille). Essayer `readstat` avec `encoding='latin1'` en ligne de commande ou Stata.
- Non comparés : `avoirsmenage.apuret` vs `avoirsmenage_apureT` (579 979 lignes chacun), `culture*` / `elevage*` vs WB H1/G, `depense.men` / `depense.indivm` vs agrégats.
- Non fait : effet des corrections d'âge sur P0 ; décomposition par région du seuil déflaté ; PDF du guide LIS (variables non lues).
- Provenance amont (producteur, date, canal) inconnue ; `read me.txt` mentionne `depense_tot_M`, `aliment_*` non présents.
- Pages du PDF : repères textuels vérifiés par extraction (`pdftotext`), pas par rendu visuel.
