# Généalogie des microdonnées d'enquêtes ménages — EHCVM 2018-2019, EHCVM 2021-2022, EPAM 1985-1988

Date : 26/12/2026. Enquête en lecture seule (métadonnées, archives, catalogues en ligne). L'ENV 2015 est traitée à part
(`env-2015-genealogie.md`). Racine des données : `~/data/cote_d_ivoire/` (abrégée `D/`).

Principe appliqué : partir du lot le plus en amont, comprendre qui l'a produit et retraité, vérifier qu'on l'a en entier.

## Contrôles communs (faits vérifiés)

- **Extraits = archives.** Pour les 6 lots, chaque fichier de l'archive Stata a été comparé à son extrait par CRC32
  (script `/tmp/crc.py`) : EHCVM 2018 52/52 identiques, EHCVM 2021 58/58, EPAM 1985 157/157, 1986 167/167,
  1987 167/167, 1988 164/164 (le membre restant est le répertoire `CI8588DTA/`). Aucun extrait retouché.
- **`collection/` n'est pas un retraitement.** Ce sont des liens symboliques vers les `.dta` extraits
  (`ls -la D/*/*/collection`), lus par openfisca-survey-manager via `~/.config/openfisca-survey-manager/raw_data.ini`
  (sections `[ehcvm_cote_d_ivoire]` et `[epam]`). Le transcodage (cp1252, cp850) se fait à la lecture, pas sur disque.
- **Fichiers attendus contre détenus.** `documentation/microdonnees/conformite.csv` (outil `ppg-microdata`, 21/12)
  compare chaque lot au dictionnaire du JSON de la Banque mondiale (`liste_fichiers_donnees_dictionnaire.csv`) :
  nom, lignes, variables. Résultats relus ci-dessous.

---

## 1. EHCVM 2018-2019 (EHCVM-1)

### (a) Arbre et versions

