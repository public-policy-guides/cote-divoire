# Éléments pour la réunion Cogneau / TaxIneQ / Zulaika Diarra : données d'enquêtes de Côte d'Ivoire

Préparé le 26/12/2026 (session cote-divoire). Visio des coauteurs TaxIneQ : 5/01 14 h ou 7/01 10 h (choix de Cogneau,
suivi par la session relations). Aucune démarche auprès des producteurs avant cette réunion.
Principe retenu par l'auteur : partir des données brutes les plus en amont et documenter leur histoire avant tout choix de lot.
Détail et preuves : `env-2015-genealogie.md`, `enquetes-genealogie.md`, `env-2015-choix-du-lot.md`.

Participants côté données : Denis Cogneau (PSE, projet DECOPOL) ; Zulaika Diarra (ENSAE, stage à PSE avec D. Cogneau),
qui travaille sur l'incidence fiscale en Côte d'Ivoire (méthode CEQ) avec l'**EPAM 1988** (Banque mondiale, cat. 82) et
l'**EHCVM 2021-2022** (cat. 6273) : les points 3 et 4 la concernent directement (fiche du carnet de la session relations).

## 1. ENV 2015 : ce que les coauteurs savent peut-être

- **Origine du dossier « AFD »** (copié dans le Dropbox du projet le 1/2/2017) : qui l'a transmis, quand, sous quelle forme ?
  Il mêle les bases apurées de l'INS de mai 2015 (atelier d'Agboville) et des retraitements d'octobre 2015 à décembre 2016.
- **Fichiers manquants**, lus par des `.do` TaxIneQ de 2019-2020 mais absents des copies actuelles :
  `Section M.dta` (alimentation, 1 638 173 × 35), `aliment_apureT.dta`, `weight_original` (1 075 × 8) ; aussi `culture`,
  `gouvernance`, `logements`, `accesinfrastrutures`, `depense_tot_M`. Qui en garde une copie ?
- **Produits du projet à documenter** : `hhcons2015.dta` (TaxIneQ, 07/05/2020 ; `weight` = arrondi de `pond`),
  `identifiant_H1_avec_activite.dta` et `Section H2.dta` (octobre 2017) : quels programmes, quelles corrections ?
- **Version qui fait foi** : `baseindividu.vf` (30/12/2016, agrégats de pauvreté) ou `baseindividu.apure` (24/05/2015,
  233 âges corrigés) ? `baseindividu.apure01` (22/07/2015) est endommagé au-delà de la ligne 4 532 : une copie saine existe-t-elle ?
- Diffusion officielle de l'INS : IHSN 7330, 38 fichiers, nous en avons 36 ; hors du catalogue public de la Banque mondiale
  (IDNo `DDI_CIV_2015_ENV_v01_M_WB`).

## 2. Accès à l'amont par l'ANStat (Centre de calcul, vu le 26/12)

- `https://centredecalcul.anstat.ci/` : « plateforme officielle de l'ANStat », microdonnées anonymisées « dans un cadre
  conventionné ».
- Quatre étapes : (1) compte (identité, institution de rattachement) ; (2) projet de recherche nommant les bases, examiné par
  l'ANStat ; (3) convention d'accès (confidentialité, conditions d'usage) ; (4) travail dans un environnement sécurisé
  « Web, VM ou sur site », fixé par la convention selon la base et l'usage.
- Catalogue non chargé le 26/12 : présence de l'ENV 2015 complète (dont `Section M`) non vérifiée.
- **Questions pour la réunion** : un coauteur a-t-il déjà une convention ANStat ? Une demande commune TaxIneQ (institution de
  rattachement : IRD/DIAL ?) serait-elle préférable à une demande individuelle ? Un traitement en environnement sécurisé
  est-il compatible avec la chaîne de microsimulation (sorties agrégées seulement) ? L'ANStat accepterait-elle une extraction ?

## 3. EHCVM 2018 et 2021 (diffusion Banque mondiale, complète, dernière version)

- 2018 (cat. 4292, v03) : bases des enquêtes NSU et PRIX non publiées, d'où `ehcvm_conso` non reconstructible ; aucun programme
  de construction des fichiers `ehcvm_*` ; v03 a remplacé 7 sections sans republier les fichiers construits.
- 2021 (cat. 6273, v02) : 15 sections remplacées sans note de version ; 898 lignes de `ehcvm_menage` sans grappe ni ménage,
  absentes de `ehcvm_welfare` : 702 ménages « non remplis » de `s00_me` et 196 fiches présentes dans la seule section `s14b_me`
  (confirmé le 26/12) — lignes à exclure. Fichiers construits concordants avec les sections remplacées sur la composition des
  ménages ; revenus et emplois non testés. **Question pour Z. Diarra** : part-elle des sections brutes ou des fichiers `ehcvm_*` ?
- **Questions** : les coauteurs ont-ils les programmes de construction des `ehcvm_*` ou les bases NSU/PRIX 2018 ? Faut-il
  signaler les 898 lignes à la Banque mondiale ensemble ?

## 4. EPAM 1985-1988 (base de travail de Z. Diarra pour 1988)

- Agrégats de revenu et de dépense construits par McKay et Johnson (méthode Johnson, McKay et Round, 1990), pondérations en
  trois jeux (Oh et Venkataraman, 1992) ; saisie d'origine inaccessible par la Banque mondiale ; en 1987-1988, 45 observations
  du module entreprises non agricoles reclassées entre années (documentation BM). **Questions** : quels agrégats et quelles
  pondérations Z. Diarra emploie-t-elle pour 1988 ? Les reconstruit-elle depuis les fichiers bruts ?

## 5. Ce que l'on attend de la réunion

1. Les copies de `Section M` / `aliment_apureT` / `weight_original` (débloque le choix du lot ENV 2015, Q44).
2. L'origine du dossier « AFD » et les programmes TaxIneQ (2017-2020).
3. Une position commune sur la demande à l'ANStat (qui, au nom de quelle institution, quel environnement) et à la Banque mondiale.
