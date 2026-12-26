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
  exactement aux sections diffusées. Non mesuré ici.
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
- Les construits de 2022 sont-ils cohérents avec les sections v03 de 2026 ? À tester (effectifs de `s01_me` contre
  `ehcvm_individu`, variables touchées).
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
- Origine des 898 lignes vides de `ehcvm_menage` (défaut de diffusion ou lignes voulues).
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
pondérations, pluie, panel), **à un nom près** : l'annexe B annonce `F02BN` pour 1985, le lot a `F02B` (renommage ou
autre version : indécidable). Archive ASCII de 1988 absente (seules SAS et Stata détenues) : mêmes données, sans effet.

### (c) Brut contre dérivé ; usage par le pipeline

- **Bruts** : `F00A`… `F17` (1985-1987), `SEC00A`… `SEC17` (1988), `COMM8x`, `PRICE8x`, `HFAC`, fichiers
  administratifs (`PRIMARY`, `SECOND`, `INSPECT`, `HLTHADM`), `COTERAIN`, tables du recensement (`census`).
- **Construits** : `HHEXP8x`, `HHINC8x`, `WEIGHT8x` (RPO 675-26), `SET01`… `SET14` et `SET*IND` (panels),
  `CMEDUC8x`/`CMHLTH8x` (résumés du questionnaire communautaire). Reconstructibles en principe depuis les sections,
  avec Oh et Venkataraman (1992) ; `cot22.pdf` (« Construction of Analytic Variables and Data Sets Using Data from
  the… », PDF de 1999, scan sans couche texte) est très probablement ce document (non vérifié à l'ouverture).
  Pas de programme publié.
- **Pipeline** : l'EPAM n'est pas employée par la chaîne CEQ (« hors périmètre CEQ »,
  `roadmap/docs/notes/ceq-architecture-options-v2.md`) ; seule la collection survey-manager est déclarée.

### (d) Verdict

**Lot complet tel que diffusé par la Banque mondiale** (les quatre vagues, tous les fichiers annoncés en 1996-1999
par CIINFO, sauf l'énigme `F02BN`). L'amont absolu — fichiers de saisie de la Direction de la Statistique, versions
antérieures à la correction de la section 10A, données de prix PCI (« not available for public use ») et IPC
1986-1988 (à demander à l'INS selon CIINFO) — n'est plus accessible par ce canal ; ce n'est utile que pour un travail
historique.

### (e) Indécidables

- `F02BN` (annexe B) contre `F02B` (lot) pour 1985.
- Existence d'un lot conservé par l'ANStat (archives nationales) différent de celui de la Banque.
- Identité exacte de `cot22.pdf` (scan).

---

## Synthèse

| Enquête | Lot détenu | Dernière version ? | Complet au regard du diffuseur ? | Amont absolu ? | Pipeline CEQ |
|---|---|---|---|---|---|
| EHCVM 2018 | BM 4292 v03 (3 formats) | oui (13/11/2026) | oui, 52/52 | non : NSU et PRIX 2018 non diffusés, programmes non publiés | mixte (brut + `ehcvm_welfare/conso/individu`) |
| EHCVM 2021 | BM 6273 v02 (Stata, CSV) | oui (19/11/2026) | oui, 58/58 | presque : PRIX et NSU diffusés ; programmes et notes v02 absents | mixte |
| EPAM 1985-88 | BM 83/84/85/82 | oui (seule version) | oui (sauf `F02BN` ?) | non : saisies d'origine hors d'atteinte | non employée |

## Reports (à verser au backlog)

1. Tester la cohérence des construits EHCVM avec les sections remplacées (2018 v03 : 7 fichiers ; 2021 v02 : 15) :
   effectifs, identifiants, variables lues par le builder.
2. Expliquer les 898 lignes sans grappe ni numéro de ménage de `ehcvm_menage_civ2021` (signalement possible à la Banque mondiale,
   envoi soumis à accord).
3. Retenter le NADA de l'ANStat (nada.anstat.ci) et consulter le contenu téléchargeable des catalogues PHMECV 45 et 61
   (connexion requise).
4. Demander (accord requis, envoi à un tiers) à l'ANStat ou à la Banque : bases NSU et PRIX 2018, programmes de
   l'agrégat de bien-être EHCVM, journal des changements v02 (2021) et v03 (2018).
5. EPAM : ouvrir `cot22.pdf` et `CIFRINFO.pdf` pour trancher `F02BN` et l'identité de Oh et Venkataraman (1992).