- **Producteur primaire** : Institut national de la statistique (INS, aujourd'hui ANStat), « Primary investigator » et
  collecteur (JSON `study_desc.authoring_entity`, `method.data_collection.data_collectors`). CAPI, deux vagues
  (09-12/2018, 04-07/2019).
- **Appuis** : Commission de l'UEMOA et Banque mondiale, « Collaborated in design, implementation and analysis » ;
  financement Banque mondiale (`production_statement`). Programme PHMECV de l'UEMOA, projet Banque mondiale P153702.
- **Diffuseurs** :
  1. Microdata Library de la Banque mondiale, catalogue 4292, `CIV_2018_EHCVM_v03_M`, DOI 10.48529/chq2-tz36 ; page
     « Created Feb 09, 2022 · Updated Nov 13, 2026 » (https://microdata.worldbank.org/catalog/4292, lue le 26/12).
  2. NADA du PHMECV (UEMOA), catalogue 45, `CIV-PHMECV-V1.0`, créé et modifié le 13/04/2021
     (https://phmecv.uemoa.int/nada/index.php/catalog/45). **Lot différent** : son dictionnaire ne compte que 4 fichiers,
     tous construits (`ehcvm_conso`, `ehcvm_individu`, `ehcvm_menage`, `ehcvm_welfare` ; mêmes effectifs que la Banque :
     692 906, 61 116, 12 992, 12 992). En revanche sa documentation publie des questionnaires absents de la Banque :
     **NSU** (unités non standard) et **PRIX** (relevé de prix), CAPI et Excel, vagues 1 et 2 (`/catalog/45/related-materials`).
  3. IHSN, catalogue 10258 : métadonnées `CIV_2018_EHCVM_v02_M` (version antérieure ; l'IHSN ne diffuse pas les données).
  4. NADA national de l'ANStat (nada.anstat.ci) : **injoignable** le 26/12 (échec de connexion, trois URL) ; contenu inconnu.
- **Versions** (JSON `version_statement.version_notes`, identiques à la page en ligne) :
  - v01 : sections du questionnaire + fichiers construits `ehcvm_ponderations`, `ehcvm_individu`, `ehcvm_menage`,
    `ehcvm_welfare` (la note omet `ehcvm_conso`, pourtant daté comme eux) ;
  - v02 : ajout de `grappe_gps_civ2018` ;
  - v03 (DDI du 13/11/2026) : sections mises à jour `s00_me`, `s01_me`, `s06_me`, `s10_2_me`, `s16a_me`, `s16c_me`,
    `s04_co`.
  Les dates des membres de l'archive Stata le confirment (`zipinfo`, script `/tmp/zd.py`) : 44 fichiers du 05-07/02/2022
  (v01), `grappe_gps` du 30/08/2022 (v02), les 7 fichiers de la v03 des 02 et 07/11/2026.
- **Nous détenons la dernière version (v03)**, téléchargée le 21/12/2026 dans les trois formats (`D/ehcvm/2018/PROVENANCE.txt`).

### (b) Fichiers officiels contre détenus

52 fichiers au dictionnaire (46 sections `s*_me`/`s*_co`, `grappe_gps`, 5 `ehcvm_*`) ; 52 dans chaque archive
(Stata, SPSS, CSV) et 52 extraits ; lignes et variables conformes partout (`conformite.csv` : 208 lignes « True »).
Rien de manquant ni en trop au regard du dictionnaire.

### (c) Brut contre dérivé ; usage par le pipeline

- **Sections brutes** (apurées, anonymisées) : `s00_me` à `s20_me`, `s00a_co` à `s05_co`. `s00_me` compte 12 992
  ménages, soit exactement l'échantillon final de `ehcvm_welfare` : les sections diffusées sont déjà réduites aux
  ménages retenus (pas de trace des non-réponses).
- **Construits** : `ehcvm_conso` (agrégats de consommation par produit × mode), `ehcvm_welfare` (bien-être),
  `ehcvm_individu`, `ehcvm_menage`, `ehcvm_ponderations` (une pondération par grappe, 1 084 lignes), `grappe_gps`
  (coordonnées déplacées). Le JSON (`data_files[].description`) les décrit mais ne nomme pas leur constructeur ;
  la note v01 « Additional data » et la page indiquent seulement INS + UEMOA + Banque mondiale. Aucun programme Stata
  de construction n'a été trouvé publié (recherche bornée : Microdata Library, NADA PHMECV, GitHub).
- **Reconstruction depuis le brut : impossible en l'état.** La conversion des quantités en unités non standard et les
  prix proviennent des enquêtes NSU et PRIX, dont les questionnaires sont publiés (NADA PHMECV) mais **pas les données**
  (ni à la Banque ni au PHMECV en 2018 ; elles le sont en 2021 : `ehcvm_nsu`, `ehcvm_prix`).
- **Fragilité de version** : la v03 a remplacé 7 sections (dont `s01_me`, le module individuel) en novembre 2026 sans
  republier les fichiers construits (datés de février 2022). Les fichiers construits peuvent donc ne plus correspondre
  exactement aux sections diffusées. Mesuré le 26/12 : cohérents (section 4).
- **Pipeline** (builder EHCVM d'openfisca-ceq-afrique-ouest, code dans les worktrees, p. ex.
  `~/projets/afrique-ouest-lab28/openfisca_ceq_afrique_ouest/data/ehcvm/` @ 4fe3610) : **mixte**. Il lit les
  construits `ehcvm_welfare` (périmètre et contrôle, 12 appels), `ehcvm_conso` (consommation, 7), `ehcvm_individu`
  (2) et les sections brutes `s01`, `s02`, `s04`, `s05`, `s10_2`, `s11`, `s12`, `s13a_2`, `s15`, `s16b-c`, `s17`,
  `s18_*` (revenus, transferts, durables). Plan : `~/projets/openfisca-ceq-afrique-ouest/docs/notes/plan-ehcvm-taxineq.md`.

### (d) Verdict

**Le lot détenu est le lot complet de la Banque mondiale, dernière version (v03)**, sans altération. Ce n'est pas
l'amont absolu : (1) les sections sont la version publique (apurée, anonymisée, réduite à l'échantillon final) ;
(2) les données des enquêtes NSU et PRIX de 2018, nécessaires pour reconstruire `ehcvm_conso`, ne sont pas diffusées ;
(3) les programmes de construction des fichiers `ehcvm_*` ne sont pas publiés. À obtenir, si l'on veut l'amont :
auprès de l'ANStat (ins.rci.diffusion@gmail.com, contact du JSON) ou de l'équipe PHMECV/Banque mondiale, les bases NSU
et PRIX 2018 et les programmes de l'agrégat de bien-être. Pas d'action requise pour le pipeline actuel.

### (e) Indécidables

- Le NADA de l'ANStat propose-t-il un autre lot (non anonymisé, ou avec NSU/PRIX) ? Site injoignable.
- (Tranché le 26/12 : les construits de 2022 sont cohérents avec les sections v03 sur les identifiants, effectifs,
  sexe, âge, région, milieu et taille ; voir section 4. Le contenu des autres variables modifiées reste inconnu.)
- Qui, exactement, a construit les `ehcvm_*` (équipe pauvreté Banque mondiale, INS, PHMECV) : la documentation ne le dit pas.

---

## 2. EHCVM 2021-2022 (EHCVM-2)

### (a) Arbre et versions

- **Producteur primaire** : INS (« Primary investigator », « Access authority ») ; CAPI ; vagues 11/2021-01/2022 et
  04-07/2022. Même échantillon de grappes que 2018, avec panel partiel (variable `PanelHH` de `s00_me`, `panel` de
  `ehcvm_ponderations`).
- **Appuis** : Commission de l'UEMOA, Banque mondiale (conception, analyse, financement) ; **déposant** : Banque
  mondiale (`distribution_statement.depositor`).
- **Diffuseurs** :
  1. Microdata Library, catalogue 6273, `CIV_2021_EHCVM-2_v02_M`, « Created Aug 02, 2024 · Updated Nov 19, 2026 »
     (https://microdata.worldbank.org/catalog/6273). Pas de note de version dans le JSON ; seulement
     « Version 02 (November 2026). Dataset updates. » (`doc_desc.version_statement`).
  2. NADA PHMECV (UEMOA), catalogue 61, `CIV-EHCVM-V2.0`, créé et modifié le 20/11/2023
     (https://phmecv.uemoa.int/nada/index.php/catalog/61) : dictionnaire vide en ligne, questionnaires ménage Excel
     seulement (déjà détenus : `documentation/questionnaires-uemoa/`). Liste du catalogue : 12 965 ménages, 64 491
     individus (= `ehcvm_welfare`, `ehcvm_individu`). Contenu téléchargeable non vu (page d'accès vide sans connexion).
  3. NADA ANStat : injoignable (voir 2018).
- **Versions** : v01 (août 2024 ; l'index d'un moteur de recherche affiche encore `CIV_2021_EHCVM-2_v01_M`) puis v02
  (19/11/2026). D'après les dates de l'archive Stata : 43 fichiers du 02/08/2024 (v01 inchangés), **15 fichiers
  remplacés le 19/11/2026** : `ehcvm_nsu`, `s00_co`, `s01_me`, `s02_me`, `s03_me`, `s04_co`, `s04a_me`, `s06_me`,
  `s10b_me`, `s11_me`, `s14b_me`, `s15_me`, `s16a_me`, `s20b_1_me`, `s20c_me`. Ce que ces mises à jour changent
  n'est documenté nulle part.
- **Nous détenons la dernière version (v02)**, téléchargée le 21/12/2026 par l'utilisateur (`D/ehcvm/2021/PROVENANCE.txt`).

### (b) Fichiers officiels contre détenus

58 fichiers au dictionnaire (49 sections, `calorie_conversion_wa_2021`, 8 `ehcvm_*`) ; 58 dans les archives Stata 14
et CSV et 58 extraits ; tous conformes (`conformite.csv` : 174 « True »). Pas d'archive SPSS (non proposée selon
PROVENANCE).

### (c) Brut contre dérivé ; usage par le pipeline

- **Sections brutes** : `s00_me` à `s20c_me`, `s00_co` à `s04_co`. Contrairement à 2018, `s00_me` garde **13 693
  ménages** (tous les ménages enquêtés, 6 835 + 6 858) ; 728 ne sont pas dans l'analyse.
- **Données d'enquêtes annexes, peu transformées** (identifiants CAPI `interview__key`) : `ehcvm_prix` (relevé de prix,
  1 540 421 lignes) et `ehcvm_nsu` (relevés des unités non standard sur les marchés, 53 078 lignes). Malgré leur préfixe,
  ce sont les bases des enquêtes PRIX et NSU.
- **Construits** : `ehcvm_conso`, `ehcvm_welfare` (12 965 ménages), `ehcvm_individu` (64 491), `ehcvm_menage`,
  `ehcvm_ponderations` (12 965 ménages, 13 variantes de poids : lissées, brutes, calées sur le RGPH 2014 ou 2021),
  `ehcvm_ihpc` (60 mois d'indice des prix), `calorie_conversion_wa_2021` (table régionale).
  Constructeur non nommé ; aucun programme publié trouvé.
- **Anomalie du fichier construit `ehcvm_menage`** (vérifiée, lecture de 3 colonnes) : 13 863 lignes dont **898 sans
  grappe ni numéro de ménage** (`grappe`, `menage`, `vague` manquants ; `hhid` présent et unique, autres colonnes
  renseignées ; revérifié le 26/12) ; les 12 965 lignes restantes = ménages de `ehcvm_welfare`.
  Déjà relevé sans explication dans le plan CEQ (« 898 ménages de ehcvm_menage absents de welfare »).
  **Explication (vérifiée le 26/12, lecture des identifiants de tous les fichiers ménage)** : ce sont des **artefacts de
  fusion avec le module des chocs**, pas des ménages. (1) Dans ces 898 lignes, toutes les variables de logement et
  d'élevage sont vides ; seules sont remplies les indicatrices de biens durables (`tv`… `car`, toutes à 0, valeur par
  défaut du programme) et de chocs (`sh_*`, dont 18 `sh_co_natu` = 1). (2) `hhid` = `grappe`×100 + `menage` (vérifié sur
  les 12 965 autres lignes) ; décodés ainsi, 282 des 898 sont des ménages de `s00_me` marqués « Non rempli »
  (`s00q08` = 3 ; il y en a 728) et 616 ne figurent dans aucune section, hormis 80 dans `s14b_me`. (3) `s14b_me` (chocs,
  liste CAPI préremplie d'environ 22 chocs par ménage) est le seul fichier, avec `s00_me`, à contenir des ménages hors
  échantillon final : 13 662 couples grappe-ménage (282 non remplis, 80 hors `s00_me`, 330 lignes à numéro de ménage
  supérieur à 96, jusqu'à 220, hors de la plage de `s00_me`) et 1 408 lignes sans numéro de ménage ; 206 ménages de
  `ehcvm_welfare` n'y ont aucune ligne ; leurs
  lignes sont vides sauf le code du choc. (4) Le reste (536 identifiants, et 13 des 18 chocs naturels déclarés) ne se
  retrouve dans aucun fichier v02 : `s14b_me` fait partie des 15 fichiers remplacés en novembre 2026, et `ehcvm_menage`
  (août 2024) a donc été construit sur la `s14b_me` v01, qui contenait davantage de ces ménages fantômes. Conséquence :
  filtrer `ehcvm_menage` sur `ehcvm_welfare` (jointure interne) ; le builder CEQ ne lit pas `ehcvm_menage`, sans effet
  sur le pipeline. Signalement possible à la Banque mondiale (envoi soumis à accord), sans urgence.
- **Reconstruction depuis le brut** : possible en principe (sections + PRIX + NSU + IHPC + calories sont diffusés),
  mais sans les programmes de la Banque/INS il faudrait réécrire la méthode à partir du rapport méthodologique.
- **Pipeline** : même builder mixte qu'en 2018 (construits `ehcvm_welfare`, `ehcvm_conso`, `ehcvm_individu` ;
  sections brutes `s01`, `s02`, `s04b`, `s05`, `s10b`, `s11`, `s12`, `s13_2`, `s15`, `s16b-d`, `s17`, `s18_1` à
  `s18_5`). Contrôle publié : consommation pondérée = `dtot` de `ehcvm_welfare`
  (https://github.com/openfisca/openfisca-cote-d-ivoire/pull/103).
- **Fragilité de version** : la v02 a remplacé 15 fichiers, dont `s01_me`, `s04a_me`, `s11_me`, `s15_me`, lus par le
  pipeline, sans republier `ehcvm_conso`/`ehcvm_welfare` (août 2024). Les empreintes de la garde CEQ datent d'après le
  téléchargement du 21/12/2026 : elles portent sur la v02.

### (d) Verdict

**Lot complet de la Banque mondiale, dernière version (v02)**, sans altération. Plus proche de l'amont qu'en 2018
(non-répondants conservés, enquêtes PRIX et NSU diffusées). Restent hors de portée : la version interne non anonymisée,
les programmes de construction, et le journal des changements v01 → v02. À demander, si besoin, à l'ANStat ou à la
Banque mondiale (contact du JSON) : notes de version v02 et programmes de l'agrégat.

### (e) Indécidables

- Nature des corrections v02 (15 fichiers) : aucune note ; on ne détient pas la v01 pour comparer.
- (Tranché le 26/12 : les 898 lignes vides de `ehcvm_menage` viennent de la fusion avec la `s14b_me` v01, voir (c).)
- Contenu du lot PHMECV 61 et du NADA ANStat.

---

## 3. EPAM 1985-1988 (Côte d'Ivoire Living Standards Survey, CILSS)

### (a) Arbre et versions

- **Producteur primaire** : Direction de la Statistique, ministère de l'Économie et des Finances (JSON `authoring_entity`) ;
  enquête permanente, 4 vagues annuelles avec panel tournant (moitié des ménages revisitée l'année suivante).
- **Appui** : Banque mondiale, assistance technique (programme LSMS ; unité SDA Afrique puis PRDPH).
- **Retraitements Banque mondiale documentés** (`D/epam/1985/documentation/CIINFO.pdf`, « Basic information for users »,
  préparé par M. Venkataraman pour PRDPH ; données « organisées et téléchargées » par D. Jolliffe) :
  - fichiers des sections « raw » : « No data manipulations have been performed on any of these data files » (annexe B) ;
  - **sauf** les sections 10A1 et 10A2 de 1987-1988, saisies à Washington : 45 observations de 24 ménages mal datées ont été
    déplacées dans le bon fichier ; « earlier versions of the same data would not contain these corrections » (chap. VI) ;
  - **construits** (chap. VII) : pondérations correctrices `WEIGHT8x`, agrégats de revenu `HHINC8x` et de dépense
    `HHEXP8x`, fichiers panel ; produits par le projet de recherche RPO 675-26 (« Poverty and the Social Dimensions of
    Structural Adjustment in Côte d'Ivoire ») ; agrégats construits par A. McKay, M. Johnson et J. Round, documentés par
    Oh et Venkataraman (1992), y compris l'apurement et le traitement des valeurs aberrantes.
- **Diffuseur** : Microdata Library, catalogues 83 (1985), 84 (1986), 85 (1987), 82 (1988), références
  `CIV_198x_EPAM_v01_M` ; « Created Mar 23, 2011 · Updated Jan 30, 2020 » pour les quatre (pages lues le 26/12) ;
  DDI « Version 02 (March 2011) » / « Version 0.2 (March 2011) » (`doc_desc.version_statement`) ; pas de note de
  version des données. Historiquement : diffusion sur disquettes par l'unité LSMS contre accord du gouvernement ivoirien
  (CIINFO, annexe A).
- **Dates des fichiers** (archives Stata, `/tmp/ze.py`) : 1992-1994 pour les données (format Stata 4), 2009 pour
  5-6 fichiers de reconditionnement, 2013 pour le répertoire `CI8588DTA/`. Les données détenues sont donc les fichiers
  préparés par la Banque au début des années 1990, reconditionnés en 2009-2013, inchangés depuis.
- **Nous détenons la version en ligne** (seule version publiée). Aucun autre diffuseur repéré (IHSN, ANStat non vérifiés).

### (b) Fichiers officiels contre détenus

| Vague | Dictionnaire | Détenus (extrait Stata) | Écarts |
|---|---|---|---|
| 1985 | 109 | 109 | `WEIGHT85` : `_freq_`, `_type_` au lieu de `freq_`, `type_` (nom seulement) |
| 1986 | 114 | 114 | idem `WEIGHT86` |
| 1987 | 112 | 112 | idem `WEIGHT87` |
| 1988 | 110 | 110 | idem `WEIGHT88` ; `HLTHADMIN` du dictionnaire = `CI8588DTA/hlthadm.dta` |

Lignes et variables conformes pour tous les autres fichiers (`conformite.csv`). Les « False » nombreux des lots
`CI8588DTA/*.zip` et `*_ASCII.zip` viennent de ce que chaque sous-archive ne contient qu'une partie du dictionnaire
(ou des noms en minuscules), pas d'un manque. Les fichiers communs aux quatre vagues (`CI8588DTA` : écoles,
pluie, panels `SET*`, `hlthadm`, recensement) sont identiques d'une année à l'autre (SHA-256).

Contre la liste d'origine (CIINFO, annexe B) : tous les jeux annoncés sont présents (sections, communauté, prix
1985-1987 — pas de prix en 1988, comme annoncé —, `HFAC` 1987, santé et écoles administratives, recensement, agrégats,
pondérations, pluie, panel), **à un nom près** : l'annexe B annonce `F02BN` pour 1985, le lot a `F02B`. Tranché le
26/12 (lecture de CIFRINFO p. 64-65 et des archives) : **simple écart de nom, même contenu**. (1) La version française
(CIFRINFO, tableau « Noms des fichiers des données EPAM auprès des ménages ») porte aussi `F02BN`, et c'est le seul
nom de la table qui diffère du lot ; (2) les trois archives 1985 (ASCII, SAS, Stata) livrent toutes `F02B` (`.DAT`,
`.DCT`, `.SSP`, `.DTA`) daté du 24/02/1994, et le DDI 2011 comme le dictionnaire ne connaissent que `F02B` ;
(3) `F02B` 1985 compte 1 588 lignes, l'effectif des ménages de 1985 (CIFRINFO : « 1985 contiennent 1588 ménages »), et
ses 42 variables sont celles de la section 2B (logement) de 1987 moins `ownhhs`, `ownhhr`, `ownhhru`, soit les
questions Q.33-Q.34 ajoutées en 1986 (CIFRINFO, « Modifications apportées à la section 2 (1986) »). Le suffixe `N`
est donc une trace de nommage de travail (« new » ?) ; la raison exacte reste inconnue et sans effet. Archive ASCII de 1988 absente (seules SAS et Stata détenues) : mêmes données, sans effet.

### (c) Brut contre dérivé ; usage par le pipeline

- **Bruts** : `F00A`… `F17` (1985-1987), `SEC00A`… `SEC17` (1988), `COMM8x`, `PRICE8x`, `HFAC`, fichiers
  administratifs (`PRIMARY`, `SECOND`, `INSPECT`, `HLTHADM`), `COTERAIN`, tables du recensement (`census`).
- **Construits** : `HHEXP8x`, `HHINC8x`, `WEIGHT8x` (RPO 675-26), `SET01`… `SET14` et `SET*IND` (panels),
  `CMEDUC8x`/`CMHLTH8x` (résumés du questionnaire communautaire). Reconstructibles en principe depuis les sections,
  avec Oh et Venkataraman (1992). **`cot22.pdf` est bien ce document** (OCR de la page de titre, 26/12) : Gi-Taik Oh et
  Meera Venkataraman, *Construction of Analytic Variables and Data Sets Using Data from the Côte d'Ivoire Living
  Standards Survey 1985-88. Concepts, Methodology and Documentation*, Poverty and Social Policy Division, Technical
  Department, Africa Region, Banque mondiale, 20 septembre 1992 ; produit du projet RPO 675-26, ensembles de revenu et
  de dépense « developed and constructed » par Andrew McKay et Martin Johnson (scan de 67 p., numérisé en 1999).
  Pas de programme publié.
- **Construction des agrégats** (CIFRINFO, chap. VII, p. 59-61) : revenu total = salaires + revenu agricole −
  dépréciation du matériel agricole + revenu non agricole + dépréciation des biens non agricoles + loyers + bourses +
  transferts + autres ; dépense totale = alimentation achetée + autoconsommation alimentaire et non alimentaire +
  autres dépenses + transferts versés + salaires versés en nature ; loyer imputé aux propriétaires par équation
  hédonique ; valeur d'usage des biens durables par calendrier de dépréciation (âge, durée de vie). **Mise en garde du
  producteur** : les valeurs extrêmes ont été retirées à deux niveaux de l'agrégation, et seuls les agrégats (pas les
  sous-agrégats) ont été publiés « puisque [ce sont] les seuls pourvus d'une documentation ». Contrôle des effectifs
  (vérifié, lecture des `.DTA`) : `HHEXP8x` = 1 588 / 1 600 / 1 600 / 1 600 lignes et `hhinc` non manquant = 1 573 /
  1 591 / 1 579 / 1 588 (fichiers `HHINC8x` de 1 584 / 1 598 / 1 594 / 1 599 lignes), exactement le tableau de
  CIFRINFO p. 61 : les agrégats détenus sont ceux que décrit la documentation.
- **Pipeline** : l'EPAM n'est pas employée par la chaîne CEQ (« hors périmètre CEQ »,
  `roadmap/docs/notes/ceq-architecture-options-v2.md`) ; seule la collection survey-manager est déclarée.

### (d) Verdict

**Lot complet tel que diffusé par la Banque mondiale** (les quatre vagues, tous les fichiers annoncés en 1996-1999
par CIINFO ; l'écart `F02BN`/`F02B` est un écart de nom). L'amont absolu — fichiers de saisie de la Direction de la Statistique, versions
antérieures à la correction de la section 10A, données de prix PCI (« not available for public use ») et IPC
1986-1988 (à demander à l'INS selon CIINFO) — n'est plus accessible par ce canal ; ce n'est utile que pour un travail
historique.

### (e) Indécidables

- Existence d'un lot conservé par l'ANStat (archives nationales) différent de celui de la Banque.
- Sous-agrégats et données avant retrait des valeurs extrêmes : non publiés (RPO 675-26), sans doute perdus.
- (Tranchés le 26/12 : `F02BN` = `F02B` ; `cot22.pdf` = Oh et Venkataraman, 1992.)

---

## 4. Cohérence des fichiers construits avec les sections remplacées (EHCVM, 26/12)

Test (script `/tmp/coh/coh*.py`, lecture de colonnes seulement) : les fichiers construits `ehcvm_*` (février 2022 pour
2018, août 2024 pour 2021) contre les sections remplacées ensuite (2018 v03 : 7 ; 2021 v02 : 15).

| Contrôle | 2018 (v03) | 2021 (v02) |
|---|---|---|
| Ménages de `ehcvm_welfare` présents dans chaque section ménage remplacée | tous (`s00`, `s01`, `s06` : 12 992/12 992 ; `s10_2`, `s16a`, `s16c` : sous-ensembles filtrés, aucun ménage hors welfare) | tous (12 965/12 965), sauf `s14b_me` : 12 759 (+ 903 hors welfare, voir 2(c)) |
| Grappes des sections communautaires remplacées | `s04_co` : 821 grappes, toutes dans welfare | `s00_co`, `s04_co` : 1 081/1 081 |
| Individus `ehcvm_individu` contre `s01_me` (ménage, numéro) | 61 116 = 61 116, appariement complet | 64 491 = 64 491 ; 64 405 appariés, 86 non |
| Sexe (`sexe` contre `s01q01`) | 100 % | 100 % |
| Âge (`age` contre `s01q04a` quand déclaré, sinon année de naissance ± 1) | 100 % | 100 % |
| Région, milieu (`ehcvm_welfare` contre `s00q01`, `s00q04`) | 100 %, 1 ménage à milieu différent (grappe 648, ménage 16 : 2 contre 1) | 100 % |
| `hhsize` = résidents de `ehcvm_individu` | 100 % | 100 % |

Les 86 non-appariés de 2021 sont 86 ménages dont la liste `s01_me` n'a pas de membre 1 : le chef y figure au rang 2
à 11, et `ehcvm_individu` le renumérote 1 (même sexe, même âge, `lien` = 1 des deux côtés). C'est une convention de
construction, pas une incohérence ; un appariement individuel doit passer par le lien de parenté pour ces ménages.
`ehcvm_nsu` (2021) n'a pas d'identifiant de grappe : non testé.

**Verdict** : les remplacements v03/v02 n'ont touché ni les identifiants, ni les effectifs, ni les variables
démographiques de base ; les construits restent utilisables avec les sections actuelles. Ce que les remplacements ont
changé reste inconnu (pas de version antérieure détenue pour comparer).

---

## Synthèse

| Enquête | Lot détenu | Dernière version ? | Complet au regard du diffuseur ? | Amont absolu ? | Pipeline CEQ |
|---|---|---|---|---|---|
| EHCVM 2018 | BM 4292 v03 (3 formats) | oui (13/11/2026) | oui, 52/52 | non : NSU et PRIX 2018 non diffusés, programmes non publiés | mixte (brut + `ehcvm_welfare/conso/individu`) |
| EHCVM 2021 | BM 6273 v02 (Stata, CSV) | oui (19/11/2026) | oui, 58/58 | presque : PRIX et NSU diffusés ; programmes et notes v02 absents | mixte |
| EPAM 1985-88 | BM 83/84/85/82 | oui (seule version) | oui (`F02BN` = `F02B`) | non : saisies d'origine hors d'atteinte | non employée |

## Reports (à verser au backlog)

1. ~~Tester la cohérence des construits EHCVM avec les sections remplacées~~ — fait le 26/12 (section 4) ; reste :
   les 86 chefs renumérotés de 2021 à signaler au builder CEQ s'il apparie `s01_me` et `ehcvm_individu` par numéro.
2. ~~Expliquer les 898 lignes de `ehcvm_menage_civ2021`~~ — fait le 26/12 (artefact de fusion avec `s14b_me` v01) ;
   signalement à la Banque mondiale possible, soumis à accord, à grouper avec les autres demandes aux tiers.
3. Retenter le NADA de l'ANStat (nada.anstat.ci) et consulter le contenu téléchargeable des catalogues PHMECV 45 et 61
   (connexion requise).
4. Demander (accord requis, envoi à un tiers) à l'ANStat ou à la Banque : bases NSU et PRIX 2018, programmes de
   l'agrégat de bien-être EHCVM, journal des changements v02 (2021) et v03 (2018).
5. ~~EPAM : ouvrir `cot22.pdf` et `CIFRINFO.pdf`~~ — fait le 26/12 (section 3).

---

## Compléments du 26/12

Lecture seule ; scripts `/tmp/eh21*.py`, `/tmp/eh3*.py` (pyreadstat, colonnes choisies), OCR `/tmp/epam/` (tesseract
sur `pdftoppm -r 200`), non conservés. Identifiant ménage vérifié : `hhid = grappe × 100 + menage` (100 % des lignes de
`ehcvm_welfare` 2018 et 2021).

### EPAM : `F02BN` et constructeurs des agrégats (reports 5 et § 3 (e))

- **`cot22.pdf` identifié** (scan de 67 p., OCR p. 1-2) : Gi-Taik Oh et Meera Venkataraman, *Construction of Analytic
  Variables and Data Sets Using Data from the Côte d'Ivoire Living Standards Survey 1985-88. Concepts, Methodology and
  Documentation*, Banque mondiale, Africa Region, Technical Department, Poverty and Social Policy Division,
  **20 septembre 1992** ; produit du projet RPO 675-26. Le fichier est identique d'une vague à l'autre (`cmp`).
- **Qui a construit quoi** (cot22, remerciements et ch. II-IV) :
  - agrégats de revenu et de dépense : « Andrew McKay and Martin Johnson who developed and constructed many of the
    underlying Income and Expenditure data sets » ; méthode décrite dans Johnson, McKay et Round (1990) ; Oh et
    Venkataraman documentent, sous la direction de C. Grootaert ;
  - apurement (ch. III, p. 26 et fig. 2.2) : valeurs aberrantes = plus de 5 écarts-types de la moyenne nationale
    (variables du questionnaire) ou régionale (Abidjan, autres villes, rural ; agrégats), inspection visuelle sous
    30 observations, imputation de certaines valeurs ; quelques dizaines de cas par an ;
  - pondérations correctrices (ch. IV, p. 31-43) : trois jeux, car le plan de sondage a changé en 1987 (« bloc 1 » =
    1985, 1986 et la moitié panel de 1987 ; « bloc 2 » = reste de 1987 et 1988) : (i) poids Abidjan par grappe
    (sur-échantillonnage des riches, erreur au tirage des grappes), **calculés par C. Scott, consultant** (note 3,
    p. 32) ; (ii) poids régionaux du bloc 2, calés sur le recensement de 1988 (sur-échantillonnage urbain) ; (iii) poids
    de taille de ménage du bloc 1 (listage limité à 64 ménages par grappe en 1984, biais vers les grands logements),
    rapport des distributions de taille bloc 2 / bloc 1 par région (tableaux p. 37-41). Fichier d'origine `ALLWAITS`
    (SAS) : `CSWAITN`, `PSUWAITN`, `SIZWAITN`, `CSSIZWTN`, poids combiné (p. 43) ; **ce sont exactement les variables
    de `WEIGHT85.DTA`** (`cswaitn psuwaitn sizwait cssizwtn allwaitn`… + `_type_ _freq_`, restes d'un `PROC SUMMARY`) ;
  - ch. V : indice régional des prix (Paasche, Abidjan = 100) et IPC du FMI ; ch. VI : fichiers panel.
  Les fichiers du projet étaient en SAS, nommés `<contenu> CI85/CILS2/CI87/CI88` ; la Banque les a renommés
  (`HHINC85`, `WEIGHT85`…) au reconditionnement de 1994.
- **`F02BN` contre `F02B` (1985)** : la liste « Noms des fichiers » figure à l'identique dans `CIFRINFO.pdf` (p. 65,
  version française du 08/08/1996) et `CIINFO.pdf` ; aucune autre mention de `F02BN` dans les deux textes. Le dictionnaire
  BM et les trois archives (Stata, SAS, ASCII, toutes du 24/02/1994) portent `F02B` (1 588 × 42). Indice : dans
  `F02B` 1985, les variables de valeur (`vrentc vrentk vmortg waterdp waterdd elecp`) sont en tête du fichier, alors
  qu'en 1987 elles sont à leur place dans l'ordre du questionnaire (`F02B.VAR` comparés) : le fichier 1985 a été
  **reconstruit** (variables recalculées puis fusionnées), d'où probablement le suffixe « N » (*new*) du nom de travail.
  Verdict : même jeu de données, renommé à la diffusion de 1994 ; le « N » n'est expliqué nulle part (renommage
  probable, non prouvé). Pas de fichier manquant.

### EHCVM 2021 : les 898 lignes vides de `ehcvm_menage` (report 2) — expliqué

> **À confirmer (recontrôle du 26/12)** : avec la clé `hhid = grappe × 100 + menage` (forme observée dans `ehcvm_menage`,
> ex. 102 = grappe 1, ménage 2), l'égalité d'ensembles ci-dessous n'est pas reproduite (898 contre 9 830 ménages de `s14b_me`
> hors `welfare` ; 282 des 898 trouvés dans `s00_me`, tous à `s00q08 = 3`). Préciser la clé employée avant de reprendre les
> comptes 702/196.

- **Les 898 `hhid` sont exactement les ménages de la section `s14b_me` (chocs) absents de `ehcvm_welfare`** (égalité
  d'ensembles vérifiée). `s14b_me` (306 812 lignes, remplacée en v02) a une ligne par ménage × choc (22 chocs
  préimprimés), y compris pour des ménages non enquêtés ; elle a aussi 1 408 lignes à `menage` manquant (vague 1 : 1 254)
  et il lui manque 206 ménages de `welfare`.
- Composition : **702** sont des ménages de `s00_me` à résultat « Non rempli » (`s00q08 = 3` ; motifs `s00q09` :
  logement vacant, refus, abandon ; vague 1 : 333, vague 2 : 369 ; 33 codes de région `s00q01` différents, Abidjan (1) en tête avec 110) ;
  **196** n'existent dans aucune autre section (ni `s00_me`, ni `s01_me`, ni les construits) : 124 grappes, numéro de
  ménage jusqu'à 96, dont 70 au-delà du plus grand numéro de la grappe dans `s00_me` — fiches CAPI créées puis
  abandonnées, ou mal identifiées.
- Rapprochement des 13 693 : 13 693 = 12 965 (`s00q08` = 1 « sélectionné » : 12 169 ; = 2 « remplacement » : 796) +
  728 non remplis. 702 des 728 sont dans les 898 ; 26 non remplis n'ont aucune ligne dans `ehcvm_menage`.
- Contenu des 898 lignes : `country` vide, logement et équipement (`logem`… `superf`) manquants, actifs (`tv`… `car`)
  forcés à 0, chocs `sh_*` renseignés (quelques 1, p. ex. `sh_co_eco` = 1 pour 29 ménages) ; **corrige la note** :
  les « autres colonnes » ne sont pas renseignées (taux moyen 40,6 % contre 99,7 %).
- **Mécanisme** : le programme de `ehcvm_menage` part de (ou fusionne en externe avec) la base des chocs, puis remplace
  les manquants des indicatrices d'actifs par 0. Ce sont des **lignes parasites**, à exclure (filtre `grappe` non
  manquant, ou jointure sur `ehcvm_welfare`). Que la v01 de `s14b_me` les contenait déjà est une inférence
  (`ehcvm_menage` date d'août 2024).

### EHCVM : construits contre sections remplacées (report 1) — pas de péremption détectée

Ensembles de ménages (référence `ehcvm_welfare`) :

| Année | Section remplacée | Lignes | Ménages | Hors welfare | Welfare absents |
|---|---|---|---|---|---|
| 2018 v03 | `s00_me`, `s01_me`, `s06_me` | 12 992 ; 61 116 ; 61 116 | 12 992 | 0 | 0 |
| 2018 v03 | `s10_2_me` / `s16a_me` / `s16c_me` | 6 664 / 14 417 / 22 223 | 5 326 / 7 063 / 7 062 | 0 | (filtres du questionnaire) |
| 2018 v03 | `s04_co` | 2 412 | 821 grappes sur 1 084 | 0 | — |
| 2021 v02 | `s01_me`, `s02_me`, `s03_me`, `s04a_me`, `s06_me` | 64 491 chacune | 12 965 | 0 | 0 |
| 2021 v02 | `s10b_me`, `s11_me`, `s15_me`, `s16a_me`, `s20b_1_me`, `s20c_me` | 14 506 ; 12 965 ; 181 510 ; 20 618 ; 12 965 ; 12 965 | 12 965 | 0 | 0 |
| 2021 v02 | `s14b_me` | 306 812 | 13 657 (+1 408 lignes sans `menage`) | **898** | **206** |
| 2021 v02 | `s00_co`, `s04_co` | 9 608 ; 21 740 | 1 081 grappes = welfare | — | — |
| 2021 v02 | `ehcvm_nsu` | 53 078 | (clé CAPI `interview__key`, pas de ménage) | — | — |

Variables individuelles (`s01_me` contre `ehcvm_individu`) :

- **2021** : jointure `hhid` × `membres__id = numind` : 64 405 couples ; 86 ménages où la numérotation diffère
  (le chef est renuméroté 1 dans `ehcvm_individu`, p. ex. ménage 603). Sur les couples : **sexe 100 %, lien de parenté
  100 %** égaux ; âge : `s01q04a` n'est rempli que sans année de naissance (60 493 manquants) ; l'âge construit
  concorde à ±1 an avec l'âge déduit (`s01q04a` ou année d'enquête − `s01q03c`) dans **100 %** des ménages (listes triées).
- **2018** : `s01_me` v03 n'a **pas d'identifiant individuel** ; l'ordre des lignes ne suit pas `numind` (comparaison
  positionnelle : sexe 59 %). Comparaison par ménage, sans ordre : multiensemble (sexe, lien) identique dans **100 %**
  des ménages ; âges à ±1 an dans **99,99 %** ; mêmes effectifs par ménage partout.

**Conclusion** : sur les identifiants, les effectifs, le sexe, le lien et l'âge, les construits (2022 et 2024) sont
cohérents avec les sections remplacées en 2026 ; la v03 (2018) a perdu l'appariement individuel direct (pas de
`membres__id`), ce qui empêche une jointure ligne à ligne. Non testé : les variables de revenus, de dépenses et
d'emploi des autres sections remplacées (`s04a`, `s06`, `s10`, `s11`, `s15`, `s16a`), où pourraient porter les corrections.

### NADA de l'ANStat et centre de calcul (report 3)

- `nada.anstat.ci` : **le nom ne se résout plus** (DNS, `curl: Could not resolve host`, 26/12). La Wayback Machine
  en garde des copies (CDX, 09/12/2025 et 15/06/2026). Copie du 09/12/2025 du catalogue
  (`web.archive.org/web/2025id_/https://nada.anstat.ci/index.php/catalog`) : « Archive nationale des données
  statistiques », **33 études**, années 1986 à 2012 seulement, toutes « Microdonnées non disponibles ». Pas d'ENV 2015
  ni d'EHCVM. Trois fiches EPAM (métadonnées seules) : `CIV-INS-EPAM-1985-1986-v0.1`, `CIV-INS-EPAM-1986`,
  `CIV-INS-EPAM-1987-1988` (catalog/24, créée 11/08/2023, modifiée 03/03/2025 ; accès : « Adresser un courrier
  officiel à la Direction Générale de l'INS »). Également : Enquête pilote niveau de vie Abidjan 2006, DSA 1993,
  Enquête 1-2-3 2002. Pages 2-3 de la liste non archivées.
- `centredecalcul.anstat.ci/welcome/databasescc` : **403** (défi Cloudflare) en `curl` avec User-Agent navigateur et
  en `web_fetch` ; aucune copie Wayback. L'extrait du moteur de recherche cite l'EHCVM (« initiative de la Commission
  de l'UEMOA ») ; liste des lots et conditions inconnues.
- PHMECV 45 et 61 : rien de plus que § 1-2 sans connexion.

### Reports et lacunes (à verser au backlog)

1. Tester les variables de revenus/dépenses/emploi des sections remplacées (2018 : `s06`, `s10_2`, `s16a/c` ;
   2021 : `s04a`, `s06`, `s10b`, `s11`, `s15`, `s16a`) contre les agrégats de `ehcvm_conso`/`welfare`.
2. Pipeline CEQ : vérifier qu'aucune lecture de `ehcvm_menage_civ2021` ne garde les 898 lignes parasites ; signaler
   l'anomalie à la Banque mondiale (envoi soumis à accord).
3. Centre de calcul ANStat : lecture par un navigateur humain (Cloudflare) ; NADA ANStat hors ligne.
4. OCR complet de `cot22.pdf` (OCR fait sur environ 35 pages sur 67, lues : p. PDF 1-3, 28, 32-43, 45, 47-48) si l'on veut la méthode détaillée des
   agrégats (ch. II) ; Johnson, McKay et Round (1990) non localisé.
