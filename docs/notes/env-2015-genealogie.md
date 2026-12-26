# ENV 2015 (Côte d'Ivoire) : généalogie des lots de microdonnées

Statut : enquête de provenance en lecture seule (26/12/2026), complément de `env-2015-choix-du-lot.md`.
Racine des lots : `~/data/cote_d_ivoire/env/2015/` (copie de `~/Dropbox/Projet_Micro_Sim/data/micro/CIV/raw`).
Scripts de lecture (métadonnées seulement, sauf trois colonnes de dates) : `/tmp/envgen/*.py` (non conservés).
Les dates « Stata » sont l'horodatage interne écrit par Stata à l'enregistrement (`pyreadstat`, `creation_time`) ;
les dates « fichier » sont les mtime Dropbox.

## Conclusion en bref

1. **Producteur** : Institut national de la statistique (INS, ministère du Plan), avec appui technique et financier
   de la Banque mondiale, du PNUD et de l'UNICEF, appui technique d'Afristat, du PAM et de l'AGEPE. **L'AFD n'apparaît
   nulle part** comme producteur ou bailleur de l'enquête.
2. **Le lot « WB » est la diffusion officielle** : la liste des 38 fichiers de la documentation DDI (IHSN 7330,
   `CIV_2015_ENV_v01_M`, documentée par la Banque mondiale le 2017-11-08) correspond fichier pour fichier, effectif pour
   effectif et **variable pour variable** à notre dossier `WB/`. Il a été produit **par l'INS** le 7/1/2016 (auteur du
   `.do` : un agent de l'INS, chemin `INS_DERI\Filets_Sociaux\ENV15_BM`) à partir des bases apurées de l'INS
   (`D:\ENV14\Apure\`). Il nous manque **2 fichiers officiels** : `Section M` (alimentation, 1 638 173 × 35) et
   `weight_original` (1 075 grappes × 8).
3. **Le lot « AFD » n'est pas un lot de l'AFD** au sens d'un producteur : c'est un **mélange** reçu par le projet
   TaxIneQ (AFD/IRD/DIAL), copié dans Dropbox le 2017-02-01, qui contient (a) une partie des **bases apurées de l'INS
   elles-mêmes** (atelier d'apurement d'Agboville, mai 2015), en amont du lot WB, et (b) des **bases de travail
   dérivées** (oct. 2015 – déc. 2016), en aval.
4. **Lot le plus en amont disponible** : les fichiers AFD datés de mai 2015 et ceux qui portent encore `finterview`
   (liste au § 3). Mais **ce lot amont est incomplet** : plusieurs bases d'entrée du `.do` de l'INS manquent dans leur
   état d'origine (alimentation, culture, gouvernance, logements, accès aux infrastructures), et pour ces sections le
   lot WB est la meilleure version disponible.
5. Deux fichiers du dossier `WB/` **ne sont pas de la Banque mondiale** : `hhcons2015.dta` est un produit TaxIneQ
   (2020-05-07) et `identifiant_H1_avec_activite.dta` (2017-10-15) très probablement aussi ; `Section H2.dta` a été
   **réenregistré** le 2017-10-16 (format Stata 14) hors de la chaîne INS.

## (a) Arbre généalogique

```
Questionnaire « ENV 2014 » (INS, sept. 2014) ; pilote 8-15 avril 2014 ; enquête reportée
│
Collecte CAPI (smartphones) 23 janv. – 25 mars 2015, 12 899 ménages, 1 075 ZD                 [INS]
│
Apurement secondaire, atelier d'Agboville 11-26 mai 2015 (appui BM, Afristat, PAM, UNICEF, AGEPE)
│   → « base de données apurées et consolidées, agrégats, ligne de pauvreté, déflateurs, pondérations »
│   = dossier INS D:\ENV14\Apure\  (noms à tiret bas : baseindividu_apure, aliment_apureT, pauv…)
│
├── [AFD-a] Bases apurées INS (mai 2015 ou sans horodatage, avec finterview) ─────── EN AMONT, PARTIEL
│        baseindividu.apure (24/05 21:06), pauv (24/05 21:53), avoirsmenage.apuret (23/05),
│        depense.men (20/05), infosgenerales (25/05), posteconsommation (25/05),
│        + format 114 sans date : actgenrevenu, capitasocial, choc, classemenposteproblem,
│          elevage, elevages.suite, inventmotifs, strategiemenages
│
├── [AFD-b] Retraitements INS ou partenaires, période du profil de pauvreté (oct.–nov. 2015)
│        classement_poste_a_problemes, culture_suite, elevages_suite (20/10) ;
│        avoirsmenage_apureT, ChefdeMenage, percapita_expenditures (16/11) ; baseindividu (18/11)
│        → Profil de pauvreté 2015 (PDF créé le 19/11/2015) : P0 = 46,3 %
│
├── [WB] Découpage « section par section » par l'INS pour la Banque mondiale (7/1/2016, 06:00–06:58)
│        .do 20160107_ENV15_sectionbysection.do ; 36 sections + Agregats INS ; anonymisation (noms, dates)
│        → documentation DDI Nesstar par la BM (DECDG), 2017-11-08, « Version 01 (novembre 2017) »
│        → catalogue IHSN 7330 (créé le 19/09/2018), microdonnées « Data not available »
│
├── [AFD-c] Bases de travail ultérieures (2016) : depense.indivm (17/02/2016, trace « users\user\documents\achille »),
│        gouvernance (04/11), culture (10/11), logements (23/11), culture.suite (24/11),
│        accesinfrastrutures (09/12), baseindividu.vf (30/12/2016) — variables _merge, idmen, pond ajoutées
│
├── Copie TaxIneQ (Dropbox raw/AFD, mtime 2017-02-01 16:30-16:34 pour 22 fichiers) ; raw/WB (mtime 2016-01-07)
│     └── TaxIneQ : Section H2 réenregistrée (16/10/2017, fmt 118), identifiant_H1_avec_activite (15/10/2017),
│         hhcons2015 (07/05/2020, écrit par 1c-gen-cons-data.do l. 259 dans raw/WB), wip/*.dta (2020)
│
└── [LIS] ci15ih / ci15ip, « ci15: version 7.0 21 Nov 2018 » (libellé de fichier) ; copie Dropbox 2019-11-08
         construit à partir des bases INS par ménage (caractéristiques Stata « ReS_i = hh1 hh2 », libellés
         d'origine g4, h5, f18b…), identifiant renuméroté (hid)
```

Preuves principales :
- Producteur, appuis : IHSN 7330 (« Primary investigators : Institut National de la Statistique » ; « Funding : UNICEF,
  PNUD, Banque Mondiale » ; « Producers (assistance technique) : Afristat, AGEPE, PAM ») ; profil de pauvreté
  (`DOC-ihsn/CIV_Profile de Pauvrete 2015.pdf`, p. 3-4 du texte, § 24-25 p. 16-17).
- Collecte et apurement : profil § 21-25 (formation 5-17/01/2015, collecte 23/01–25/03/2015, atelier Agboville
  11-26/05/2015). Les dates d'entretien de `baseindividu.vf` (`a03jj/mm/aa`, chefs de ménage) vont de janvier à mars
  2015 (1 % à 99 % : 25/01 – 21/03/2015). Le DDI indique 2015-02-02 – 2015-03-02 : **inexact**.
- `.do` WB, l. 1-6 : `version 13.0` ; `global a "D:\ENV14\Apure\"` ; `global p "C:\Users\KOUAME N'GORAN Louis\Desktop\INS_DERI\Filets_Sociaux\ENV15_BM\"`.
  L'auteur est donc un utilisateur de l'INS (dossier `INS_DERI`), qui prépare les données pour la BM (« ENV15_BM »,
  « Filets sociaux »). Fichiers lus : `baseindividu_apure` (18 sections individuelles), `accesinfrastrutures`,
  `actgenrevenu`, `aliment_apureT`, `avoirsmenage_apureT`, `capitasocial`, `choc`, `classemenposteproblem`,
  `culture`, `culture_suite`, `elevage`, `elevages_suite` (deux fois : G2 et G3 sont le même fichier, l. 481-497),
  `gouvernance`, `inventmotifs`, `logements`, `posteconsommation`, `strategiemenages`, `pauv` (→ `Agregats INS`).
- Horodatages Stata des sections WB : 2016-01-07 06:00 à 06:58, conformes au nom du `.do`.
- `hhcons2015.dta` : `1c-gen-cons-data.do` l. 259 `saveold "${micro_c_wb}/hhcons2015.dta"` ; `master.do` l. 34
  `global micro_c_wb "${data}/micro/CIV/raw/WB"`. `weight` = arrondi de la moyenne de `pond` dans le ménage
  (`1a-gen-hh-data.do` l. 149-150) : d'où l'écart de 109 habitants constaté dans la note précédente. **Correction de
  `env-2015-choix-du-lot.md`** : `hhcons2015.weight` n'est pas un « poids ménage officiel du WB ».
- `master.do` l. 9-20 : utilisateurs `leoczajka`, `czajka`, `Robilliard` (racine « Dropbox\AFD TaxIneQ\Projet_Micro_Sim »),
  `mouksit` (« Dropbox (IRD) ») : le nom « AFD » du dossier désigne le projet financé par l'AFD, pas un producteur.

### Sens des dérivations (comparaison des listes de variables, `/tmp/envgen/pairs.py`)

Le `.do` de l'INS ne fait sur les bases ménage que `drop finterview` (et quelques variables de localisation). Les fichiers
AFD qui ont **exactement** les variables de la section WB plus `finterview` sont donc les entrées du `.do` :

| Fichier AFD | Lignes × col. | Section WB | Lecture |
|---|---|---|---|
| actgenrevenu, capitasocial, choc, classemenposteproblem, elevage, elevages.suite, inventmotifs, posteconsommation, strategiemenages | = WB, + `finterview` | F, Q2, Q3, Na, G1, G2/G3, Nb, Na1, Q1 | **entrée du `.do`** (amont) |
| avoirsmenage.apuret (23/05/2015) | 579 979 × 32 | K&O (22) | **entrée du `.do`** : contient `k1x…k4bx finterview b04_district b05_region`, exactement la liste supprimée l. 423 ; le nom INS était `avoirsmenage_apureT` |
| avoirsmenage_apureT (16/11/2015) | 579 979 × 29 | K&O | **dérivé** (sans `finterview`, + `milieu strate`) malgré le nom INS |
| classement_poste_a_problemes, culture_suite, elevages_suite (20/10/2015) | effectifs = WB | Na, H2, G2 | dérivés (+ `milieu strate`, sans `finterview`) |
| culture (10/11/2016) | 19 005 × 40 | H1 = 12 955 × 35 | **autre fichier** (ajoute `idparc`, `idcham`…) ; l'entrée d'origine (12 955 lignes) manque |
| culture.suite (24/11/2016) | 50 732 × 63 | H2 = 15 209 × 26 | autre fichier (fusion, `_merge`) |
| gouvernance (04/11/2016) | 49 444 × 41 | B = 10 027 × 30 | autre fichier (niveau individu, `_merge`) ; l'entrée d'origine manque |
| logements (23/11/2016) | 12 899 × 44 | O (37) | dérivé (+ `cm diplome education idmen pond sexe`) ; l'entrée d'origine manque |
| accesinfrastrutures (09/12/2016) | 232 182 × 16 | P (6) | dérivé (+ `_merge pondn idmen…`) ; l'entrée d'origine manque |
| baseindividu.apure (24/05/2015) | 47 635 × 560 | Section 0, A, C, D, EA-ED, I, Ja, Jb, La-Lg | **entrée du `.do`** (Section A = `.apure` à 100 %, note précédente) |
| pauv (24/05/2015) | 47 635 × 35 | Agregats INS | **entrée du `.do`** (l. 546-556 ; égalité à 100 %) |

Le point (le `.`) des noms AFD remplace un tiret bas du nom INS (`baseindividu_apure` → `baseindividu.apure`,
`elevages_suite` → `elevages.suite`) ; on ignore qui a renommé. Les fichiers à tiret bas présents dans AFD sont,
eux, des versions retravaillées.

`baseindividu.dta` (18/11/2015) puis `baseindividu.vf.dta` (30/12/2016) sont **postérieurs** à `.apure` (24/05/2015)
mais n'ont pas ses valeurs corrigées (233 âges, etc.) : ils descendent d'un état antérieur ou parallèle de la base
individuelle, pas de `.apure`. La note précédente qualifiait `.apure` de « postérieur » : l'horodatage dit l'inverse
(mai 2015, contemporain de l'atelier d'Agboville et de `pauv`). L'ordre réel des corrections reste indécidable (§ e).

## (b) Liste officielle contre fichiers détenus

Source : DDI `https://catalog.ihsn.org/metadata/export/7330/ddi` et API
`https://catalog.ihsn.org/index.php/api/catalog/data_files/CIV_2015_ENV_v01_M` (consultées le 26/12/2026).
38 « fichiers » (`.NSDstat`), comparés aux en-têtes de `WB/*.dta` : **mêmes effectifs et mêmes noms de variables
pour les 35 fichiers présents** (aucun écart, `/tmp/envgen/ddi.py`).

| Fichier officiel (F) | Obs. × var. | Détenu |
|---|---|---|
| F1 `20160107_ENV15_sectionbysection` | 492 × 14 | oui (c'est le `.do`, importé par erreur comme table de 492 lignes) |
| F2 `Agregats INS` | 12 899 × 19 | oui |
| F3-F28 `Section 0`, `A`, `B`, `C`, `D`, `EA`-`ED`, `F`, `G1`-`G3`, `H1`, `H2`, `I`, `Ja`, `Jb`, `K&O`, `La`-`Lg` | conformes | oui (H2 réenregistré en 2017, mêmes 15 209 × 26) |
| **F29 `Section M`** (aliments essentiels) | **1 638 173 × 35** | **non** |
| F30-F37 `Na`, `Na1`, `Nb`, `O`, `P`, `Q1`-`Q3` | conformes | oui |
| **F38 `weight_original`** | **1 075 × 8** (`strate lib_strate grappe pond m n sommedepop env2015`) | **non** |

Hors liste officielle dans `WB/` : `hhcons2015.dta` (TaxIneQ, 2020), `identifiant_H1_avec_activite.dta` (2017).

Variables de `Section M` selon le DDI : `hh1 hh2 mid m1 m1b m2 m3a m3b_nomaliment m3b_codealiment m3_autrealiment m4
m5 m6 m7a m7b m8 m9 m10 m11 m12a … m18 achat autocons don` — consommation par produit, en achats, autoconsommation et
dons, avec quantités et unités. Elle est issue de `aliment_apureT` (`.do` l. 403-416).

Bases nommées dans `AFD/read me.txt` et absentes de tous les lots : `depense_tot_M` (« base pauvreté »),
`aliment_apure`, `aliment_ouiM`, `avoirsmenage_oui`, `avoirsmenage_ouiM`. Entrées du `.do` absentes dans leur état
d'origine : `aliment_apureT`, `culture` (12 955 l.), `gouvernance` (10 027 l.), `logements`, `accesinfrastrutures`,
`culture_suite` et `elevages_suite` (versions avec `finterview`).

**Le projet a eu Section M** : `1c-gen-cons-data.do` l. 764 lit `${micro_c_wb}/Section M.dta` (en commentaire :
`${inafd}\aliment.apuret.dta`) et `1b-gen-inc-data.do` l. 83 lit `${micro_c_afd}/aliment_apureT.dta`. Ces deux fichiers
existaient donc dans le Dropbox du projet en 2019-2020 et ont disparu depuis (absents de `~/Dropbox` et de `~/data`,
recherche par nom du 26/12/2026). `exemple_table_produit_CIV.dta` (07/08/2019, 60 586 × 9 : `id_produit quantite prix
depense id_hh tva tax_*`, 44 produits, 9 216 ménages) **n'est pas** la section M : table-exemple au format du projet,
d'origine non documentée.

## (c) Lot le plus en amont

- **Pour 30 sections sur 38**, l'amont disponible est le couple « base apurée INS de mai 2015 » (`AFD/baseindividu.apure`,
  `pauv`, `avoirsmenage.apuret` et les neuf fichiers à `finterview`) ; les sections WB en sont des extraits anonymisés,
  sans perte autre que les variables d'identification et `finterview`.
- **Pour B, H1, H2, O, P**, l'amont n'est pas détenu dans son état d'origine : les sections WB sont la meilleure version
  (fichiers AFD homonymes = retraitements 2016).
- **Pour M et la pondération d'origine**, rien n'est détenu.
- Le lot WB est la **référence officielle** (c'est la diffusion documentée par l'IHSN et la BM) ; le lot AFD-a est plus
  en amont mais non documenté et partiel.

Ce qui empêche d'être sûr : (i) on ne sait pas si l'INS a produit des versions postérieures à mai 2015 des bases
apurées (les dates de 2016 dans AFD montrent que le travail a continué) ; (ii) `baseindividu.apure01` est illisible ;
(iii) aucun `.do` d'apurement ni de calcul des agrégats (`pauv`) n'est détenu ; (iv) le canal par lequel TaxIneQ a reçu
le dossier AFD (INS ? AFD ? BM ?) n'est écrit nulle part.

## (d) Démarches pour obtenir le lot amont complet (rien n'a été envoyé)

1. **ANStat (ex-INS), centre de calcul** : la page « Liste de nos bases de données disponibles »
   (`https://centredecalcul.anstat.ci/welcome/databasescc`) cite l'ENV 2015 (extrait de moteur de recherche ; page
   protégée par Cloudflare, non lue). Demander : la diffusion officielle v01 complète (les 38 fichiers, dont
   `Section M` et `weight_original`), et si possible les bases apurées `D:\ENV14\Apure\` (`aliment_apureT`,
   `culture`, `gouvernance`, `logements`, `accesinfrastrutures`, `depense_tot_M`) avec les programmes de calcul des
   agrégats et des pondérations corrigées.
2. **Banque mondiale, Microdata Library / équipe Poverty GP Côte d'Ivoire** : l'étude n'est pas dans le catalogue public
   (`api/catalog/CIV_2015_ENV_v01_M` → 404 ; aucun résultat CIV ENV 2015), mais la BM l'a documentée (DECDG, IDNo
   `DDI_CIV_2015_ENV_v01_M_WB`) : elle détient donc les 38 fichiers. Demander l'accès ou le paquet Nesstar.
3. **Membres de TaxIneQ** (A.-S. Robilliard, L. Czajka, IRD/DIAL) : leurs copies de `Section M.dta` et
   `aliment_apureT.dta` (utilisées en 2019-2020), et l'origine du dossier « AFD » (qui l'a transmis, quand).
4. **Historique Dropbox** (fichiers supprimés de `Projet_Micro_Sim/data/micro/CIV/raw/{WB,AFD}`) : restauration
   possible depuis l'interface web si la fenêtre de rétention le permet ; à faire par l'auteur.
5. **LIS** : documentation METIS de `ci15` (source déclarée, date de réception des données INS) ; site LIS lisible
   seulement avec JavaScript, non consulté.

## (e) Indécidable ici

- Qui, entre l'INS, la BM ou l'AFD, a transmis le dossier « AFD » à TaxIneQ, et pourquoi il mêle bases INS de mai 2015
  et bases de travail de 2016.
- Qui a renommé les fichiers (`_` → `.`) et qui a produit les retraitements d'oct. 2015 – déc. 2016 (seul indice :
  chemin `users\user\documents\achille` dans les caractéristiques de `depense.indivm`).
- Quelle version de la base individuelle fait foi (`.apure` corrigé, 24/05/2015, ou la lignée `.dta`/`.vf` qui porte
  les agrégats publiés).
- Contenu de `baseindividu.apure01` (illisible) et de `Section H2` avant son réenregistrement de 2017 (même dimension,
  valeurs non vérifiables).
- Questionnaire : le PDF Dropbox (`20140923_ENV14_Survey_Form_Final.pdf`, « ENV 2014 », « SEPTEMBRE 2014 », 65 p.)
  et celui de l'IHSN (`ENV14_Survey_Form_Atelier1_VF…`, 82 p., même en-tête) sont le questionnaire de l'enquête
  conçue pour 2014 et réalisée en 2015 (pilote avril 2014, rapport `Rapport_ENV14_Pilote_VF.pdf` ; plan de sondage
  « ENV2014 », `ENV15_Echantillonnage.pdf` ; chemins INS `D:\ENV14\`). Qu'il n'ait pas été modifié entre
  septembre 2014 et la collecte n'est pas vérifié (pas de version CAPI détenue) ; les deux PDF n'ont pas été comparés
  page à page.

## Reports

- Comparer les valeurs (pas seulement les variables) des entrées AFD-a et des sections WB correspondantes, hors
  `finterview` (attendu : identité).
- Lire `Section H2` et `identifiant_H1_avec_activite` avec `encoding="latin1"` (les métadonnées se lisent ainsi).
- Mettre à jour `env-2015-choix-du-lot.md` (§ 2 et § 4 : `hhcons2015` est un produit TaxIneQ ; `.apure` date de mai 2015)
  et `PROVENANCE.md` (producteur INS, diffusion v01 BM/IHSN, fichiers manquants) — écriture sous `~/data` à faire avec
  l'accord de l'auteur.

---

## Compléments du 26/12

Lecture seule ; scripts `/tmp/env5*.py` (métadonnées, puis quelques colonnes), non conservés.

### `AFD/baseindividu.apure01.dta` : lisible en partie, endommagé

- pyreadstat échoue (`ReadstatError: Unable to allocate memory`, avec ou sans `encoding='latin1'`) ; **pandas lit
  l'en-tête** et le début des données. En-tête (octets bruts) : format 115 (Stata 12/13), **659 variables ×
  47 635 lignes** (même effectif que `.apure`), horodatage Stata **« 22 Jul 2015 10:52 »** ; mtime Dropbox 2017-02-01
  (copie TaxIneQ, comme le reste du dossier).
- Variables : les 560 de `baseindividu.apure` (aucune ne manque) **plus 99 variables calculées** : `pond`,
  `strate_ancien` (« ancienne stratification »), `hhsize`, indicateurs d'emploi (`pat`, `popemp`, `chom`, `tchom`,
  `empform`, `empinform`, `branchesection*`, `sousemploi`…), consommation personnelle (`conspers*`) et **indicateurs de
  pauvreté** (`deflateur`, `depalim`, `deplog`, `depenseM`, `depense_tete`, `depense_tete_dft`, `seuil`, `P0`, `P1`,
  `P2`) — les mêmes noms que `pauv.dta`.
- **Données endommagées à partir de la ligne 4 533** : les 4 532 premières lignes (grappes 1 à 97, `hh1` croissant,
  `pond` plausible, p. ex. 649,76) se lisent ; au-delà, valeurs absurdes (`hh1` = 4,5e178, `pond` = −2,8e180), soit
  43 082 lignes illisibles ; le bloc qui suit les données ne commence pas par une table d'étiquettes. Fichier tronqué ou
  corrompu à la copie ; pas de réparation possible sans l'original.
- **Place dans l'arbre** : `.apure` (24/05/2015) → **`.apure01` (22/07/2015)** = base individuelle apurée enrichie des
  indicateurs d'emploi et de pauvreté, entre l'atelier d'Agboville et le profil de pauvreté (nov. 2015). Branche AFD-a/b,
  sans équivalent dans le lot WB. `pond` varie à l'intérieur du ménage dans 35 % des ménages (sur les lignes lisibles,
  en partie corrompues : à revérifier sur les 4 532 premières seulement).

### `WB/Section H2.dta` et `WB/identifiant_H1_avec_activite.dta`

- `Section H2` : lisible en `latin1` ; 15 209 × 26 ; horodatage Stata **16/10/2017 10:40** (mtime 09:40, même jour) ;
  identifiants `hh1 hh2 h3iid h8iid` ; 6 849 ménages, tous présents dans `Section H1`. Mêmes dimensions et variables que
  le DDI (déjà établi) ; valeurs d'avant 2017 non vérifiables.
- `identifiant_H1_avec_activite` : 9 765 × 4 (`hh1 hh2 h3iid h8iid`), clés uniques, horodatage **15/10/2017 23:55**
  (veille du réenregistrement de H2). Ses 9 765 clés sont **toutes des parcelles de `Section H1`** (`h3id`, `h8id` ;
  H1 : 12 955 lignes, 12 660 clés distinctes) ; 4 377 seulement figurent dans H2. C'est donc une **sélection des
  parcelles de H1** renommée au format des identifiants de H2, construite par l'utilisateur (TaxIneQ, octobre 2017) ;
  pas un fichier de l'INS ni de la Banque mondiale. Le `.do` qui l'a produit n'a pas été retrouvé.

### NADA de l'ANStat et centre de calcul

- `nada.anstat.ci` ne se résout plus (DNS, 26/12). Copie Wayback du 09/12/2025 : 33 études de 1986 à 2012, sans
  microdonnées ; **pas d'ENV 2015**.
- `centredecalcul.anstat.ci/welcome/databasescc` : 403 Cloudflare (`curl` avec User-Agent navigateur, `web_fetch`) ;
  pas de copie Wayback. Le lot ENV 2015 que pourrait y diffuser l'ANStat reste inconnu.

### Reports et lacunes

1. `baseindividu.apure01` : chercher une copie saine (Dropbox historique, membres de TaxIneQ) ; en attendant, ne lire
   que les 4 532 premières lignes, et comparer `P0`, `pond`, `depense_tete` avec `pauv.dta` sur ce bloc.
2. `identifiant_H1_avec_activite` : retrouver le `.do` TaxIneQ (dépôt du projet, octobre 2017) pour savoir à quoi sert
   la sélection.
3. Centre de calcul ANStat : consultation par un navigateur humain.

## Centre de calcul de l'ANStat, vu dans le navigateur de l'auteur (26/12)

- `https://centredecalcul.anstat.ci/` s'affiche dans un navigateur (Cloudflare ne bloque que les accès automatiques) ;
  l'ancienne adresse `…/welcome/databasescc` renvoie une erreur 404 (page déplacée).
- « Plateforme officielle de l'ANStat », « Microdonnées sécurisées » : recensements, enquêtes ménages, données d'entreprises,
  données individuelles anonymisées mises à disposition des chercheurs, administrations et partenaires « dans un cadre
  conventionné ».
- Accès en quatre étapes : (1) compte (identité, institution de rattachement) ; (2) projet de recherche décrivant les bases
  demandées, examiné par l'ANStat ; (3) convention d'accès (confidentialité, conditions d'usage) ; (4) travail dans un
  environnement sécurisé, « Web, VM ou sur site », fixé par la convention selon la sensibilité de la base.
- Le catalogue n'a pas chargé (« Impossible de charger les dernières bases pour le moment ») : présence de l'ENV 2015 et de
  sa `Section M` **non vérifiée**.
- Conséquence probable : l'amont détenu par l'ANStat se consulte dans son environnement, sans téléchargement ; une chaîne de
  microsimulation locale ne pourrait pas l'utiliser telle quelle. À vérifier dans le catalogue et la FAQ (mode d'accès par
  base) avant de rédiger une demande. Aucun compte créé, rien soumis.

