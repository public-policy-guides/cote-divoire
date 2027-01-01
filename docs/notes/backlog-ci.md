# Backlog — repères socio-fiscaux Côte d'Ivoire

## Points ouverts (index, 2026-12-25)

Index des points encore ouverts. Les renvois se font par **titre de section** (§ « … »), jamais par numéro de ligne
(périmés à chaque insertion ; corrigé le 26/12) ; la section citée donne le détail.

- **Données d'enquête : notes déplacées dans le dépôt privé roadmap (décision 3 b de l'auteur, 27/12)** :
  `roadmap/docs/notes/donnees/cote-divoire/` (généalogie des lots EHCVM, EPAM, ENV 2015 ; choix du lot ; note pour la réunion
  TaxIneQ ; fiche pilote `paysage-donnees-ci.yml` ; contenu livré → microsimulation). Motif : clause de la Banque mondiale
  (« no reverse engineering or "upstream research" into the sources of the data ») ; lecture de l'auteur : elle vise
  l'anonymat, mais prudence. Aucune analyse de lot dans ce dépôt public ; l'historique git antérieur n'est pas purgé (purge =
  réécriture d'historique, accord requis). Suivi et reports de ces notes : là-bas. 27/12 : manuel de l'agent EHCVM phase 2
  (version ANSD, CC BY 4.0) lu et versé dans la note microsimulation (roadmap #12) ; reste la version ivoirienne (ANStat) et le
  profil de pauvreté ANStat 2021, à ouvrir dans un navigateur.
- **Veille données (demande de l'auteur, 27/12)** : proposition `docs/notes/veille-donnees-proposition.md` (**Q-veille = A, décision de l'auteur du 27/12** : fiches données
  par pays dans roadmap, rédigées par les sessions pays ; historique git public non purgé, décision du même jour). Objectif de l'auteur : par enquête, la plus brute,
  la plus accessible (redistribuable dans l'app ouverte, sinon chemin le plus simple), la plus complète ; contenu livré et
  histoire de chaque version (reversements LIS, BM…), conditions d'accès citées ; surtout : ce que le contenu permet dans la
  microsimulation. **Décision 2 (27/12) : oui** : envoi groupé aux tiers après la visio TaxIneQ, par l'auteur.
- [x] **Fait (25/12, décision B de l'utilisateur)** — impôt sur le revenu 1989-1992 tiré de SM/96/276 (`ci-ir-personnes-1989-1992` :
  55,2 / 60,5 / 53,9 / 56,4, PIB du même document 3 112,8 / 2 939,3 / 2 960,0 / 2 952,1), 1987-1988 de SM/92/224
  (`ci-its-cns-igr-1987-1988`) ; `ci-its-cns-igr-1987-1991` gardé en contrôle (non tracé) ; rupture déplacée en 1989.
- [x] **Fait (25/12, décision A pour l'ITS)** — `ci-its-dgi-2015-2019` (converti en Md) rattaché en segment 2015-2019 de
  `impot-revenu`, PIB base 2015 (`ci-pib-nominal`) par `pib_segments` (socle core #168), rupture 2015 annotée, dénominateur
  limité aux dépenses ; 1,31-1,46 % du PIB. **B pour la TVA** : `ci-tva-dgi-2015-2019` reste hors plan tant que le périmètre de
  la ligne « Tva » n'est pas établi (à citer dans le texte si une page en a besoin).
- [x] Socle : étiquettes de rupture rapprochées décalées sur deux niveaux (core #170), figure `rendement-ir` re-rendue (26/12).
- [x] **Fait (25/12)** : relevés TVA 1986-1996 (`ci-tva-1986-1988`, `-1987-1991`, `-1989-1992`, `-1993`, `-1994-1996`) réécrits en
  `composantes:` (core #169, socle monté à 3065b4a) ; `valeur` gardée en contrôle de la somme ; valeurs et golden inchangés,
  colonne `source` du cache complétée par « somme de : … ».
- **ENV 2015 (Q44) et généalogie EHCVM/EPAM** : détail et reports dans le dépôt privé (ci-dessus). **Q44 = B (décision de l'auteur, 27/12)** : bases apurées INS de mai 2015 + `pauv` pour l'analyse, sous réserve de la
  visio TaxIneQ ; enjeu secondaire (base de la microsimulation : EHCVM 2021) ; envoi groupé des
  demandes aux tiers après la visio, par l'auteur.
- [x] **Fait (26/12, PR #94)** : TVA OCDE 1997-2025 (Q42 = A) et ITS OCDE 2002-2025 (Q43 = A, remplace la DGI 2015-2019
  gardée en contrôle) branchés par `ppg-sdmx` (core #170 ; fiches data/sdmx/, millésime 2026-11-24), PIB base 2015 par
  `pib_segments`, ruptures TVA 1997 et 2005, IR 2002 ; textes et légendes mis à jour ; clé `ocde2022rsa` ; golden.
  Chute du ratio TVA/PIB en 1997 : changement de base du PIB (+57 % en 1996), dit dans le texte. Historique : Commande de lecture SDMX demandée à core (besoin précis envoyé le
  26/12 : flux DF_REVCIV, filtres dimension=valeur, cache `ci-tva-ocde-rsa` en Md, provenance) ; à brancher dès sa fusion
  (segment 1997-2025, `pib_segments` base 2015, ruptures 1997 et 2005). Fait en attendant : relevé de contrôle
  `ci-tva-ocde-rsa-2022` (PDF 2022, tabl. 5.8, **p. 221 du PDF**, couche texte ; 1995, 2000, 2005, 2010, 2015-2020 ; non tracé).
- [x] Impôt sur le revenu après 2001 (fait : Q43 = A, PR #94) : non isolable dans 21 rapports du FMI de 2007 à 2025 ni dans le TOFE BCEAO (PR #84).
  **Source trouvée le 26/12** : le même flux OCDE porte l'ITS seul (T_3000 « impôts sur salaires », ligne nationale L_5286
  « Tax on salaries and wages: balance », S13), 1990-2025 (Md : 1997 98,9 ; 2001 146,1 ; 2002 157,8 ; 2010 197,5 ; 2015 360,7 ;
  2019 503,1 ; 2025 804,1), imprimée aussi au tabl. 5.8 du PDF 2022 (« Impôt sur traitements et salaires (ITS), solde »).
  Contrôles : DGI 2017 430,3 = OCDE ; 2019 503,2 contre 503,1 ; 2015 353,6 contre 360,7 ; FMI « Individual income taxes »
  1997 97,8 contre 98,9, 2001 133,5 contre 146,1 (périmètre différent : ITS seul contre ITS + CN + IGR).
  **Décision Q43 = A (26/12), faite (PR #94).** Options qui étaient posées :
  (A) segment OCDE 2002-2025 qui remplace le segment DGI 2015-2019 (gardé en contrôle) ; rupture de périmètre en 2002.
  Avantages : série continue jusqu'en 2025, une seule source après 2001, même commande que la TVA. Inconvénients : la DGI,
  document paginé, passe en contrôle ; exception à « PIB du même document » (PIB base 2015).
  (B) segments OCDE 2002-2014 et 2020-2025 autour du segment DGI 2015-2019. Avantages : garde la source nationale.
  Inconvénients : trois changements de source en dix ans, 2015 décalé de 7 Md entre les deux sources.
  (C) ne rien ajouter. **Recommandé : A** ; ce qui ferait changer : préférence de principe pour les documents nationaux paginés.
- [x] TVA après 1996 (**fait : Q42 = A, PR #94**) : **source trouvée le 25/12** (agent documentaliste, valeurs revérifiées sur le CSV) : OCDE/ATAF/CUA, *Revenue
  Statistics in Africa* ; tabl. 5.8 « Côte d'Ivoire » p. 219-220 de l'édition 2022 (PDF :
  https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/11/revenue-statistics-in-africa-2022_fdf56bd7/ea66fbde-en-fr.pdf ;
  années 1995, 2000, 2005, 2010, 2015-2020) et flux SDMX annuel 1990-2025 `OECD.CTP.TPS,DSD_REV_AFRICA@DF_REVCIV`, catégorie
  `T_5111`, secteur `S13`, M XOF (https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_AFRICA@DF_REVCIV/all?format=csvfilewithlabels).
  Périmètre : TVA totale = DGI (intérieure) + DGD (importation), **ASDI exclue** (catégorie 1300) ; nette des remboursements de
  crédits à partir de 2005 (0 avant : brut). Valeurs (M FCFA) : 1995 206 914 ; 1996 235 167 ; 1997 251 446 ; 2000 255 297 ; 2005
  267 107 ; 2010 473 712 ; 2015 680 081 ; 2019 963 541 ; 2024 1 531 767. Contrôle FMI : 1995 201,4 et 1996 248,6 Md (CR/98/46), écart
  ≈ ±5 %. **Constat** : TVA DGI brute OCDE 2015 = 327 995 = ligne « Tva » des rapports DGI (`ci-tva-dgi-2015-2019`) : cette ligne est
  la TVA intérieure brute seule (importation exclue), le périmètre est établi. Lacunes : creux DGI 2003 (113 593 contre 147 004 en
  2002) et DGD 2000 (148 500 contre 171 100 en 1999) non expliqués ; éditions RSA 2025/2026 non lues (HTML 403).
  Décision posée le 25/12 (tranchée : A) — intégrer la TVA OCDE au rattachement `tva` :
  (A) segment 1997-2025 tiré du flux SDMX (commande du socle à écrire : lecture SDMX OCDE → cache `ci-tva-ocde-rsa`, provenance
  et date du millésime), PIB base 2015 (`ci-pib-nominal`) par `pib_segments`, ruptures 1997 (changement de source) et 2005 (net
  des remboursements) ; les 6 années du PDF 2022 en relevé de contrôle. Avantages : série annuelle complète, édition la plus
  récente, ratio cohérent avec celui que publie l'OCDE (PIB rebasé). Inconvénients : développement du socle ; base de données et
  non document paginé ; exception à « PIB du même document ».
  (B) relevé du PDF 2022 seulement (1995 en contrôle ; 2000, 2005, 2010, 2015-2020), PIB base 2015. Avantages : document cité à la
  page, aucun développement. Inconvénients : série clairsemée avant 2015.
  (C) source citée dans le texte, figure arrêtée en 1996.
  **Recommandé : A** (B si l'on refuse une série sans page imprimée) ; ce qui ferait changer : une édition RSA PDF annuelle
  lisible couvrant 1997-2014.
- § « Figures riches » : modèle, doublon `prelevement_communautaire_de_solidarite` (décision du 25/12 : attendre une rupture majeure).
- § « Grandeurs pivots » : prolonger `ci-tofe-recettes` / `ci-recettes-fiscales` à 2024 (miroir 2025-03-19) quand une page l'emploie.
- Rendement TVA/ITS : faits 1981-2001 (ITS) et 1986-1996 (TVA) ; avant 1986 non isolable (constat du 25/12) ; après 1996 : TVA OCDE branchée (Q42 = A, PR #94).
- § « Figures riches » : taux AT avant 1999 ; § « 2026-12-22 (suite 14) » : partage 50/50 CMU et date des premiers prélèvements (modèle).
- § « Santé et éducation : pilote dispositifs » : branchement CEQ / `bourses-scolaires` au modèle (reporté) ; coûts unitaires de
  soin, effectifs de boursiers (RAP 2021).
- § « 2026-12-22 (suite 19) » : relecture `incertain` du budget 1937 sur un second scan ; § « 2026-12-25 (suite 38) » :
  6 000 000 F de la caisse de réserve.
- Sources hors ligne (JOCI, JOAOF, JORCI, arrêtés coloniaux, textes juriafrica) : § « 2026-12-22 (suite 19) » et suivantes.
- [x] **Contrôles du 26/12** : faits le 28/12 (§ « 2026-12-28 — GUI-30, restes »).

- **Comptes nationaux longs (core-uemoa, 26/12, décision Q63 a ; rôle D4 du guide, à notre rythme, après outils et nettoyage)** :
  outils `ppg-undata-sna` (core #185) et `ppg-splice` (core #186 : base récente fait foi, rétropolations officielles d'abord,
  coefficient et années de calage tracés). Captures UNdata tables 1.1 et 1.2 sous
  `~/data/policy-guides-sources/cote-divoire/corpus/national-sources/undata/` (code 384). Méthode :
  `../core-uemoa/docs/notes/comptes-nationaux-longs.md` § 6. CI : UNdata 1.1 donne SCN 1968 (1970-2000), SCN 1993 (2005-2014),
  SCN 2008 (2015-2023), **aucun chevauchement 2001-2004** : pont par la rétropolation ANStat de la BDSM (2000-2014). Table 4.5
  (S13) : 1989-2000 seulement, non capturée. À faire : instantanés et annexe PIB du guide (remplacer ou compléter
  `ci-pib-nominal` / `pib_segments`), sans collecte neuve.
  **Premier passage (26/12, `docs/notes/pib-long-undata-2026-12-26.md`)** : UNdata 1000 = base 2015 (2015-2022) ;
  rétropolation officielle 1996-2014 = coefficient constant 1,3823 ; WEO avant 1990 ≈ SCN 1968 × 1,382 (±2 %).
  **EDEN avant 1985 décalé de 1 à 2 ans** (défaut du JSON DBnomics ; FMI SM/86/128 confirme UNdata) : caveat posé
  au catalogue ; à signaler aux sessions SN, ML et core-uemoa. **Décision Q-PIB-long** (ancre du raccord avant 1990 ;
  recommandé A, ancre 1996) : options dans la note. Ensuite (si A) : instantané, catalogue avec `controle_de` WEO, annexe PIB.
  **Mise à jour 26/12 (roadmap)** : Q-PIB-long sera réécrite selon Q86 d (PIB par période, base officielle la plus récente,
  ruptures marquées, aucun coefficient) — mais Q86 d est **suspendue** (l'auteur précise si l'affichage de toutes les séries
  rétropolées ensemble la remplace ou s'y ajoute). Rien à appliquer d'ici là. Conflit signalé à roadmap : les relevés
  documentaires IR 1981-2001 et TVA 1986-1996 utilisent le PIB du même document (décision du 25/12) ; avec d, 1990-1996
  passeraient en base 2015 (IR 1990 : 1,88 % → 1,48 %). Recommandé : garder le PIB du même document pour ces relevés.
  **Fait (Q87 a de l'auteur, 26/12, PR #119)** : (1) annexe comptes nationaux, section « Le PIB sur longue période : toutes
  les bases ensemble » (SCN 1968 1970-2000, SCN 1993 2005-2014, base 2015 rétropolée 1990-2024, sans raccord ; écarts en
  note : 38 % sur 2005-2014, 15 à 39 % sur 1990-2000) ; EDEN, WDI, WEO en comparaison (EDEN décalé avant 1985, dit) ;
  instantanés `ci-pib-nominal-undata-scn68` / `-scn93` (`scripts/undata_pib.py`, contrôles `data/controles/`), catalogue.
  (2) PIB de normalisation par période déclaré (`plan-macro.yml`) : aucun ratio publié ne change (ratios généraux ≥ 1990 ;
  relevés FMI au PIB du même document, exception (3)). Q-PIB-long close (ancres de raccord abandonnées).
  Reports : 2023-2024 de `ci-pib-nominal` viennent du WEO (pas une base officielle ; UNdata 1000 donne 2023 = 48 294 contre
  48 999) : à remplacer par un millésime EDEN/ANStat quand il paraît ; identité des emplois en écart en 1988 (série 10, 30 Md) ;
  années de base des séries UNdata CI : **lues le 26/12 dans la table 1.2 recapturée par core-uemoa (Q84 a)** : série 10
  (SCN 1968) en prix de 1975 (1975-1979) puis de 1986 (1986-2000) ; séries 100 et 1000 en prix de l'année précédente
  (Base Year −1). La série 10 en valeur couvre donc deux bases (1975 et 1986) : **précisé dans l'annexe (#124, 26/12)** ; légende
  gardée « SCN 1968 » (aucun volume 1970-1974 ni 1980-1985 dans la table 1.2).

- **Volumes sans clé `[@…]` (core #197, Q76 a, 26/12)** : `cotisations-sociales`, `marche-travail`, `retraites` (chapitres
  générés des dispositifs, sources en liens). Liste de transition `[recette] uncited_volumes_allowed` dans `socle.toml` ; à
  résorber en citant (clés dans `references.json`, convention `../core/docs/conventions/bibliographie.md`), puis retirer de la liste.
  **Résorbé le 26/12** : 35 clés (19 + 5 + 11) tirées des dispositifs et de `sources/textes-officiels.yml`, citées dans les
  phrases d'ouverture des 7 chapitres ; table `[recette]` retirée. (a) **Fait (PR #114, 26/12)** : `cle:` sur 43 textes
  des quatre registres (rendus seulement par leurs volumes ; golden recapturé ; `ppg-render` laisse des copies non suivies
  `guide.csl` et `_glossaire.qmd` dans le volume rendu, à signaler au socle). Reste (b) sans entrée faute de texte ou d'URL : ordonnance n° 2025-407 du
  18 juin 2025 (prime spéciale CGRAE), décret n° 2017-486 du 26 juillet 2017 (allocations familiales), textes CNPS
  antérieurs à 1999 (arrêté n° 8868 de 1955, lois n° 64-190 et 68-595), décret fixant le SMIG à 36 607 FCFA ; le décret
  n° 2022-986 a une entrée sans URL (`decret-2022-986`).
- [x] **Recoupements déclarés (PR #109, 26/12)** : 7 `controle_de` dans `catalog.yml` (PIB WDI rupture 2014, WEO rupture 1995,
  EDEN long 2,5 %, ITS DGI contre OCDE 2,5 %, TVA RSA 2022, ITS 1987-1991, PIB FMI 1986-1996), vérifiés avec la branche de core
  #197 (7 contrôlés, 0 écart ; un seuil abaissé fait bien échouer). Reste : monter le socle après la fusion de core #197.
- **SHA256SUMS de ~/data (règle Q83 a, roadmap 26/12)** : supprimé dossier par dossier par la session qui le tient, quand
  `ppg-catalog from-sha256sums` est fait, `ppg-catalog check` propre et core #195 fusionnée ; accord de l'auteur à chaque
  suppression (data-guard). Inventaire du 26/12 : aucun corpus tenu par cette session ; `~/data/cote_d_ivoire/env/2015/` (et `DOC-ihsn/`) = microdonnées
  copiées par roadmap (`writers: []`), hors règle ; rien à supprimer ici.

- **Incident CI du 26/12 (PR #111)** : fusionnée malgré un échec du garde-fou golden (`gh pr checks --watch >/dev/null; gh pr
  merge` n'arrête pas sur un échec). Corrigé par #112 (golden et rendu figé). Règle : fusionner seulement si
  `gh pr checks <n>` sort 0 (`gh pr checks <n> --watch && gh pr merge …`) ; un libellé de dispositif modifié change le golden :
  rendre le volume (`ppg-render --root . --site site/fr/<volume>`), assembler, `ppg-golden capture --output golden/contenu.json`.
- `ppg-sanity --repo . --no-network` (core #200) : 0 erreur ; restent 16 avertissements « backlog » = renvois à des lignes
  d'autres fichiers (faux positifs, signalés à core le 26/12) et des « info » (statuts annonce / à reconstituer).
  **26/12 après-midi** : socle monté à core #220 (PR #126) ; ppg-sanity : 0 erreur, 2 avertissements verify-all, contrôle
  `explorer` « non applicable » (aucun `[modele] depot` dans `socle.toml` ; le guide n'emploie pas le paquet du modèle).
  Tests : `ppg-verify-all` lance déjà pytest (PR #127 qui l'ajoutait fermée, doublon ; branche `ci-pytest` supprimée
  avec accord le 26/12). En local, `uv run pytest` prend le pytest global (hors venv) : lancer `uv run python -m pytest`.

> **Datation.** Les dates 2026-12-06 à 2026-12-08 écrites ici sont une dérive des agents : elles désignent le 2026-12-05 (horloge système, commits). Gardées telles quelles pour l'ordre des étapes.

État au démarrage du dépôt (preuve que le socle sert un pays neuf). FR seulement.

## Fait

- Retraites, textes de juin 2025 (2027-01-01, veille CNDJ, agent juriste ; notices lues, textes non lus) : l'ord. n° 2025-408
  du 18/06/2025 (JO n° 10 sp. du 16/07/2025, p. 134) étend la prime spéciale de retraite aux pensionnés CNPS ; ratifiée par
  la loi n° 2026-282 ; l'ord. 2025-407 (p. 133) par la loi n° 2026-281 (JO n° 47 du 11/06/2026, p. 1192). Nouvelle étape
  « CNPS — prime spéciale » (`annonce`, `gap` : JO sous abonnement) ; références JO ajoutées à l'étape CGRAE. La 2025-408
  n'est PAS la réforme d'octobre 2025 (pension minimum 60 000 F, annuités) : son texte reste l'ordonnance du 23/09/2026,
  numéro à identifier. Niveaux inchangés (retraites ×2 : 3/5, niveau 1).
- [ ] Retraites, reports du juriste (01/01) : montant de la prime (1/3 ou 2/3 de la pension mensuelle selon la presse,
  ordonnance initiale puis revalorisation ?) ; numéro de l'ordonnance du 23/09/2026 (CNDJ, `search=99-477`, tri par mise en
  ligne) ; exposé des motifs des projets de ratification (assemblee-nationale.ci, séance du 17/03/2026 ; senat.ci) ;
  communiqué du Conseil des ministres de juin 2025 adoptant 2025-407/408 ; discours présidentiel du 6 août 2024 ou 2025 ;
  pension proportionnelle minimum 37 000 F (communiqué) ou 37 500 F (africapaierh.com).

- Q444 b (2026-12-31, consigne de roadmap, core#499) : ppg-core → 4df77fc ; aucun niveau ne change. Seul effet :
  bourses scolaires (hors noyau, déjà niveau 1) marqué « trop de lacunes » (1 lacune sur 3 étapes datées).

- GUI-69, lacunes (2026-12-31, consigne courte de roadmap) : ppg-core → d160a0f ; `gap:` (Q442 b, core#496) sur trois
  étapes en milieu de série, textes au JO sous abonnement ou introuvables : TVA 2003 (loi 2003-206, noyau), mutations
  2013-2015 (ord. 2013-280, 2014-163, 2015-206), arrêté bourses 0048/MEN/DOB de 2012. Noyau : avant 9 niv. 3 + 4 niv. 1 ;
  après 10 niv. 3 + 3 niv. 1 (impôts indirects monte). Restent au niveau 1 : soutien COVID (dissolution 2026, dernière
  étape : pas une lacune), retraites ×2 (réforme CNPS d'oct. 2025 non publiée ; prime CGRAE mêlée à l'ordonnance de 2026
  non publiée : pas de `gap`). Style du noyau après core#497 : 0,77 → 0,77 /1000 (5 TRIAD restants = énumérations
  factuelles : produits exonérés, catégories de revenus, gardées). Encadré « Avant AAAA » (core#495) : rien à faire.

- GUI-69 remontée (2026-12-31, consigne de roadmap, PR #187) : ppg-core → 13ce708 ; thème clair/sombre (Q441 a),
  `ppg-check-contrast` 0 échec ; `[redistribution_core]` : 13 chapitres (Q436 a, Q439 a : retraites dedans ; taxe
  foncière, enregistrement, comptes, SMIG, santé et éducation en nature hors noyau, « En préparation ») ; Q438 a
  `before_series` (ITS, PF, CMU, retraites, création du FSS) ; Q435 b `source_checks` (une source par chapitre :
  prospectus euro-obligataire 2021, REF LF 2014, synoptique DGI 2022, CNPS, PEJEDEC, FSS ; dépliant RSTI ajouté,
  sources-cote-divoire#11) ; style du noyau 1,07 → 0,77 /1 000 mots ; golden recapturé (page verification).
  **Niveaux du noyau : avant 9 au niveau 2 et 4 au niveau 1 ; après 9 au niveau 3 et 4 au niveau 1 (niveau 3 retenu).**
  Points précis envoyés à relations (un par chapitre).
- [ ] Noyau au niveau 1 (4 chapitres ; le niveau 3 attend le niveau 2) : `_impots_indirects` (LF 2003 ;
  finances.gouv.ci : catégorie 2003 **vide** dans l'archive web du 10/07/2026, la catégorie 2004 est un scan de 48 p. à
  passer en OCR, piste : CCM de fin 2002 sur diplomatie.gouv.ci) ; `_soutien_covid` (dissolution, ord. 2026-245 : JO
  n° 51 non libre ; ordre du jour de l'Assemblée nationale, assnat.ci, à ouvrir) ; `retraites/*` (réforme CNPS
  d'octobre 2025 : le communiqué du 01/10/2025 dit « 37.000 », bilan.gouv.ci « 37 500 » pour la pension
  proportionnelle minimum, et l'entrée en vigueur « dès la fin du mois d'octobre 2025 » est une parole de ministre ;
  prime spéciale CGRAE, ord. 2025-407 : montants seulement dans la presse, et ivoire.ci date l'annonce du 6 août 2024
  alors que le communiqué officiel dit 6 août 2025). Un communiqué ne prouve pas une étape normative (choix maintenu).
- [ ] Accises : `before_series` impossible par série de produit (la règle porte sur le dispositif entier) ; à
  signaler à core si l'encadré « Avant AAAA » doit valoir par régime.
- Q434 b / GUI-69 (2026-12-31, consigne de roadmap) : liste du noyau « redistribution sociofiscale » envoyée à
  roadmap (12 chapitres : IR, taxe foncière (limite), 3 cotisations + CMU, prestations familiales, filets sociaux,
  HIMO, soutien COVID, TVA, accises ; retraites et SMIG proposés hors noyau). Niveau 3 = points vérifiés par un tiers :
  aucun chapitre n'en a. Aucun code ; attendre le mécanisme de core.
- Réessai via web_fetch (2026-12-31, consigne de roadmap) : **15/21 au niveau 2 (14 avant)**. Monté :
  `fiscalite/_annexe_comptes_nation`, étape PIB base 2015 prouvée par le communiqué du Conseil des ministres du
  11/03/2020 sur diplomatie.gouv.ci (ambassade au Tchad ; copie conservée, sources-cote-divoire#10 ; #185) ; étape
  réduite à ce que le communiqué dit (janvier 2017 et rétropolation attribués à la presse dans la prose).
  Non monté : `_impots_indirects` (LF 2003) — finances.gouv.ci en 500 via web_fetch (403 au poste), aucune autre
  copie officielle trouvée (DGI « Le système fiscal ivoirien » sans historique) ; anstat.ci 403 des deux côtés.
  Piste : les communiqués du Conseil des ministres de 2003 sur un site diplomatie.gouv.ci, ou la catégorie 2003 de
  finances.gouv.ci quand il répondra.
- Chapitres au niveau 1 du bandeau (2026-12-30 soir, consigne de roadmap) : **14/21 au niveau 2 avant et après**, aucun
  monté. Cause par chapitre (`ppg-verification --provisions-csv`) et ce qui débloquerait :
  - `fiscalite/_impots_indirects` : TVA 18 % à partir de 2003 (`annonce`) — loi de finances 2003 introuvable en copie
    officielle ; finances.gouv.ci (rubrique lois des finances, qui a servi pour 2001-2002) répond **403** à ce poste le
    30/12, même avec un user-agent de navigateur. À reprendre d'un autre réseau (catégorie 2003 du site).
  - `fiscalite/_annexe_comptes_nation` : PIB base 2015 (`annonce`) — la publication ANStat répond **403**, ins.ci ne
    répond pas ; la date du 11/03/2020 vient d'Agence Ecofin (tiers). Même reprise.
  - `fiscalite/_droits_enregistrement` : baisse de 2013 (`annonce`) — ordonnances 2013-280, 2014-163, 2015-206 non
    publiées par un site national ; date d'effet calculée d'après un numéro de J.O. relevé dans des index.
    eRegulations et l'étude notariale sont des tiers (Q389 b). Attend le J.O. n° 03 spécial du 15/05/2013 (Q260 c).
  - `protection-sociale/_soutien_covid` : ordonnances 2020-382 (création) et 2026-245 (dissolution, JO n° 51 du
    25/06/2026) non libres ; seuls les rapports du fonds et des communiqués les citent. Attend le J.O.
  - `retraites/*` (2 chapitres, mêmes étapes) : réforme CNPS d'octobre 2025 (date d'effet non publiée) et
    ordonnance 2025-407 (prime spéciale, montants non identifiés) ; le communiqué officiel du 23/09/2026 (gouv.ci)
    nomme l'ordonnance mais ne suffit pas à dater ni chiffrer l'étape.
  - `education/_bourses_scolaires` : texte de 1964 non identifié, arrêté 0048/MEN/DOB du 21/05/2012 non publié.

- Bandeau en volume mono-chapitre (core#472, 2026-12-30) : clé index.qmd pour marche-travail, #183 ; bandeau constaté
  sur la branche site déployée.
- Bandeau de vérification lot B (2026-12-30, consigne de core ; core#453, Q379 c) : ppg-core → 2edc5dc,
  `ppg-verification --write` (6 volumes, niveau 2 « comparé automatiquement aux textes (k/k) »), golden recapturé sur
  l'artefact de la CI (seule fr/verification.html change) ; `sources/citations-jo.constat.yml` hors git (core#467) ;
  `ppg-doctor --fix` : .gitignore canonique, workflow régénéré (étape sources cachées). PR #181. Rendu local abandonné
  (`ppg-render` refuse un guide multi-volume ; l'assemblage local a échoué et touché des `_freeze`, rétablis) : pour un
  golden, capturer sur l'artefact de la CI.
- INF-19 (2026-12-30) : tables `ci_*_scn.csv` du dépôt de sources vers `sources/series/`
  (benjello/policy-guides-sources-cote-divoire#9), sorties identiques.
- Q390 a (2026-12-30) : validateur tax-benefit/actions sur le modèle, openfisca/openfisca-cote-d-ivoire#134,
  tests verts, **non fusionnée** (attend la déclaration du dépôt par l'hébergeur ; consigne de roadmap).
- Restés à traiter de `ppg-doctor` (avertissements) : version de Quarto non fixée, 34 `_freeze` suivis, section
  `[rendu]` absente de socle.toml, pas de hook pre-push du golden.

- Lot B (2026-12-30, consigne de roadmap ; critères de palier core#455, `ppg-country criteria --online`) : `socle.toml [modele]`
  déclaré (dépôt, distribution, explorateur https://parameters.ci.tax-benefit.org/, #179) ; carte.yml de roadmap réconciliée
  (5bc95b6, publié avec la session mali) : textes 1→2, statistiques 2→3, modèle 2→3 (80/80 paramètres référencés),
  explorateur 1→2 ; déclaré = proposé sur les 7 maillons. Restent pour 3 : catalogue du J.O. interrogeable (≥ 500 numéros),
  traduction de l'explorateur (non mesurée), guide (86/114 étapes vérifiées).
- Q359, manifeste (2026-12-30) : entrée gelée `official-gazettes/cote-divoire` de ~/data/MANIFEST.yml annotée « supprimé »
  (benjello/machine-config#11).

- Q360 a (2026-12-30, consigne de roadmap) : part ivoirienne de west-africa versée dans le dépôt de sources
  `cote-divoire` (sources-cote-divoire#8) et retirée de west-africa (west-africa#29) : registre `cote_d_ivoire`
  (32 entrées), agent `sources-cote-ivoire`, scripts `ci_comptes_cache.py`/`ci_comptes_test.py` + tables SCN (sorties
  identiques au cache du guide), notes `civ-incidence-decopol`, `civ-imposition-salaires-1980-1997`, `r112-ci-suite`.
  Gardés en multi-pays : `bdsm_cn_ci_retropolation.py` (test régional), `natlex-securite-sociale-avant-2000.csv` (CI + Mali).
  Renvois du guide repointés (agents documentaliste et juriste, relevés, catalogue, impot-revenu.yml).
- Q359 a (2026-12-30, consigne de roadmap) : anciens chemins de corpus supprimés —
  `west-africa/corpus/cote_ivoire` (1 166 fichiers) et `official-gazettes/cote-divoire` (100) — et lien `~/projets/jo-cote-ivoire`
  retiré. Contrôles avant : tout fichier avait un second lien physique sauf trois CSV, dont chaque ligne figure dans le nouveau
  (`natlex/notices.csv` 486 et `undata/catalogue.csv` 24 une fois le chemin absolu ramené à `corpus/national-sources/…` ;
  `provenance.csv` 71 lignes, toutes dans les 77 du nouveau). `_a_verser/` (cité plus bas, entrée du 2026-12-0x) n'existait plus.
- Q359, suite (2026-12-30) : `[besoins] index` = [dépôt cote-divoire, west-africa], `pays` = cote_ivoire, uemoa, bceao
  (core#445 liste d'index ; core#446 code pays déclaré par le dépôt de sources, `[index] country = "cote_ivoire"`,
  sources-cote-divoire#7). Index du dépôt pays : 1 083 documents (national-sources 1 017, official-gazettes 66), un seul pays,
  2 min sous ppg-long. PR #176 (ppg-core 735b37f) ; golden recapturé pour le bandeau « premier jet » (core d6180d7 : page de
  vérification et +2 mots dans 13 chapitres). Écueils signalés à core en chemin : index unique, pays = premier dossier.
- Socle 1e7a66d (2026-12-29, PR #172, demande de core) : ppg-core 0dd3c65 → 1e7a66d. Seul effet : l'accueil, régénéré
  depuis le manifeste par `ppg-assemble` (core#408) — partie III en intertitre comme IV et V, résumé de la fiscalité
  repris du manifeste (« cinq prélèvements ») ; golden recapturé (fr/index.html seule, 351 → 287 mots). Lisibilité
  inchangée (C1 9, la règle D2 de core#413 ne relève rien), tests 6/6. Non adopté : gabarit « À propos » (core#411),
  la phrase IA vivant déjà dans « Comment ce guide est constitué » (#170). Golden local non recontrôlé sur rendu frais
  (machine occupée) : la CI de la PR, qui rend, fait foi.
- Q308 a, politique IA (2026-12-29, core#406, PR #170) : phrase type fr posée en § « La rédaction » de « Comment ce guide
  est constitué » (le guide n'a pas d'autre page « À propos » ni d'autre édition) ; commits produits avec un agent : trailer
  `Assisted-by: <modèle>` (depuis #169) ; case « relu » = `verification.yml`, inchangée.
- GUI-30 socle (2026-12-28, PR #165) : ppg-core monté à 0dd3c65 (core#362, #367, #368) ; lisibilité 46 → 9
  constats, tous C1 (accises 2, enregistrement 1, impôts indirects 2, taxe foncière 2, couverture maladie 2) ;
  cliquet abaissé ; A3 retraites résolu côté core. Gel orphelin `marche-travail/_freeze/_salaire_minimum` retiré
  (le chapitre est inclus dans la page d'entrée, résultats gelés sous `index`). À signaler à core : la
  dépendance de gel de `index.qmd` ne liste que le `.qmd` inclus, pas ses données (catalog, smig.csv…).
- Squelette du dépôt (pyproject dépendant du socle en git SSH, .gitignore, README, package pays).
- Volume Quarto scaffoldé via `ppg-volume`.
- Une page : l'impôt sur le revenu des salaires (ITS), barème 2024 à six tranches.
- `dispositifs/impot-revenu.yml`, `glossaire.yml`, `references.json`, accueil, « comment constitué ».
- SOC-10 (2026-12-24, PR #58) : ppg-core monté à core fea01f2 ; `ppg-agreement` valeur 99/115, date 80/96,
  texte 56/64 ; planchers figés dans `agreement.lock.yml`. Restes : 4 points où le modèle ne cite aucun acte
  (référence absente ou périmée, à combler dans openfisca-cote-d-ivoire) ; 2 paramètres sans chemin.
- Accord texte 63/63 (2026-12-25, guide PR #60, modèle PR #114 et #115 = 2.3.3/2.3.4) : le modèle cite
  l'ordonnance 2023-719 (IS, CN, IGR clos en 2024) et la LF 2001 (TVA 20 %) ; paramètres des bourses
  scolaires ajoutés au modèle, chemins posés (0 sans chemin) ; le guide rattache les valeurs 2024 à
  l'ordonnance (`its-2024#1`), les taux de TVA de 2003 à l'annexe fiscale 2012 (`tva-cgi#2`), le
  transfert PFSP au rapport BM (`pfsp-2016#1`, le décret 2018-102 ne fixe pas le montant). Valeur 101/117,
  date 82/98 ; planchers relevés.
- **Reste (socle, pas ce dépôt)** : les 16 points de valeur en écart sont tous des valeurs du modèle à une
  date conventionnelle antérieure à la première saisie du guide (1950-01-01 : 11 droits d'enregistrement,
  IS/CN/IGR, TVA ; droits de douane 2007-01-01). `ppg-agreement` les compte « guide absent » au lieu de les
  rapprocher de `attestee_le` comme le fait `socle.repere`. À verser au backlog du socle (autre session) ;
  rien à corriger côté guide sans source antérieure. Option retenue par l'utilisateur (25/12), en coordination
  avec la roadmap : proposition au backlog du socle (core #84) et à la session roadmap (wt_k4a27e4g4tol) ; ici,
  relever `agreement.lock.yml` après la montée du socle.
- Droits de douane datés par les textes UEMOA (2026-12-25, guide PR suivante, modèle #116/#117 = 2.3.5/2.3.6) :
  étape 2000 `verifie` (règlement n° 02/97 art. 7, 8, 14 ; acte additionnel n° 07/99 ; règlement n° 02/2000),
  nouvelle étape PCS 0,8 % au 2017-07-01 (actes additionnels n° 03/2017, 01/2018, 01/2019), textes relus
  (pdftotext, OCR pour 03/2017). Modèle : bandes 0-3, RS et PCS au 2000-01-01, PCS 0,8 % au 2017-07-01.
  Accord : valeur 105/120, date 85/100, texte 63/63 ; les 15 écarts restants sont les valeurs
  conventionnelles à `attestee_le` (correctif du socle attendu). Reste : PCC 0,5 % (protocole CEDEAO
  A/P1/7/96, date d'entrée en vigueur non lue) non saisi avant 2015 ; circulaire ivoirienne de 2000 non retrouvée.
- Suite (25/12, PR #65, #66 ; modèle 2.3.7 #118) : ppg-core monté à 59f6be7, arbre du modèle recapturé
  (`ppg-verify-all --no-render` OK) ; rattachement `tva-cgi#2` retiré (il amputait la table publiée des taux de
  TVA du CGI et des synoptiques DGI) : le modèle cite à la place l'annexe fiscale 2025 (art. 359 du CGI).
  Leçon : un rattachement `#n` restreint aussi les citations affichées ; vérifier les pages `_gen` après usage.

## Lacunes / à reconstituer (sources non trouvées en ligne)

- **Barèmes antérieurs à 2024** : IS, CN et IGR sur salaires (1960-2023), avec les lois
  modificatrices successives. Non retrouvés en ligne ; à chercher dans les Journaux officiels de la
  République de Côte d'Ivoire. *(2026-12-09 : état 1997-2023 chiffré, voir la section du
  2026-12-09 en fin de fichier ; 1960-1997 reste à reconstituer.)*
- **Fiscalité coloniale (AOF)** : capitation et cédules des années 1930-1940 ; textes précis à
  reconstituer dans les JO de l'AOF et de la colonie de Côte d'Ivoire. *(2026-12-22 : plan validé, étapes 1 (socle-uemoa) et 2 (antécédents
  AOF dans les chapitres) : `docs/notes/periode-coloniale-plan.md`.)*
  *(2026-12-22 : inventaire des sources propres à la colonie, `docs/notes/inventaire-sources-coloniales-ci.md` :
  JO CI sur Gallica 1899-1920 (cb32802066f), budget local et comptes 1901-1950 (cb41280719z, 16 vol.) ; capitation :
  arrêté du 14/05/1901, 2,50 F, plus de 10 ans (JO n° 13, vérifié sur pièce). Reste : texte de l'impôt sur le revenu
  local (présent dans les comptes 1938-1940), arrêtés modifiant la capitation (balayage JO 1902-1920), 1955-59,
  6 entrées à verser au registre commun ; inventaire AOF commun proposé à la session Sénégal.)*
- **Détail du RICF** (barème de réduction pour charges de famille) et des seuils (fraction exonérée
  portée à 320 000 FCFA, qui est celle des pensions et rentes viagères : sourcée sur la note DGI
  00026 le 2026-12-03) : à sourcer article par article sur l'ordonnance 2023-719 et la doctrine
  DGI (les PDF n'ont pas été ouverts en entier, seulement les synthèses).
- **Revenus non salariaux** (BIC, fonciers, etc.) : hors périmètre de cette première page.

## Modèle OpenFisca

- *(Périmé, corrigé le 2026-12-22 : le modèle existe, `../../openfisca-cote-d-ivoire`, v1.8.0 ; voir § du 2026-12-07.)*
  **Aucun modèle OpenFisca Côte d'Ivoire** disponible comme dépôt voisin
  (`/home/benjello/projets/openfisca-cote-divoire` absent, aucun nom approchant). Le barème est donc
  saisi d'après les textes, pas lu via `socle.openfisca_params`. Quand un modèle existera : l'ajouter
  en dépendance locale de l'extra `site` et lire le barème via le socle (`inventaire`, `bareme`).

## Vues riches du socle (enrichissement 2026-12-01)

Ajout des **vues riches** (`socle.figtools_riche.figure_tabs`, onglets Graphique / Données itables
interactives / Sources / Base législative), sans retrait de contenu factuel :

- `site/impot-revenu.qmd` : barème ITS 2024 (`fig-ir-bareme`) + callout « Base législative du barème ».
- `site/impots-indirects.qmd` : taux de TVA (`fig-tva-taux`) et cinq bandes du TEC CEDEAO (`fig-tec-bandes`).
- `site/annexe-comptes-nation.qmd` : PIB nominal base 2015 en table interactive (`fig-pib-nominal`).
- Infrastructure : socle bumpé vers `main` (contenait `figtools_riche`), `itables>=2.9.2` ajouté à
  l'extra `site` du `pyproject.toml`, `site/references.json` enveloppé en `{"items": [...]}` (format
  attendu par `figtools_riche._ref_index`, accepté par Quarto et `socle.references`).

### Frises non forcées, faute de dates sourcées (→ à reconstituer)

Le socle fournit `socle.frise` (figures en escalier de valeurs datées), mais **aucune frise n'a pu
être tracée** sans invention de date :

- **Taux normal de TVA** : la baisse de **20 % → 18 %** par la loi de finances 2003 est sourcée
  (@ciocde2016ci), mais seule la date de 2003 est datée ; la **date d'entrée du taux de 20 %** n'est
  pas sourcée. Une frise exige ≥ 2 dates d'effet sourcées → reportée. À reconstituer : texte et date
  d'instauration du taux de 20 % (directive TVA de l'UEMOA / CGI ancien, JO). Instruit le 2026-12-08
  (`sources-afrique-ouest/docs/notes/uemoa-droit-derive.md`) : 20 % est le plafond de la fourchette
  UEMOA (15-20 %, dès la directive 02/98), mais **antérieur** : réforme de janvier 1994, 25 → 20 %
  (Banque mondiale 13115-CI, 1994, p. 11 ; texte ivoirien non retrouvé) ; taux unique de 20 % HT par
  l'annexe fiscale de la loi n° 2001-338 du 14 juin 2001, art. 6 (JORCI n° 26 du 28 juin 2001,
  vérifié). Avec 2003 (18 %), la frise a désormais ≥ 2 dates d'effet sourcées. Détail et fichiers :
  `sources-afrique-ouest/docs/notes/uemoa-droit-derive.md` (§ TVA).
  **Fait (2026-12-25)** : frise du taux normal `fig-tva-escalier` (bloc `tableau_valeurs` + `escalier: true` du plan
  `fiscalite-impots-indirects-plan.yml`, valeurs 1982/1994/2003 du dispositif) ; callout « À confirmer » de la page réécrit
  (textes de 1994 et 2003 absents ; taux réduits avant 2009 non datés, 11 % fin 1997 selon le FMI, hors figure).
- **Accises** (`dispositifs/droits-accises.yml`) : directive 03/98/CM/UEMOA
  modifiée par 03/2009/CM/UEMOA (vérifiée) ; parfumerie et cosmétiques 5-15 %, assiette au prix
  sortie-usine hors TVA (art. 4). Tabacs : directive 01/2017/CM/UEMOA, fourchette 50-150 %
  (art. 6), transposition au 31 décembre 2019 ; abroge 03/98 pour les tabacs (vérifiée). Même note ;
  à reporter dans le dispositif.
  **Fait (2026-12-25)** : section « Le cadre communautaire » de `_droits_accises.qmd` (directives 03/98, 03/2009, 01/2017 ;
  intitulés et articles relus sur les PDF : 03/2009 pdftotext, 01/2017 OCR) ; références `uemoa1998dir03`, `uemoa2009dir03`,
  `uemoa2017dir01`. Le dispositif garde les seuls textes nationaux (une directive ne s'applique pas directement).
- **Barème de l'IR** : un seul état daté disponible (ITS 2024). Les barèmes antérieurs (IS, CN, IGR
  avant 2024) ne sont pas retrouvés (cf. lacunes ci-dessus) → pas de frise IGR→ITS possible pour
  l'instant. À reconstituer via les JO pour permettre une frise du taux marginal supérieur.

## À faire ensuite

- [x] Catalogue de séries (`catalog.yml`) monté (vérifié 2026-12-25 : `catalog.yml`, séries `ci.*`). Registre : pas de `sources/registre.yml` local, le registre commun est `west-africa` ; `corpus.yml` et `sources/textes-officiels.yml` existent.
  *(montage vérifié ci-dessus)*
- [x] Pages TVA et droits de douane, séries macro (vérifié 2026-12-25 : `site/fr/fiscalite/_impots_indirects.qmd`, `_annexe_comptes_nation.qmd`, séries TOFE au `catalog.yml`).

## Rendement par impôt : ITS et TVA à reconstituer (2026-12-01)
Le plan comptes nationaux (`plan-macro.yml`) relie désormais les dispositifs au TOFE détaillé BCEAO
EDEN (`corpus/bceao/tofe-sn-ci-ml-2018-2022.csv`, bloc CÔTE D'IVOIRE). Snapshots créés :
`data/seriescache/ci-recettes-fiscales.csv` (agrégat « Recettes fiscales ») et
`ci-commerce-exterieur.csv` (« Impôts sur le commerce extérieur » = rendement des droits de douane,
rattaché à `droits-douane`). **Non isolables** dans cette source, donc `serie_rendement` vide :
- **ITS / impôt sur les traitements et salaires** : la ligne « Impôts directs » du TOFE est **nulle**
  (0,000) sur 2018-2022. Rendement à reconstituer (annuaires DGI, lois de règlement).
- **TVA** : aucune ligne TVA n'est isolée dans ce TOFE (seul l'agrégat « Recettes fiscales »).
  Rendement à reconstituer (DGI).
Ces deux séries débloqueront `ratios_prelevements_md` et `structure_recettes_md` de `socle.plan`.
- [x] **TVA 1986-1992 (fait 2026-12-25)** : relevés FMI `ci-tva-1986-1988` (SM/89/230 tabl. 13 p. 65) et `ci-tva-1989-1992`
  (SM/96/276 tabl. 21 p. 28), TVA intérieure + importations (+ pétrole à partir de 1990), TPS exclue ; PIB du même document
  (`ci-pib-fmi-1986-1992`) ; rattachement `tva` de plan-macro.yml ; figure `rendement-tva` dans `_impots_indirects.qmd`.
  Relevé de contrôle `ci-tva-1987-1991` (SM/92/224 tabl. 20, non tracé) : 1987-1989 identiques, 1990 −1,6, **1991 −19,6** dans
  SM/96/276 (≈ ASDI, 19,7, rangé hors TVA en 1996 : rapprochement arithmétique, non documenté). Valeur du relevé = somme
  de lignes lues (aucun total TVA imprimé), composantes dans la `note`.
- [x] **TVA 1993-1996 (fait 2026-12-25)** : `ci-tva-1993` (SM/95/301 tabl. 21 p. 62 du PDF, 133,1) et `ci-tva-1994-1996`
  (CR/98/46 tabl. 21 p. 73 du PDF : 163,6 / 201,4 / 248,6) ; PIB du même document dans `ci-pib-fmi-1986-1996`
  (1993 SM/95/301 tabl. 2 : 2 921,3, car son tableau des recettes n'a pas de ligne PIB ; CR/98/46 : 4 256,0 / 4 987,7 / 5 473,6).
  1993 identique dans CR/98/46 (PIB 2 946,2 : révisé). CR/98/46 : PDF téléchargé en /tmp (scan, OCR pour repérer la page).
- [ ] TVA, reports : **après 1996, TVA intérieure non isolable** (CR/99/70 tabl. 20 et CR/04/157 tabl. 20 fusionnent
  « VAT and withholding tax (ASDI) » ; TVA pétrole et importations séparées) : voir si un document postérieur (CR/00/..,
  rapports 2005-2012, SM/ annexes de programme, DGI) redonne la TVA intérieure seule, ou accepter un agrégat TVA + ASDI
  (rupture de périmètre, à décider). 1997 « Est. » dans CR/98/46 ; 1994 « Est. » dans SM/95/301 et SM/96/276 (réalisé dans CR/98/46).
  CR/08/142 et CR/09/33 sans détail fiscal. 1981-1985 non isolée (SM/86/128 tabl. XXVIII, SM/85/146, SM/84/81, SM/83/93 : « General taxes »
  seulement ; SM/81/45 et SM/82/85 non relus ; lignes « VAT and customs duty » des opérations du Trésor non exploitées) ; Banque mondiale
  DRD-227 (`bm-1987-drd227-vat-cote-ivoire.pdf`) : voir ci-dessous.
- [x] **TVA avant 1986 (constat du 25/12, agent documentaliste, couche texte seulement)** : **non isolable en niveau**.
  SM/81/45 tabl. XXVII p. 115 du PDF (1976-1980) et SM/82/85 tabl. XXX p. 101 (1977-1981) : ligne la plus fine « 5.1 General
  taxes » ; TVA à l'importation rangée dans les recettes affectées. Écarts à confirmer sur image entre les deux documents (1976
  « domestic taxes on goods and services » 47,842 / 50,60 ; 1980 « General taxes » 50,05 / 48,890). BM DRD-227 tabl. 4 p. 24 :
  **ratios seulement** (source CIRES 1985) — TVA intérieure/PIB 0,021 (1975), 0,031 (1980), 0,043 (1982) ; TVA importations/PIB
  0,029 / 0,031 / 0,026 ; parts dans les recettes fiscales ; tabl. 9 : taux effectifs 1971-1982. **Relu sur l'image (25/12)** :
  parts dans les recettes fiscales **citées** dans `_impots_indirects.qmd` (clé `bm1987drd227`, tabl. 4, p. 24 du PDF) ; ratio
  « Dom. VAT/GDP » **non cité** : il vaut effort fiscal × part TVA+TPS en 1965, 1980, 1982, mais pas en 1970 (0,026 contre 0,021)
  ni en 1975 (0,021 contre 0,028) ; aucun niveau reconstitué. Non suivis : CIRES 1985,
  `bm-1981-3113-finance-vol3-annexe2.pdf`, annuaires BCEAO.
- [x] **Impôt sur le revenu des personnes 1992-2001 (fait 2026-12-25)** : `ci-ir-personnes-1992` (SM/96/276, 56,4), `-1993` (SM/95/301, 49,7),
  `-1994-1996` (CR/98/46 : 58,0 / 68,8 / 77,0), `-1997-2001` (CR/04/157 tabl. 20 p. 24 : 97,8 / 104,8 / 115,8 / 128,2 / 133,5) ;
  ligne « Individual income taxes » ; PIB du même document dans `ci-pib-fmi-1981-2001`. Contrôle : 1989-1991 de SM/96/276 = 55,2 / 60,5 / 53,9
  contre 55,2 / 64,2 / 58,5 dans `ci-its-cns-igr-1987-1991` (SM/92/224) : rupture en 1992 (1990 −3,7, 1991 −4,6 ; le relevé 1987-1991 n'est pas
  révisé : à arbitrer). Ruptures de PIB en 1997 (CR/04/157 : 6 842 contre 5 984,4 dans CR/99/70).
- [x] **ITS, TVA, AIRSI et recettes totales de la DGI 2015-2019 (fait 2026-12-25)** : relevés `ci-its-dgi-2015-2019` (ligne « tot. ITS » : 353 553 / 403 044 / 430 301 / 475 764 / 503 211 M FCFA), `ci-tva-dgi-2015-2019` (ligne « Tva » : 327 995 / 361 225 / 422 679 / 471 327 / 516 274), `ci-airsi-dgi-2015-2019` (ligne distincte, annexes) et `ci-recettes-dgi-2015-2020` (« Total général », 2020 : 2 352,135 Md du texte), d'après les rapports d'activités de la DGI 2016-2019 (tableau comparatif, tabl. 1 p. 32 du PDF en 2019, et annexes), chaque année dans le rapport le plus récent qui la donne ; PDF en /tmp ; unité M FCFA telle qu'imprimée. 2020 : le rapport 2020 n'a pas de tableau par impôt ; 2011, 2013, 2015, 2021+ en 404. Contrôles : 2017 identique entre rapports 2017 et 2018 ; 2018 ITS 474 449 (rapport 2018) contre 475 764 (rapport 2019, dont l'écart imprimé suit 474 449) ; TVA 2018 471 328 / 471 327. Pas de PIB dans ces rapports. **Question ouverte : rattachement** à `ratios_prelevements_md` / `structure_recettes_md` (plan-macro.yml, **non modifié**) : périmètre DGI (recettes brutes, hors douane ; périmètre de la ligne « Tva » non établi, à vérifier : importation ?) et PIB à choisir (EDEN base 2015 ou FMI), à décider avant raccord aux séries FMI 1986-2001.
- [ ] Impôt sur le revenu, reports : **2002 et après cherchés le 2026-12-25, rien de sûr trouvé** (aucun relevé écrit). Rapports FMI
  postérieurs à 2004 lus en texte natif (tableaux des opérations de l'administration centrale) : CR/07/312 (tabl. 4a, 2004-07), CR/08/142,
  CR/09/326, CR/10/228, CR/11/194, CR/11/328, CR/12/117, 12/170, 12/183, CR/13/172, CR/14/84, CR/15/147, 15/341, CR/16/147, 16/383, CR/17/372,
  CR/18/95, 18/182, CR/19/366, CR/22/206, CR/25/91 : tous ne donnent que « Direct taxes » (agrégat, impôt sur les sociétés compris), jamais une
  ligne « Individual income taxes » / ITS ; CR/22/206 (Selected Issues) décrit l'impôt sur le revenu (PIT) sans série. Pas de statistical
  appendix FMI postérieur à CR/04/157 repéré (CR/05-06 non ivoiriens ou sans détail). TOFE BCEAO (DBnomics) : « Impots directs » seul. Pistes
  non suivies (hors FMI, à instruire) : rapports d'activités de la DGI (p. ex. 2017) et DGTCP/DGBF (lois de règlement), Banque mondiale
  « Relever le défi de la mobilisation fiscale » (2019, sous réserve), annuaires INS ; 2002 : seul CR/04/157 (« Est. », non retenue).
  1986 manque ; question ouverte : « Individual income taxes » ≠ « ITS » stricto sensu (inclut IGR et autres impôts sur les personnes,
  hors contributions patronales).
- [x] *(périmé : existe au socle depuis core#169, `composantes:` de ppg-manual-series, déjà employé pour la TVA 1986-1996 ; SOC-24 fait, 27/12)* Piste socle (core) : relevé « composé » (valeur = somme de composantes lues, chacune avec sa ligne) pour ne plus calculer
  la somme à la main ; avec la piste `serie_pib` en segments, éviterait les relevés de PIB propres à un rattachement.

## Modèle openfisca-cote-d-ivoire en retard sur la loi (2026-11-30) — *périmé (vérifié 2026-12-25 : le modèle porte `impot_revenu/bareme_its.yaml` daté du 2024-01-01 avec la note DGI 00026 ; modèle en 2.3.8, `CHANGELOG.md`)*
~~La page IR utilise le barème ITS 2024 (ordonnance 2023-719, 6 tranches mensuelles 0/16/21/24/28/32 %).~~
~~Le modèle `openfisca-cote-d-ivoire` porte encore l'ancien **IGR** (paramètre `impot_revenu.bareme`,~~
~~date 1950-01-01, 8 tranches 0/9/13/16,7/20/26/31/37,5 %, seuils annuels 300 000→10 106 000) : il~~
~~**ne reflète pas la réforme 2024**. À faire (modéliste) : dater/sourcer le nouveau barème ITS dans~~
~~le modèle (année de revenu 2024, ordonnance 2023-719, J.O. CI). Modèle non ajouté en dépendance ici~~
~~(obsolète + openfisca-core<35). La page reste la source à jour, d'après la loi.~~
## Corpus JO : le SGG ne le permet pas (2026-12-03)
Sondage détaillé : `docs/notes/corpus-jo-sgg.md`. `web.sgg.gouv.ci/journal-officiel` n'offre qu'un
fascicule (n° 18 du 2 mai 2002, scan, téléversé 5 fois) ; le JO complet est derrière
l'identification abonnés de `sgg.gouv.ci/jo.php`. Pas de `corpus.yml` ni de connecteur. À arbitrer
(humain) : demander un accès abonné au SGG, ou constituer au cas par cas les fascicules cités à
partir de copies ministérielles (finances.gouv.ci, famille.gouv.ci…), ce qui demanderait au moteur
`socle.corpus` un mode « liste d'URL explicites ».

## Corpus de textes gratuits et vérification des dispositifs (2026-12-03)
Détail : `docs/notes/corpus-textes-gratuits.md`. Corpus `${POLICY_GUIDES_SOURCES}/cote-divoire/corpus/official-gazettes` (35 textes
officiels gratuits : DGBF, budget.gouv.ci, Trésor, DGI, Douanes, CNPS, SGG), connecteur
`reperes_cote_ivoire.jo_corpus`, manifeste `corpus.yml`. Dispositifs ITS, TVA, douane revus
(citations dans `sources/citations-jo.yml`). Reports :
- ~~**Chapitres à corriger**~~ — FAIT (voir « Remise en ordre des chapitres » ci-dessous) :
  `_impot_revenu.qmd` l. 126 — le relèvement
  300 000 → 320 000 F porte sur la fraction exonérée des pensions et rentes viagères (note DGI
  n° 00026, p. 1 et 3), pas sur « les plus bas salaires » ; `_impots_indirects.qmd` l. 154-172 —
  en 2015 le PCS est à 1 % (circ. 1687), les taux PCS 0,8 % + PUA 0,2 % sont attestés par les
  circulaires 1883 (2017) et 2258 (2023) ; remplacer @deloitte2024ci par la note DGI 00026.
  Golden à régénérer après rendu.
- **TVA 20 % → 18 % (LF 2003)** rétrogradé `annonce` : texte national introuvable en libre accès
  (JO/CNDJ abonnés ; finances.gouv.ci vide pour 2003).
- **Barèmes IS/CN/IGR 1960-2023** : toujours à reconstituer (CGI anciens non diffusés).
- Annexes fiscales 2013-2016 et 2021 introuvables en libre accès sur un site national.
- Ordonnance n° 2023-719 et ordonnance n° 2026-03 : texte intégral absent des sites nationaux.
- OCR complet à faire si un dispositif « sécurité sociale » est ouvert : loi 99-477,
  ordonnance 2019-636, CGRAE 2012 (statut `indexe_sommaire`).
- Socle (à remonter) : option `--no-verify-tls` pour la CLI ; `verifier` aveugle aux
  numéros de circulaire ; détection des couches texte non décodables à l'indexation.

## Dépouillement CNPS / CGRAE / SMIG (2026-12-03)

Fait : `dispositifs/cotisations-sociales.yml`, `dispositifs/smig.yml`, `data/smig.csv`, 14 citations
(`sources/citations-jo.yml`), note `docs/notes/depouillement-cnps-smig.md` ; 5 textes ajoutés au
corpus (2012-04, 2012-05, 2013-03, 2020-04, 2021-03), OCR complet de 5 scans.

Reports :
- ~~Manifeste : l'entrée `decret-2013-791` (clé 2013-02) contient le décret 2013-711 (fichier SGG
  interverti) ; à requalifier ou retirer lors d'un nettoyage du cache (le vrai décret = 2013-03).~~ — fait
  (2026-12-04 : requalifiée, voir « Finitions » en fin de fichier).
- Décret n° 2022-986 (SMIG 75 000) : réessayer `dcf.ci` (injoignable le 2026-12-03).
- JO (abonnés) : taux retraite CNPS avant 2012 et sa répartition, plafond retraite 2 700 000 FCFA
  (texte et date), décret SMIG 36 607 FCFA et SMIG antérieurs, texte officiel de l'ordonnance
  2012-03 (seule une copie ressaisie est libre), textes CGRAE d'avant 2012 (6 % / 12 %, `annonce`).
- Non traités : CMU (CNAM), SMAG, SMIG horaire, minima catégoriels.
- ~~`docs/notes/corpus-textes-gratuits.md` compte encore 35 textes~~ — fait (49, 2026-12-03).

## Dépouillement prestations familiales / enregistrement / impôt foncier (2026-12-03)

Fait : `dispositifs/prestations-familiales.yml` (5 étapes), `dispositifs/droits-enregistrement.yml`
(8), `dispositifs/taxe-fonciere.yml` (5), 24 citations (`sources/citations-jo.yml`), note
`docs/notes/depouillement-pf-enregistrement-foncier.md` ; 7 textes ajoutés au corpus (2015-01,
2017-03, 2018-02, 2020-05, 2022-03, 2022-04, 2024-05 ; corpus : 47 fascicules).

Reports :
- Aucune page `site/` ni golden pour ces trois dispositifs (non demandé) ; à ouvrir si besoin. — droits d'enregistrement : FAIT (chapitre pilote, 2026-12-04, voir plus bas).
- JO / textes non libres : décrets de montants PF avant 2015 et date d'effet des montants
  prénatales / maternité / foyer ; décret n° 2017-486 ; ordonnances 2013-280, 2014-163, 2015-206
  (dates exactes 10 → 7 → 6 → 4 %, aujourd'hui `annonce`) ; AF 2014 art. 9-11 (taux fonciers
  9 % / 3 %, date d'effet 2014 tirée des notes du CGI HTML) et AF 2016 art. 12.
- À réconcilier : seuil art. 754 (10 M selon DGI vs 0 selon CGI 2026) ; « 3 % si vendeur non BIC »
  (barème DGI 2020) ; plus-value art. 762 (15 % vs 17 % × 20 %, relire AF 2025 art. 37) ;
  AF 2026 13 % vs 0,5 % sur la valeur marchande ; numérotation art. 28/29 de l'AF 2025.
- ~~Erreur DGI à signaler dans les pages : « Système fiscal ivoirien » 2024 p. 60 (échanges 4 % / 10 %,
  périmés depuis l'AF 2019 : 3 % / 2 %)~~ — déjà signalée (NB du dispositif, rendu).
- Le CGI HTML (dgi.cgici.com/V2026) n'est pas archivé dans le corpus : envisager une capture datée
  des pages 40-43 et 177 si on veut le citer avec `verifier`.
- ~~`sources/textes-officiels.yml` : l'en-tête annonce toujours « 35 textes »~~ — fait (49).

## Dépouillement retraites / droits d'accises (2026-12-03)

Fait : `dispositifs/retraites.yml` (7 étapes), `dispositifs/droits-accises.yml` (21), 17 citations
(`sources/citations-jo.yml`), note `docs/notes/depouillement-retraites-accises.md` ; 2 textes ajoutés
au corpus (2012-06 décret 2012-652, OCR ; 2022-05 fiche CNPS vieillesse ; corpus : 49 fascicules).

Reports :
- JO / textes non libres : arrêtés de pension minimum CNPS (30 000 F : date et texte) ; ordonnance
  2026 modifiant la loi 99-477 (réforme d'octobre 2025, aujourd'hui `annonce`) ; ordonnance 2025-407
  (prime spéciale CGRAE) ; règles CGRAE d'avant 2012 ; ordonnance 2018-145 (accises, date d'effet) ;
  annexes fiscales 2015, 2016, 2021 ; ordonnances TSU antérieures et 2014-50.
- `cgrae.ci` bloqué (HTTP 503) : vérification manuelle.
- Couche texte à encodage décalé (+29) des annexes fiscales 2017 et 2018 : la FTS n'y trouve rien ;
  à remonter au socle (détection à l'indexation, ou OCR forcé de ces deux fichiers).
- Divergences à suivre : base minimale tabac AF 2025 (40 000 F dans le PDF DGBF vs 20 000 F au CGI) ;
  brochure DGI 2025 (solidarité 2 % au lieu de 6 %) ; brochure 2024 (tarifs TSU périmés).
- ~~Coquille de la loi 99-477 art. 150 à signaler dans les pages~~ — déjà fait : signalée (« sic »)
  dans `dispositifs/retraites.yml`, rendue dans le chapitre « salariés du secteur privé ».
- ~~Pas de `site/` ni golden~~ (chapitres ouverts depuis) ; ~~compte de 49 textes~~ — fait (cf. ci-dessous).

## Remise en ordre des chapitres et du décompte du corpus (2026-12-03)

Constat : le commit 7b939e1 avait déjà appliqué l'essentiel des corrections (pensions 320 000,
PCS 1 % en 2015, Deloitte retiré de tous les qmd) sans mettre ce backlog à jour. Complété et
revérifié sur les PDF du corpus (OCR tesseract + image) :
- `site/fr/fiscalite/_impot_revenu.qmd` : « relevé de 300 000 à 320 000 FCFA » la fraction exonérée
  des pensions et rentes viagères, note DGI 00026 avec pages (p. 1 et 3 ; abattement de 20 %
  supprimé : p. 5) ; réduction de 75 % pour les retraités de plus de 70 ans (p. 3).
- `site/fr/fiscalite/_impots_indirects.qmd` : 2015 = RST 1 %, PCC 0,5 %, PCS 1 % transitoire
  (circ. 1687, nouvelle réf. `cidouanes2014tec`) ; PCS 0,8 % + PUA 0,2 % attestés par les circ. 1883
  et 2258 (nouvelle réf. `cidouanes2023tec`) ; ajoutées à `site/fr/fiscalite/references.json`.
- `sources/citations-jo.yml` : qmd ajoutés aux `fichiers` des quatre citations ; p. 5 de la note 00026.
- Décompte : 49 textes (49 entrées du manifeste, 49 PDF, cache : 35 `indexe`, 13 `indexe_ocr`,
  1 `indexe_sommaire`) dans `sources/textes-officiels.yml`, `corpus-textes-gratuits.md`, `corpus-jo.md`.
- Erreur DGI « Système fiscal ivoirien » 2024 p. 60 : déjà signalée (NB) dans
  `dispositifs/droits-enregistrement.yml`, rendue dans le chapitre droits d'enregistrement.
- Build : `ppg-structure`, `ppg-assemble --optimize`, golden recapturé (inchangé : il ne
  suit pas le texte courant), `ppg-acceptance` OK, `ppg-deploy verify --render` OK, pytest 5/5.

Reports :
- Texte (et date) qui a fait passer le PCS de 1 % à 0,8 % + PUA 0,2 % : non trouvé dans le corpus
  (la circ. 1883 dit déjà « demeurent en vigueur ») ; le chapitre le dit « à établir ».
- ~~Réf. `cidouanes2017tec` de `references.json` pointe `douanes.ci/node/40613`, la citation JO
  le PDF `base_documentaire/3786.pdf` : à harmoniser.~~ — fait (2026-12-04).
- `deloitte2024ci` reste dans `references.json` : conservé (2026-12-04), car encore référencé par
  `glossaire.yml` (entrées `its` et `ricf`, champ `references`) ; à remplacer là par une source
  primaire (note DGI 00026) avant de le retirer des quatre `references.json`.
- `ppg-acceptance` échoue (tiers unpkg, site_libs dupliqués) si l'on assemble sans `--optimiser` :
  toujours suivre la commande du workflow.
- Le golden ne détecte pas une correction de texte courant (contenu identique après réécriture) :
  limite à noter côté socle.

## Finitions (2026-12-04)

Fait :
- `sources/citations-jo.yml` : champ `cherche` (phrase de l'objet, p. 1) sur les circulaires 1883
  (« CEDEAO basé sur la version 2017 du Système Harmonisé ») et 2258 (« … version 2022 … ») : les deux
  numéros sont illisibles à l'OCR (tampons « N° _* © 8 3 7SEPMBPE », « N° _? 2 5 8 #8PE »). `verifier`
  (socle local, `uv run --with-editable ../../socle-socio-fiscal`, mode constat) : les deux `retrouve`,
  p. 1, correspondance `cherche`. Constat dans `sources/citations-jo.constat.yml` (fichier engendré,
  nouveau ; `--appliquer` non utilisé).
- `cidouanes2017tec` : URL = PDF archivé au corpus (`base_documentaire/3786.pdf`, cf. `provenance.csv`)
  dans les quatre `site/fr/*/references.json` ; `url_page` node/40613 conservée au manifeste.
- Manifeste : `decret-2013-791` → `decret-2013-711` (requalifié : titre, date 2013-10-18, champ `note`),
  même rang (clé cote_ivoire-2013-02 inchangée, aucun fichier supprimé) ; titre de
  `decret-2013-791-sgg` et note de la citation SMIG mis à jour.

Reports :
- Le dépôt doit tirer la version du socle qui gère `cherche` / `.constat.yml` (sinon `verifier` du
  socle épinglé ignore `cherche`) ; décider si `citations-jo.constat.yml` est versionné ou ignoré.
- Constat (65 citations) : 39 `retrouve`, 20 `sans_reference` (fiches CNPS, brochures DGI,
  communiqués) et 6 `absent_corpus` (ordonnance 2012-03 ×2, arrêté 2020-065, AF 2017 art. 3, AF 2018
  note, AF 2023 art. 4) :
  ajouter des `cherche` ou les textes au corpus.
- Le rendu (`references.json` modifié) n'a pas été relancé ici (build fait par un autre agent).
- `docs/notes/depouillement-cnps-smig.md` cite encore l'ancien id `decret-2013-791` (→ `decret-2013-711` ; note historique).

## Retiré des pages publiées (2026-12-04, garde-fou anti-jargon du socle)
« Ce qui manque » de `site/fr/fiscalite/_annexe_comptes_nation.qmd` → « Limites des séries » ;
renvois « portée au backlog du dépôt » retirés de `_impot_revenu.qmd` et `_impots_indirects.qmd` ;
« en cache » reformulé (`index.qmd`, `fiscalite/index.qmd`, note de lecture PIB) ; « voir
cotisations-sociales.yml » → « voir le volume Cotisations sociales » (`dispositifs/retraites.yml`).
Reports :
- désagréger l'agrégat « Recettes fiscales » par impôt (ITS, TVA, autres indirects) depuis une
  autre source (annuaires DGI/DGD, lois de règlement) → structure des recettes complète ;
- reconstituer le rendement propre de l'ITS (ligne « Impôts directs » nulle dans le TOFE EDEN
  2018-2022) et de la TVA (aucune ligne TVA isolée).

## Chapitre pilote droits d'enregistrement (2026-12-04)

Fait : fiche de plan `docs/notes/fiscalite-droits-enregistrement-plan.md` (architecte) ;
`site/fr/fiscalite/_droits_enregistrement.qmd` réécrit selon `rediger-un-chapitre.md` du socle
(~100 → ~7 150 mots de source ; cinq ruptures : 2012 crédit-bail, 2013-2015 droit de vente
10 → 4 %, 2016 droits sociaux, 2017 successions, 2024 cessions hors notaire ; blocs
`.chronologie-repliable` avec colonne « Portée ») ; 9 clés ajoutées à `site/fr/fiscalite/references.json`
(`ci2011af2012`, `ci2016af2017`, `ci2018af2019`, `ci2023af2024`, `cigouv2015ccm`,
`dgi2020baremeenregistrement`, `dgi2022doctrine`, `dgi2024systemefiscal`, `cicgi2026`) ; 4 entrées
de glossaire (`droits-enregistrement`, `droit-mutation`, `droit-fixe`, `credit-bail`) ; golden
recapturé (seul ce chapitre change). Les quatre réconciliations ouvertes (art. 754, « 3 % vendeur
non BIC », art. 762, DGI 2024 p. 60) sont dites dans le texte comme divergences de sources ; elles
restent ouvertes ci-dessous. La divergence AF 2026 13 % / 0,5 % relève de la taxe foncière (domicile
unique) : non traitée dans ce chapitre.

Reports (documentaliste) — ancres `<!-- RECHERCHE … -->` du chapitre :
- Ordonnances n° 2013-280 (24-4-2013), 2014-163 (2-4-2014), 2015-206 (24-3-2015), 2015-771 : texte,
  taux fixé par chacune, date d'effet (JO abonnés ; SGG ne les publie pas ; communiqués CCM du
  24-4-2013 et du 22-4-2015 sans taux) ; source d'époque disant l'objectif (l'objectif « Doing
  Business » n'est connu que par un communiqué non lu → non publié).
- Art. 754 : régime des capitaux < 10 M (ord. n° 2013-281 ; AF 2013 art. 14) ; « 3 % si vendeur non
  soumis aux BIC » (barème DGI 2020) : quel texte ? ; AF 2025 art. 37 (art. 762) à relire, et date de
  création du prélèvement sur plus-value (section sans tableau replié faute d'évolution).
- Mise en place : texte fondateur et régime colonial (enregistrement en AOF) ; date du droit fixe de
  18 000 F ; barème des successions d'avant 2017 ; tarif de l'art. 754 avant 2013 ; AF 2016 art. 12.
- Contexte de chaque réforme dans les sources de l'époque (CCM, FMI, presse) : rien d'écrit au-delà
  des exposés des motifs.
- Rendement : relever les lignes « 716 Droits de timbre et d'enregistrement » / « 7162 Droits
  d'enregistrement » des lois de finances au corpus (LF 2012 : 126,3 Md
  prévus contre 82,8 ; LDFI 2014 : 66,0 Md, avec une ligne 71623 café-cacao ; LF 2024 : 215,1 Md dont 7162 =
  173,1 Md) — chiffres repérés, non vérifiés ni publiés ; compléter par lois de règlement / DGI ;
  puis figure budgétaire, part du PIB base 2015.
- Population couverte : nombre d'actes enregistrés par catégorie (statistiques DGI).
- Indice des prix à la consommation pour les montants en FCFA constants : l'IHPC de la BCEAO
  (`ci-ipc`, 1971-2024) sert au barème de l'IGR année par année, 1979-2023 (2026-12-09,
  `socle.bareme_reel`, @fig-ir-igr-annuel). Restent en FCFA courants : droit fixe, abattement
  successoral. À vérifier dans `ci-ipc` : recul de 68,4 à 63,6 en 1997 et 66,5 en 1998 comme en 1999
  (la Banque mondiale donne une hausse en 1997) — comparer EDEN et l'INS avant de s'y fier.

Reports (bibliographe / dépôt) :
- `dgi2024impotstaxes` : la clé dit 2024, le document à l'URL est l'édition 2025 (Word du
  04-06-2025) et n'a pas de date → citations rendues « Direction générale des impôts, p. 70 »,
  ambiguës à côté des autres publications DGI. Décider d'une date et l'appliquer dans les quatre
  `references.json`.
- Les annexes fiscales (`type: legislation`, sans auteur) se rendent par leur titre complet dans
  l'appel de citation : lourd ; envisager un auteur institutionnel ou un titre court.
- `dispositifs/droits-enregistrement.yml` : champs `article` en « p. 75 du PDF » (règle 13 : « p. 75 »),
  repris tels quels dans la « Base législative » engendrée ; la base liste aussi la transcription
  notariale non officielle de l'ord. 2014-163. À corriger par le documentaliste.
- `uv run pytest` prend un pytest hors environnement (ModuleNotFoundError) ; la commande qui passe :
  `uv run --extra site --with-editable ../../socle-socio-fiscal --with pytest python -m pytest` (5 tests).

Besoins socle (à remonter, non modifié ici) :
- `socle.dispositif` : un champ `portee` (rupture / étape de… / ajustement) par étape, et un rendu
  « registre replié » (texte, article, page, portée) qui remplace la table manuelle ; `chronologie_md`
  n'a ni colonne Portée ni classement.
- `base_legislative_md` : normaliser « p. N du PDF » → « p. N » ou le signaler en recette.
- `ppg-acceptance` : contrôle des TODO/RECHERCHE oubliés visibles et des clés de glossaire `#g-` sans
  entrée.

## Modèle (constat du 2026-12-07, session « agents »)

- [x] (fait, vérifié le 2026-12-22 par lecture du code : commit 28e576c du modèle, v1.1.0 ;
  `impot_traitements_salaires.formula_2024_01_01` → `calculs_salaires.its_mensuel` lit `bareme_its` et `ricf`,
  tests sur la note DGI n° 00026) `openfisca-cote-d-ivoire` : `parameters/.../bareme_its.yaml` (ITS 2024, sourcé) existe mais
  n'est lu par aucune formule ; `variables/impots_directs.py` lit encore l'ancien barème (IGR, non
  sourcé). À brancher (agent `modeliste`). Constat par lecture du code, non testé par simulation.
- [x] (fait le 2026-12-22 : README réécrit — modèle voisin, capture dans `data/instantanes.yml`, rendu sans le
  modèle ; commentaire périmé `openfisca-core<35` retiré de `pyproject.toml`, le modèle 1.8.0 demande `>= 43`)
  `README.md` (§ « Modèle OpenFisca ») et § « Modèle OpenFisca » ci-dessus disent qu'aucun modèle
  n'existe (cherché sous `openfisca-cote-divoire`) : il existe, `../../openfisca-cote-d-ivoire`
  (`OpenFisca-Core >=34.2.6,<36.0`, cf. § du 2026-11-30). À corriger.

## Valeurs de la TVA et des droits de douane saisies dans les dispositifs (2026-12-05, `socle.repere`)

- Fait : `parametres:` dans `dispositifs/tva.yml` et `droits-douane.yml` ; `_impots_indirects.qmd`
  lit les taux par `repere.en_vigueur` (plus de constantes en dur) et rend l'historique replié par
  `repere.section_md(valeurs=False)` ; socle verrouillé à `d33f84c`, golden format 2 recapturé.
  Détail : `socle-socio-fiscal/docs/notes/plan-helper-section-dispositif.md` § Étape 3.
- `chemin` déclaré, instantané non capturé : la capture (`ppg-snapshots --from-measures`)
  se fait dans l'environnement du modèle ; elle permettrait `repere.ecarts` (loi ≠ modèle).
- Prélèvements communautaires saisis au seul état 2018 (circulaires 2017 et 2023) ; **lacune** : date
  et texte du passage du PCS de 1 % à 0,8 % (l'état 2015 reste en prose). Taux d'origine de 20 %
  non daté. Jargon « n'a pas été retrouvé » dans le rendu de `_impots_indirects` (vient de `tva.yml`).

## Pages minimales sur `socle.repere` (2026-12-06 : accises, taxe foncière ; enregistrement déclaré)

- Fait : `parametres:` d'après les étapes ; accises : `id:` sur 17 étapes et `etapes:` (plusieurs
  étapes au même jour) ; section des taux avant la chronologie dans `_droits_accises` et
  `_taxe_fonciere` (`DATE = "2026-12-01"`) ; `_droits_enregistrement` inchangée (tableau
  `tbl-enr-etat-2026` déjà présent), ses 20 paramètres sont déclarés seulement. Provenance « couche
  texte à encodage décalé » passée en `lecture:` (non publié). Détail :
  `socle-socio-fiscal/docs/notes/plan-helper-section-dispositif.md` § Étape 4.
- Reports : étapes à créer pour dater tabacs 36 % (ord. 2018-145), vente d'immeubles 6 % (2014) et
  4 % (2015, aujourd'hui daté de l'étape « barème constaté 2020-2023 »), crédit-bailleur 2 % (2015,
  daté 2024) ; non saisis : marbres et cosmétiques 2018, foncier 13 %/15 % des immeubles
  d'entreprise, constructions inachevées 15 %→10 % (2022), enregistrement sociétés 0,3 %/0,1 %,
  plus-value immobilière, 3 % hors BIC, publicité foncière 0,6 %. À relire : foncier entreprises
  9 % en 2025 (11 % supprimé « par erreur de graphie »), eau et cartouches datés « situation
  2024-2025 », date d'effet 2014 du foncier ; « couche texte » restant dans `smig.yml`.

## Reports de l'étape 5 du helper de section (socle, 2026-12-06)

Détail : socle-socio-fiscal/docs/notes/plan-helper-section-dispositif.md, « Étape 5 ».
- `data/instantanes.yml` capturé (3 entrées, environnement jetable openfisca-core 34) ; aucun écart loi/modèle.
- Après commit du socle : relever le verrou, rendre, golden (historiques des boissons et des bandes de douane
  transposés : bandes en lignes).
- Jargon dans le texte engendré (8 tournures : « couche texte », « texte non consulté », « n'a pas été
  retrouvé ») → `lecture` ou réécriture.
- ~~Tabacs 36 %, ventes 6 %/4 %~~ **fait (2026-12-06, non commité ; rendu et golden faits avec le socle local)** :
  tabacs 36 % au 2018-02-15 (`tabacs-2018#2`, annexe 2019) ; `vente_immeubles` 6 % au 2014-04-22 et 4 % au
  2015-04-14 (au lieu de 2020-01-01), `credit_bailleur` 2 % au 2016-01-04 (au lieu de 2024-01-01), rattachés à
  l'étape `mutation-2013` (#4, #2, #3) ; dates d'effet calculées (décret 61-175), JO non lus
  (`docs/notes/sourcage-etapes-tabacs-mutations.md`). Choix : 38 % gardé au 2018-01-01 (convention des
  annexes, la note DGI dit 2 janvier) ; 7 % gardé au 2013-04-24 (date de l'ordonnance ; effet calculé
  2013-05-19). Restent : JO de l'ordonnance 2018-145 introuvable ; lire les ordonnances 2013-280, 2015-206,
  2015-771 (CNDJ) ; crédit-bailleur 2013-2015 (5 % ou moitié du droit commun) non tranché ; boissons de
  l'ordonnance 2018-145 datées 2018-02-14 contre 2018-02-15 pour les tabacs (même texte) : harmoniser ;
  la page des droits d'enregistrement ne publie pas encore ses paramètres. Verrou du socle à relever.

## Premier plan de chapitre (étape 6 du helper de section, 2026-12-07)

- Fait : `docs/notes/fiscalite-impots-indirects-plan.yml` (patron SN) ; `_impots_indirects.qmd`
  inclut `_gen/indirects-*.md` : historique et continuités de la TVA, prélèvements communautaires
  (valeurs, sans glossaire), continuités de la douane, base législative. Les taux de TVA et les
  bandes du TEC restent dans les figures à onglets (`repere.en_vigueur`). Socle verrouillé à
  `1ee3ce0` ; `ppg-verify-all` vert.
- ~~Suite : pages minimales en blocs de plan~~ : fait (2026-12-07) — accises, taxe foncière : un plan par page
  (`docs/notes/fiscalite-<dispositif>-plan.yml`, blocs valeurs, historique, continuités, base
  législative dans `_gen/`) ; socle verrouillé à `11728ea` ; `ppg-verify-all` vert.

## Rendement par bloc de plan (socle `rendement`, 2026-12-07)

- Fait : `plan-macro.yml` (`unite`, `serie_prix: ci-ipc`, dénominateurs recettes fiscales et
  recettes totales et dons) ; bloc `{type: rendement, ref: droits-douane}` dans le plan des impôts
  indirects, à la place de la cellule écrite à la main ; figure `fig-rendement-douane` (% des
  recettes fiscales) ; golden re-capturé. Ancre `tbl-rendement-cat` remplacée par
  `tbl-rendement-douane` (aucun renvoi).
- 2026-12-07 : en-tête de colonne « Impôts sur le commerce extérieur » (`libelles` du
  rattachement, socle `Rattachement.libelles`) au lieu de « Rendement » ; golden re-capturé.
- Verrou relevé (socle a7d9ac0) ; `ppg-verify-all --all` OK.
- Reste : TVA sans série propre (ligne non isolée dans EDEN) ; séries 2018-2022 seulement
  (prolonger par le TOFE DGE/DPPSE 2018-2023 du catalogue).

## Historique de la sécurité sociale avant 2000 (NATLEX, 2026-12-08)

- Liste : `${POLICY_GUIDES_SOURCES}/west-africa/docs/notes/natlex-securite-sociale-avant-2000.csv` (colonne
  `pays` = `cote_ivoire`) : 39 textes 1968-1999 (dont 11 accords internationaux), texte intégral
  pour 3 seulement (`corpus/national-sources/natlex/`). Repères : modifications du code de prévoyance
  sociale (lois 71-332, 88-1115, 94-436), plafond de cotisation retraite (décret 85-320 du
  23/04/1985), allocations familiales (décret 78-119), statut CNPS (décret 82-332).
- Le code de prévoyance sociale lui-même (loi 68-595 du 20/12/1968) n'a pas de notice NATLEX :
  à chercher au JO (LLMC-Digital ou ANOM, voir `precis-diffusion/docs/notes/sources-civ-mali.md`).
- Reste : retrouver les textes sans PDF au JO, puis en tirer taux, plafonds et dates d'effet pour
  l'historique sourcé (aujourd'hui à partir de 1999).

## Impôts sur salaires avant 2024 et TVA historique : deux sources versées (2026-12-09)

Sources : (1) Ministère du Budget, DGI, *Impôts et taxes en Côte d'Ivoire* (tableau synoptique),
**édition 2022** (113 p., PDF du 18/05/2022), URL publique ccge-ci.com, copie au corpus
`sources-afrique-ouest/corpus/national-sources/dgi/dgi-2022-impots-et-taxes-synoptique.pdf` (capture.txt
et SHA256SUMS du dossier `dgi/`) ; (2) Banque mondiale DRD-227 (1987), déjà au corpus. Pages =
pages du PDF.

### Fait
- `dispositifs/impot-revenu.yml` : étape `1960-2023` scindée en `1960-1997` (`a_reconstituer`) et
  `cedulaires-1997-2023` (`verifie`, barèmes attestés au 31/12/1997 par le FMI SCR 98/46, p. 43-44,
  et en 2022 par la DGI, p. 18-22). IS 1,5 % de 80 % du brut ; CN 0 / 1,5 / 5 / 10 % (seuils
  mensuels 50 000, 130 000, 200 000) ; IGR R = [80 % B - (IS+CN)] x 85 %, R/N, impôt =
  R x t/(100+t) - k x N, seuils annuels 300 000 à 10 106 000. Paramètres `taux_is`, `bareme_cn`,
  `bareme_igr` (datés 1997-12-31, supprimés 2024-01-01).
- `dispositifs/tva.yml` : étape d'origine remplacée par `1960-1993` (DRD-227 : taux TTC par année,
  tableau 6 p. 27 ; trois taux p. 19) et `1994-2002` (BM 13115-CI p. 11 ; FMI p. 46 : 20 % / 11 % au
  31/12/1997 ; LF 2001 art. 6) ; DGI 2022 citée (18 % HT, 9 %, p. 47-48). `taux_normal` :
  1982 0,25 (équivalent HT de 20 % TTC), 1994 0,20, 2003 0,18 → **frise du taux normal possible**.
- `sources/textes-officiels.yml` : `dgi-impots-et-taxes-2022` ajouté **en fin de fichier** (rang 6
  de 2022 : clés existantes inchangées ; nouvelle clé cote_ivoire-2022-06, non sondée).

### Reste / lacunes
- **Date « 31 décembre 1997 » affichée « Depuis »** dans les tables de valeurs : c'est la première
  date ATTESTÉE, pas une date d'effet ; les barèmes étaient sans doute en vigueur avant. Trouver
  les textes d'origine (CGI ancien, LF) pour dater correctement.
- **Barème de l'IGR de 1988** (recherché) : non trouvé. Le FMI SCR 98/46 (p. 44 du PDF) donne
  seuils et taux nominaux au 31/12/1997, identiques à 2022 sauf le **dernier seuil (10 600 000 au
  FMI, 10 106 000 à la DGI ; la constante k de la DGI donne 10 106 000 → coquille probable du
  FMI)** ; il ne donne pas les constantes k ni le nombre de parts.
- **Tableau du nombre de parts (quotient familial de l'IGR)** : absent des deux sources.
- **CN, tranche 130 001-200 000** : la DGI 2022 (p. 20) imprime 1,5 %, le FMI 5 % ; retenu 5 %
  (coquille probable de la DGI), à confirmer sur le CGI.
- **Modifications entre 1997 et 2022** non recherchées (continuité supposée sur deux points).
- **TVA, taux majoré vers 1987** : DRD-227 incohérent (30 % TTC depuis 1982 p. 19, mais « actuel »
  26 % TTC = 35 % HT p. 44, ce que confirme le 35 % supprimé en 1994).
- **Taux réduit** : historique non saisi (moitié du taux normal TTC dès 1962 ; 11 % au 31/12/1997 ;
  taux unique en 2001 ; 9 % attesté fin 2011, la directive 02/2009/CM/UEMOA autorisant 5-10 %).
  La date `2003-01-01` du taux réduit de 9 % dans `tva.yml` n'est **pas sourcée** (à revoir).
- **Page `site/fr/fiscalite/_impot_revenu.qmd`** (encadré l. 38-42 et l. 158) dit encore les
  barèmes 1960-2023 introuvables : à réécrire (1997-2023 désormais chiffrés). Golden
  (`golden/contenu.json`) et `_gen/` non régénérés : à recapturer après relecture.
- Édition **2025** du même guide dans `${POLICY_GUIDES_SOURCES}/cote-divoire/corpus/official-gazettes/2025/` (129 p.), non touchée.
- Modèle OpenFisca : écarts signalés dans `openfisca-cote-d-ivoire` (branche à créer
  `sources-dgi-2022`) — base de l'IGR sans déduction IS+CN ni facteur 85 %, IS et CN non modélisés
  avant 2024, taux de l'IGR arrondis (0,09 au lieu de 10/110…).

## OpenFisca Côte d'Ivoire, branche `sources-dgi-2022` (v1.2.0, 09/12/2026, non commitée)

Fait : IS et CN modélisés avant 2024 ; base de l'IGR conforme à la DGI 2022 ([0,8 B − (IS+CN)] × 0,85) ; taux
exacts t/(1+t) ; inversion net → brut exacte et vectorisée (points de rupture + `np.interp`, toutes périodes,
ITS 2024 compris) ; valeurs datées 1950 avec `attestee_le: 1997-12-31`. Reste :
- Valeurs par défaut avant les dates attestées : CN appliquée avant la loi 62-61 (1962) ; TVA avant 1982 (taux TTC
  annuels du DRD-227 non saisis, 25 % HT appliqué) ; taux réduit 9 % appliqué avant 2012 (11 % attesté en 1997).
- CN 130 001-200 000 : 5 % (FMI) retenu contre 1,5 % (DGI 2022, coquille probable) — à confirmer sur une 3e source.
- Constantes k de la DGI : écarts ≤ 25 F/part avec le barème exact (arrondis de la source).
- Pensions avant 2024 non imposées dans le modèle ; versements volontaires de retraite (≤ 6 %) non déduits.
- ITS 2024 : base brut − cotisations non vérifiée ; cotisation CMU (`sante_salarie`) ni déduite du net ni inversée ;
  inversion supposant l'absence de pension (cumul salaire + pension dans la base de l'ITS).
- Hypothèse d'un salaire mensuel constant (barèmes mensuels CN, ITS).
- Tableau des parts 1997-2023 non sourcé (règle confirmée par deux exemples de la note DGI 00026).
- IRF, IRC, IRVM indéfinis avant 2008 (préexistant). IS, CN et abattements non clos en 2024 (inutilisés ensuite).

## Imposition des salaires 1979-1997 (dépouillement du 09/12/2026)

Note : `${POLICY_GUIDES_SOURCES}/cote-divoire/docs/notes/civ-imposition-salaires-1980-1997.md` ; 13 PDF (FMI 1981-1996, BM 3113)
dans `corpus/national-sources/historique/` (non versionné). Barème IGR de la loi de finances 1979, attesté de déc. 1980
à janv. 1986 (seuils sur revenu net d'IGR : 300 000 / 525 000 / 900 000 / 1 350 000 / 2 250 000 / 3 750 000 /
7 500 000), équivalent exact au barème 1992-2022 (réécrit sur le revenu avant IGR) ; 1987-1988 : « only minor
changes » en impôts directs (SM/89/230). Reste :
- Assiette de l'ITS et de la CN avant 1992 : 100 % du brut (résumés 1980-1986) ou 80 % ? Date du passage à 80 %.
- Formule R = [80 % B − (IS+CN)] × 85 % attestée seulement à partir de 1992 (avant : retraite 6 %, frais 15 %).
- Contribution de solidarité nationale de 1 % : statut en 1988 inconnu (temporaire jusqu'à fin 1983, écartée en
  1990, présente 1992-1995).
- Tableau des parts : jamais donné (plafond de 5 seulement).
- À obtenir : Guide fiscal et douanier 1985/1986 (HathiTrust, recherche seule → PEB) ; Marchés tropicaux 1988-1989 ;
  JORCI 1987-1988 (LLMC-Digital, ANOM, BnF) ; IMF eLibrary 96/6 (captcha) ; Gallica, theses.fr, HAL non interrogés ;
  version française des rapports FMI 1981-1982 (dans /tmp/imfarch, non dépouillée) ; pages en OCR seul à relire
  (1983, 1995, 1996).
- Repères : l'étape 1960-1997 d'`impot-revenu.yml` peut devenir « barème attesté 1980-1986 » ; OpenFisca : la date
  `attestee_le` peut reculer à 1980-12 (PR #94 ou suivante), avec l'incertitude d'assiette avant 1992.

## Impôts sur les salaires 1978-1997 (09/12/2026)

### Fait
- `dispositifs/impot-revenu.yml` : étapes `1960-1977` (`a_reconstituer`), `cedulaires-1978` (BM 3113,
  janv. 1978), `cedulaires-1979` (LF 1979 ; résumés FMI déc. 1980 à janv. 1986 ; 1987-1988 présumés
  inchangés, SM/89/230), `cedulaires-1992-2023` (ex-`cedulaires-1997-2023`, + SM/92/224 et SM/95/301).
  Paramètres `taux_is`, `bareme_cn`, `bareme_igr` datés 1978 et 1979 ; seuils IGR de 1978 convertis sur le
  revenu avant IGR (*interprété*). Page `_impot_revenu.qmd` : paragraphe et encadré mis à jour.
  Relevé : `${POLICY_GUIDES_SOURCES}/cote-divoire/docs/notes/civ-imposition-salaires-1980-1997.md`.
- Complément (09/12, non commité), pages relues sur l'image (`pdftoppm`) :
  - `cedulaires-1979` : + SM/83/93 (p. 25, « as at January 1983 », barèmes identiques, OCR confirmé) et
    SM/84/81 (p. 69 pivotée ; la date coupée se lit « as at January 1984 »).
  - `cedulaires-1992-2023` : + SM/96/276 (p. 64 : ITS 1,5 % de 80 % du brut, retraite déductible ≤ 10 % et
    300 000, barème CN 50 000 / 130 000 / 200 000 → 1,5 / 5 / 10 %). **L'IGR et la CSN n'y figurent pas**
    (p. 63-64 : 1.2.1 BNC puis 1.2.2-1.2.3, puis 1.3) ; cité pour IS et CN seulement.
  - `1960-1977` : la retenue à la source de l'IGR étendue aux salaires est confirmée pour la Côte d'Ivoire
    (FMI, *Surveys of African Economies*, vol. 3, ch. 8, p. imprimée 269, en-tête « IVORY COAST 269 », lu
    par la recherche plein texte archive.org, livre en prêt) mais par **le budget de 1968**, pas en 1969
    comme le disait le relevé : nature corrigée, texte ajouté. Même passage : impôt cedulaire sur les
    bénéfices porté de 25 à 32 %, TVA moyenne 28 % sur les importations. **À corriger dans le relevé**
    (`sources-afrique-ouest`, § 2.5 : « 1969 » → « budget de 1968 »).
  - `cotisations-sociales.yml` : nouvelle étape « CNPS — état attesté en janvier 1986 » (SM/86/128, p. 84,
    lu sur l'image) : PF 5,50 % et AT 2,50 % employeur, plafond annuel 840 000 ; retraite 1,80 % employeur,
    1,20 % salarié, sans plafond.
  - Golden recapturé (cotisations privé 18 → 21 cellules ; `_impot_revenu.html` 66 → 102, ce dernier dû
    surtout à la table de rendement de la section suivante, non commitée). Rendu fait avec
    `--with-editable ../../socle-socio-fiscal` : avec le verrou actuel, `plan-macro.yml` (liste) échoue.

### Reste / lacunes
- **Contribution à la charge des employeurs** (taxe patronale) : aucun dispositif. Lu sur l'image, janv. 1986
  (SM/86/128, p. 84, CGI art. 67-75) : abattement forfaitaire de 20 % ; 12,5 % personnel local (9 BGF +
  1,5 BSIE + 2 ONFP), 20 % expatriés du privé (16,5 BGF + 1,5 BSIE + 2 ONFP) ; taxe d'apprentissage 1 %
  (loi 66-615 du 23/12/1966), même base et abattement, ONFP. Juin 1996 (SM/96/276, p. 65, lu sur l'image) :
  contribution employeurs 11,5 % sur les expatriés, apprentissage 0,5 %, « national contribution » 1,5 %,
  taxe additionnelle de formation continue 1,5 %. Réformes de 1991-1992 (9 → 4 → 2,5 %, SM/92/224 p. 122)
  déjà au relevé. → créer `dispositifs/contribution-employeurs.yml` (ou l'intégrer à un dispositif).
- Cotisations juin 1996 (SM/96/276, p. 65, lu sur l'image), à saisir en étape : PF 5,5 %, AT 2-5 % employeur,
  plafond annuel 840 000 ; retraite 2,4 % employeur, 1,6 % salarié, plafond mensuel 1 500 000.
- Assiette IS/CN avant 1992 (brut ou 80 %), formule du revenu imposable IGR avant 1992, CSN 1 % de 1984
  à 1991, nombre de parts selon la famille, barèmes 1960-1977.
- Sources : *Guide fiscal et douanier* 1985-1986 (HathiTrust, search-only), *Marchés tropicaux* 1988-1989,
  JORCI 1987-1988 (LLMC, ANOM, BnF) ; versions françaises des RED 1981-1982 (FMI, non dépouillées).
- openfisca-cote-d-ivoire : saisir les paramètres 1978-1991 (bareme IGR, CN, IS) — PR #94 fusionnée
  (barèmes 1997-2023), les dates antérieures restent à porter.

## Rendement des impôts sur le revenu 1981-1991 : relevés documentaires (09/12/2026, non commité)

### Fait
- `data/releves/ci-ir-personnes-1981-1985.yml` (FMI SM/86/128, tabl. XXVIII, p. 129 du PDF, ligne
  « Individual », millions convertis en milliards) et `ci-its-cns-igr-1987-1991.yml` (SM/92/224, tabl. 20,
  p. 77, ligne « Personal income (ITS/CNS/IGR) » ; 1988-1990 recoupés dans EBS/91/133, tabl. 7, p. 22).
  Les dix valeurs relues sur l'image de la page (`lecture: image`). Caches écrits par
  `ppg-manual-series refresh` ; entrées `ci.ir_personnes_1981_1985`, `ci.its_cns_igr_1987_1991` du catalogue.
- `plan-macro.yml` : `impot-revenu` → `serie_rendement: [ci-ir-personnes-1981-1985, ci-its-cns-igr-1987-1991]`
  (segments, rupture marquée d'office en 1987). `_impot_revenu.qmd` : table `rendement_md` + encadré
  « Rendement récent à reconstituer ».

### Reste / lacunes
- **Déploiement : exige un nouveau verrou socle** (`uv lock --upgrade-package socle`) une fois le socle
  relu et commité (`ppg-manual-series`, `serie_rendement` en liste). Avec le verrou actuel, `plan-macro.yml`
  ne se valide plus (liste refusée) : ne pas pousser ces changements avant le verrou.
- Golden à recapturer (`_impot_revenu.html` : cellules 66 → 102) après relecture.
- Ratio au PIB 1990-1991 calculé sur le PIB base 2015 (rétropolé, +38 % sur l'ancienne base) alors que les
  recettes sont celles publiées à l'époque : 1,7 % et 1,4 % contre ~2,4 % et ~2,2 % sur le PIB du tableau
  FMI (2 693 et 2 690 Md). À trancher : PIB `ci-pib-nominal-eden-long` (couvre 1960-2024, mais « ancienne
  série raccordée, non rebasée, saut 1989-1990 ») ou WEO (rétropolé base 2015, 1980-2024), ou pas de ratio.
- 1986 manque (SM/89/230, tabl. 13, recettes 1986-88, p. 65, non relevé) ; 1992-1997 : annexes
  statistiques SM/95/301 et SM/96/276 à dépouiller. 1981-1985 et 1987-1991 restent deux périmètres.
- Chronologie : `socle.plan.chronologie_rendement_md` disponible (colonne « Rendement » par étape) ; non
  branchée dans la page (golden), à décider.

## openfisca-cote-d-ivoire : barèmes 1978-1979 (PR #95, 09/12/2026)
- PR https://github.com/openfisca/openfisca-cote-d-ivoire/pull/95 ouverte (1.3.0), non fusionnée.
- Reports : assiette 80 % et formule R non sourcées avant 1992 (formule de 1992 appliquée par défaut) ;
  contribution de solidarité 1 % non modélisée ; pas de barème des parts avant 2024 ; cotisation retraite
  salariale de 1978 non sourcée (6,3 % dans le modèle, 1,2 % selon le FMI en janvier 1986 : à porter).

## Grandeurs pivots (2026-12-09, chantier veille/pivots de sources-afrique-ouest)
`pivots.lock.yml` (nouveau) épingle quatre pivots BCEAO du dépôt régional `${POLICY_GUIDES_SOURCES}/west-africa`
(fiche `docs/chaines/pivots.md` § Côte d'Ivoire) : `depenses-tofe-bceao-ci` (`ci-tofe-depenses`) et
`ihpc-bceao-ci` (`ci-ipc`) au 2025-03-19, `recettes-tofe-bceao-ci` (`ci-tofe-recettes`) et
`recettes-fiscales-tofe-bceao-ci` (`ci-recettes-fiscales`) au 2026-11-27 (export EDEN direct, partiel
2018-2022, que le cache reprend). Contrôle : `uv run --project ../../socle-socio-fiscal ppg-pivots --status`.
- [x] *(périmé : pivots TOFE au millésime EDEN 2026-12-26, 1960-2025, commit 1f72d0e, Q114 a)* `depenses-tofe-bceao-ci` « en retard » sur l'export du 2026-11-27 : 2022 = 9 666,3 contre 9 666,4
  (arrondi) ; rester au 2025-03-19 (épingler le partiel retirerait 1960-2017 et 2023-2024 du contrôle).
- [x] *(périmé, GUI-63 : caches prolongés à 2025 par l'export EDEN direct du 2026-12-26, 1f72d0e ; ratios 1990-2024 ; vérifié le 27/12)* `ci-tofe-recettes` et `ci-recettes-fiscales` s'arrêtent en 2022 ; le miroir 2025-03-19 va à 2024
  (R1 2023-2024, recettes fiscales 2023 = 6 508,0) : prolonger le cache le jour où une page l'emploie.

## Convention de date

- **Dates (décision du 10/12/2026, voir socle `.pi/agents/modeliste.md`)** : date de la valeur = entrée en vigueur (obligatoire) ; sans clause d'effet, JO + délai légal (CIV 3 jours francs, décret 61-175 — borne inférieure : le jour de publication est celui du registre du ministère de l'Intérieur, art. 2 ; SN lois 70-14/2021-21 ; Mali à documenter). `official_journal_date` = date réelle du JO, absente si pas de JO ou inconnue ; signature, délai, raisonnement → `documentation`.


## Figures riches (2026-12-09, chantier « figures riches » du socle)
- [x] Toutes les figures des volumes passent par le composant riche du socle (onglets Graphique,
  Données exportables, Sources détaillées tirées de `catalog.yml` par `figtools_riche.charger_catalogue`) :
  rendement (`plan.rendement_onglets`), annexes PIB/comptes, salaire minimum (`figure_escalier_csv`,
  FCFA courants et constants, IHPC BCEAO). Include `_gen/*-rendement.md` retiré (même table dans
  l'onglet Données). `_freeze` régénéré, golden recapturé, `ppg-verify-all` vert (`figures_riches : 0`).
- [x] Commit APRÈS poussée du socle et de socle-uemoa, avec `uv lock --upgrade-package socle-socio-fiscal
  --upgrade-package socle-uemoa` (les pages appellent les nouvelles fonctions). `.venv` local : socle en
  éditable, `uv sync --extra site` le rétablit.
- [x] PR modèle https://github.com/openfisca/openfisca-cote-d-ivoire/pull/99 (1.7.0, FUSIONNÉE le 10/12, 404c5b9 ; instantané recapturé, dispositif accises aligné au 2018-01-02, 41 chemins ajoutés accises/enregistrement/foncier) : AT/PF JO 1999 sur clé
  1999-09-06, PF 5,5 % avant 1999 (FMI SM/86/128), accises boissons/tabacs 2018-01-02. Fait.
- [x] Sans chemin (2026-12-22) : modèle 2.1.0 (PR openfisca-cote-d-ivoire#107, fusionnée) : `irf_personnes_physiques`,
  `tsu_litre`, `tsu_kilogramme` (tarifs légaux de l'art. 408, convention retenue) ; douane : `prelevements` scindé en
  `rs`, `pcc`, `pcs`, `pua` (chemins vers `impots_indirects.prelevements_communautaires.*`, qui existaient déjà).
  Instantané et arbre recapturés sur origin/master 2.1.0 ; `parametres` : 0 écart.
- [ ] Modèle : doublon `droits_douane.prelevement_communautaire_de_solidarite` (1 %, lu par aucune formule) à retirer
  dans une prochaine version majeure.
- [x] Rendu et golden des dispositifs alignés : faits avec le commit « figures riches » (même pages _impots_indirects) ; déploiement à la prochaine poussée.
- [ ] Taux AT minimal/maximal avant 1999 : texte non retrouvé (FMI 1986 donne 2,5 % unique).
- [x] (2026-12-22) Autres paramètres droits_accises du modèle : datés depuis les versions 1.5-1.7 d’après les dispositifs ; eau et cartouches datées le 2026-12-22 (§ en fin de fichier).

## Reversé du backlog du socle (D20, 20/12/2026 ; source : socle-socio-fiscal/docs/notes/a-reverser-aux-guides-2026-12-20.md)

#### 6. Figure `None` si la série est vide (socle L. 1316) — cible `docs/notes/backlog-ci.md`


- [x] (vérifié le 2026-12-22) Les séries sont non vides (`ci-recettes-fiscales` et `ci-tofe-recettes` 2018-2022,
  `ci-pib-nominal` 1990-2024) : les deux figures sont tracées. Repli essayé hors rendu (`figure_tabs(None, df vide)`) :
  pas d'exception, onglet « Données » seul avec un tableau vide et son lien de téléchargement. Acceptable comme
  garde-fou (une perte du cache serait vue par `ppg-pivots --status`) ; pas de changement.
  À reverser. A4 : « à vérifier » (demande un rendu ; fichier
  `site/fr/fiscalite/_annexe_comptes_nation.qmd`, l. 144 au 20/12).

Texte complet (socle, inchangé) :

> - [ ] CI : `_annexe_comptes_nation.qmd` l. 141 et 185, figure `None` si la série est vide → ne
>       lève plus (tableau seul) ; vérifier que c'est le rendu voulu.

#### 7. CSL sans suffixe d'année (part CI de socle L. 1324) — cible `docs/notes/backlog-ci.md`


- [x] (fait le 2026-12-22) `site/guide.csl` supprimé : référencé nulle part, les 7 volumes rendent par
  `csl: _socle_guide.csl` (copié par le socle, ignoré par git). Reste de 5152c04 (« plus de copies »).
  À reverser : « 1 CSL suivi dans le dépôt (sans `disambiguate-add-year-suffix`) : le recopier depuis le socle
  ou le supprimer si le volume rend via `csl_pour_langue` » (texte d'origine : § 3 ci-dessus).

#### 8. Libellés FCFA `rr_*` (reste de L. 909, à vérifier) — cible `docs/notes/backlog-ci.md`


- [x] (vérifié le 2026-12-22) La clé `libelles` (3354bd3) sert aux blocs `bareme_reel` des **plans** de chapitre
  (`squelette`/`engendrer`) ; `_impot_revenu.qmd` est écrit à la main : `fr.set_ui(rr_*)` y reste la bonne voie.
  Deuxième usage des mêmes libellés FCFA : plan du Mali (`mali/docs/notes/fiscalite-impot-revenu-plan.yml`,
  bloc `libelles`). Condition « deuxième usage » remplie → proposition **pour socle-uemoa** (libellés `rr_*` en FCFA
  par défaut pour les pays UEMOA) : non portée ici, socle-uemoa sans backlog et avec des modifications d'une autre
  session en cours ; à soumettre au chantier socle-uemoa.
  À vérifier puis reverser : A4 note « reste 1 qmd CI » qui recopie les libellés `rr_*` ; le socle offre
  désormais la clé `libelles` du bloc `bareme_reel` (3354bd3). Entrée socle retirée (périmée) :

> - [x] (périmée, nuit 20/12, A4) Libellés FCFA `rr_*` recopiés dans les trois chapitres : candidats à `socle-uemoa` (couche
>   régionale) si un deuxième usage apparaît.

## Santé et éducation : pilote dispositifs (2026-12-15)

Première alimentation des sections SANTÉ et ÉDUCATION (absentes jusqu'ici), demandée pour nourrir une
microsimulation d'incidence (méthode CEQ) des 11 programmes de transferts publics recensés par le module
s15 de l'EHCVM 2021 (qui ne donne que des occurrences, pas de montants). Détail, limites et tableau
programme par programme : `docs/notes/sante-education-sources.md`. Branche `benjello/sante-education`,
commitée le 2026-12-21 (avec la suite ci-dessous).

Fait :
- 2 nouveaux volumes Quarto scaffoldés (`ppg-volume --minimal`) : `site/fr/sante/` (4 chapitres : CMU,
  gratuité ciblée, moustiquaires, filets sociaux productifs) et `site/fr/education/` (2 chapitres :
  gratuité de l'école/kits/cantines, bourses scolaires). Les deux rendent sans erreur
  (`quarto render .`, `QUARTO_PYTHON` pointé sur le venv `uv` du dépôt).
- 6 dispositifs validés par `socle.dispositif.charger` : `couverture-maladie-universelle`,
  `gratuite-ciblee-soins`, `moustiquaires-milda`, `filets-sociaux-productifs`,
  `gratuite-education-primaire`, `bourses-scolaires`.
- `ppg-check-jargon` passé sur les 6 pages : aucun jargon de dépouillement.
- Page d'accueil (`site/fr/index.qmd`) : partie III ajoutée, renvoyant aux deux nouveaux volumes.

Lacunes (recherche web ouverte, aucun corpus JO local pour ce thème, budget de 75 min) — état revu le
2026-12-21 après la section suivante :
- [x] (repris le 2026-12-21 : 10 textes au corpus ; restes dans « Textes non trouvés » ci-dessous) **Aucun texte réglementaire ouvert sur pièce** : les décrets de la CMU (2014, 2017), de la gratuité
  ciblée (2019) et la loi de 2015 sur l'école obligatoire sont repérés par numéro/date via des sources
  secondaires (Wikipédia, presse), jamais lus directement → statut `annonce`, pas `verifie`. À reprendre
  via `docs/notes/corpus-jo-sgg.md` (déjà identifié comme obstacle : SGG réservé aux abonnés) ou via les
  PDF propres de la CNAM (ipscnam.ci), du ministère de la Santé (sante.gouv.ci) et du MENA
  (education.gouv.ci).
- [ ] **Aucun coût unitaire de soin public sourcé en dispositif** : un ordre de grandeur existe (enquête HHFA
  2023 OMS/Afrique : 792 FCFA adultes/510 FCFA enfants en ESPC, jusqu'à 5 750 FCFA en CHU) mais n'a pas
  été intégré faute de temps — à vérifier et sourcer avant tout usage en microsimulation. (Toujours absent de
  la note CEQ au 2026-12-21, qui retient un calage sur la dépense.)
- [x] (repris le 2026-12-21 : HIMO et COVID-19 en dispositifs ; céréales et nourriture contre travail : barème
  PAM prévu, rang 3, dans la note CEQ ; reste le supplément nutritionnel, ci-dessous) **5 des 11 programmes s15 n'ont reçu aucune recherche** : dons de céréales, nourriture contre travail,
  supplément nutritionnel, HIMO, soutien COVID-19. Indécidable en l'état (pas de recherche, pas
  d'absence du dispositif constatée) — chaque programme mériterait sa propre requête ciblée.
- [x] (fait le 2026-12-21 : déplacé dans `site/fr/protection-sociale/`) **Programme des filets sociaux productifs placé provisoirement dans le volume santé**, faute de
  volume « protection sociale / filets sociaux » dans ce dépôt : à déplacer si un tel volume est créé.
- [ ] (en partie : RAP 2021 donne 3,16 Mds Trésor, 18 jours sur 120 ; coût par repas et effectif toujours
  non publiés) **Cantines scolaires** : volet cité par le PSGouv sans effectif ni coût par repas publiés à la page
  consultée ; à rechercher spécifiquement (rapports PAM/UNICEF, budget MENA détaillé).
      Passe du 2026-12-22 (`docs/notes/recherche-2021/education.md`, fiche `cantines-cout-unitaire-2021`) :
      contribution des parents **25 FCFA par jour** (annonce : témoignage d'élève, MENA 2024, Daloa) ;
      coût unitaire **indécidable** (étude coût-bénéfice DCS/PAM lancée en janvier 2023, non publiée en
      août 2024). Rapport « En route pour la pérennisation des cantines scolaires » : **clos le
      2026-12-22**, il date de juin 2016 (JFL Consultants/DCS, 79 p.), donc sans objet pour 2021 (toujours
      403/406). Effectif : **888 000 élèves nourris par l'État, 18 jours sur 120, en 2018-2019** (OGP
      CI0035, PAN 2020-2022, vérifié ; archive au corpus `ogp/`), concordant avec les 899 401 de 2021
      (GCNF) déjà au chapitre : recoupement fait. Ordre de grandeur ≈ 195 FCFA par repas (mandaté RAP
      2021 / 899 401 × 18, non publiable). Reste : rapport final de l'étude coût-bénéfice
      PAM/Harvard (wfp.org, site DCS en JavaScript ; l'article medRxiv 2026 ne couvre pas la Côte d'Ivoire),
      seule source possible d'un coût unitaire officiel.
      Passe du 2026-12-25 (recherche brève) : Verghese et al., *Frontiers in Public Health* 2020 (10.3389/fpubh.2020.587046),
      analyse coût-bénéfice sur 14 pays dont la Côte d'Ivoire : seul « 265 000 élèves nourris par an » au tableau 1 (champ
      PAM, sans rapport avec les 888 000 de l'État), aucun coût par pays dans le texte (annexes non ouvertes) ;
      WFP-0000038422 (conseil d'administration, « School Meals Investment Case ») : multi-pays. Coût unitaire toujours
      **indécidable** en ligne.
- [ ] (effectif du secondaire absent du RAP 2021, voir ci-dessous) **Bourses** : effectifs de boursiers par niveau non recherchés ; seuils d'éligibilité (points, moyenne
  d'orientation) non traduits en règle simulable.
      Passe du 2026-12-22 (fiche `bourses-secondaire-effectif-2021`) : **indécidable** pour 2021. Seule
      valeur : « plus de 40 000 élèves » en 2026 (KOACI, annonce). L'annuaire DSPS 2020-2021 (PDF vérifié)
      et les poches 2020-2021 et 2021-2022 ne publient pas les boursiers. Restent : annuaire 2021-2022
      — **close le 2026-12-22** : aucun annuaire secondaire 2021-2022 publié, et aucune édition (2018-2019
      à 2023-2024) ne publie les boursiers ; la donnée relève de la DOB — ; fiches servicepublic.gouv.ci et arrêté
      0048/MEN/DOB de 2012 non ouverts ; archives web DOB 2021 ; à défaut, demande directe à la DOB.
      Passe DOB du 2026-12-22 (seconde session) : fiches servicepublic lues (barre annuelle de TGP ou de
      moyenne d'orientation fixée par la CNRAB « en fonction de l'enveloppe budgétaire » ; renouvellement
      MGA ≥ 11 ; nationalité) ; **arrêté 0048 non publié** (lien vide), piste close. Règle simulable :
      seuil = paramètre daté par année (2020-2021 : 157,75 / 14,35). Effectif 2021 : toujours
      **indécidable**, seule voie restante = demande directe à la DOB (hors web). Non reporté au chapitre :
      la condition CMU et le versement TrésorMoney (depuis 2023) sont postérieurs à 2021.
- [x] (fait le 2026-12-21, `--no-render`, 3 volumes) `ppg-verify-all` non exécuté sur ces deux volumes (scaffoldés en mode `--minimal`, hors chaîne
  architecte/plan/rédacteur standard) : à faire si ces chapitres sont repris dans cette chaîne.

Réutilisable Sénégal/Mali : canevas de requêtes (CMU, gratuité ciblée mère-enfant, cantines, kits,
bourses, filets sociaux), schéma dispositif inchangé, commande `ppg-volume --minimal`, et le tableau
« barème trouvé / manquant » par programme s15 comme gabarit de diagnostic avant toute imputation.

## Santé, éducation, transferts : barèmes 2021 sur pièce (2026-12-21)

Suite du pilote ci-dessus, pour imputer les 11 programmes s15 de l'EHCVM 2021. Synthèse (note pour CEQ, hors guide) :
`docs/notes/ceq-baremes-2021-s15.md` ; détail : `docs/notes/recherche-2021/{sante,education,transferts}.md`.
Branche `benjello/sante-education`, commitée le 2026-12-21.

Fait :
- Étapes 2020-2021 sourcées sur pièce dans 6 dispositifs ; 2 dispositifs créés (`soutien-covid-19`,
  `travaux-himo`) ; paramètres chiffrés (`parametres`) pour PFSP, bourses, FSS COVID-19, THIMO.
- 10 textes ivoiriens ajoutés en fin de `sources/textes-officiels.yml` (60 textes) ; pièces (dont
  documents de bailleurs) dans `~/projets/jo-cote-ivoire/_a_verser/{sante,education,transferts}/`.

Reste :
- [x] Ranger les pièces de `_a_verser/` (2026-12-21) : les 10 textes de `textes-officiels.yml` (+ le texte
      ccge 2022 resté absent) rapatriés par `ppg-corpus download` (clés cote_ivoire-2014-03, 2015-02, 2019-03,
      2020-06, 2021-04 à 07, 2022-06 à 08), indexés, OCR des deux scans (2014-03, 2015-02) ; copies `_a_verser`
      identiques (sha256) supprimées. 24 pièces hors manifeste versées dans
      `cote-divoire/corpus/national-sources/<producteur>/` (banque-mondiale, pam, fonds-mondial, gcnf, mena, solidarite,
      sante, pejedec, gouv, data-gouv-ci, faolex, dgbf, droitci, ccesp ; `capture.txt`). Chemins `lecture` des
      dispositifs et notes mis à jour. `_a_verser/` retiré.
- [x] Chapitres `site/fr/sante/` et `site/fr/education/` : reprendre le texte d'après les étapes 2021 ;
      ajouter des chapitres COVID-19 et THIMO (volume « protection sociale ») ; `quarto render` puis
      `ppg-verify-all` (fait le 2026-12-21, voir ci-dessous).
- [x] RAP 2021 (2026-12-21) : volume consolidé de la DGBF (dgbf.ci/rap, 1 702 p.) et RGP 2021 ajoutés à
      `textes-officiels.yml` et au corpus (clés cote_ivoire-2022-09 et 2022-10). Versé au guide (chapitres +
      dispositifs, attribué « RAP 2021 ») : PFSP 192 000 ménages payés (4 × 36 000), 32,79 Mds exécutés ;
      gratuité ciblée (kits distribués, 734 580 accouchements, 0,82 Md sur l'activité FAS) ; cantines
      (3,16 Mds Trésor, 18 jours sur 120, vivres) ; kits 5 162 730 / 5 612 730. Note CEQ mise à jour (points 2, 6).
      La « SITUATION D'EXECUTION 2021 - RAP » de budget.gouv.ci ne couvre que le ministère du Budget (4 p.).
- [ ] RAP 2021, restes : nombre total d'actes de gratuité ciblée et effectif des boursiers du secondaire
      absents du RAP — passe du 2026-12-22 : actes **indécidables** (ni RAP ni RASS, ce dernier non publié
      après 2020) ; acquis : répartition des 18 Mds (DPPD-PAP 2021-2023 : paludisme 5,8, césarienne 5,65,
      accouchement 5,85, FAS 0,7 Md ; `recherche-2021/sante.md` § 2), exécution des lignes DAF non publiée.
      Loi de règlement 2021 et Cour des comptes lues (2026-12-22, suite 5) : exécuté total 11,34 Mds
      (« gratuité des soins ciblés », projet de LR 2021 p. 15), versé au chapitre ; détail par ligne DAF
      **indécidable** (ni LR ni RELF 2021) — piste close ; (fait le 2026-12-21 : étape 2021 de `travaux-himo` et chapitre THIMO) THIMO de l'Agence
      Emploi Jeunes (5 977 jeunes, 572 701 939 FCFA, p. 1283 imprimée) ; bourses MESRS (36,6 Mds,
      p. 632) non versées (enseignement supérieur hors périmètre actuel du chapitre).
- [ ] Textes non trouvés en libre accès (relance juriste 2026-12-22, ~20 min : toujours indécidables ; juriafrica.com
      injoignable, fiches 30452/30453 sur 2017-46/47 à retenter ; NATLEX : titres seuls) : décrets CMU 2017-46, 2017-47,
      2017-123 (montant connu par le communiqué du CM du 22/02/2017, versé au dispositif CMU, statut « verifie ») ;
      décret 2019-498 du 12/06/2019 (c'est la **gratuité ciblée**, « exemption sélective », pas la CMU : cité par la
      Cour des comptes, audit CHU de Treichville 2016-2020, art. 7, 15-17) ;
      arrêtés 003 et 253 de 2019 ; arrêté 0048/MEN/DOB de 2012 ; ordonnance 2020-382 ; décret 2020-997
      à relire sur le scan (extraits pris sur une transcription).
- [x] Supplément nutritionnel et PAM 2021 (2026-12-21, note CEQ lignes 1, 3, 4) : vivres contre travail
      inactif en 2021 (rapport annuel PAM) ; assistance générale PAM 2021 = 29 758 pers., 502 525 USD +
      654 t, sans ration par personne ; supplément nutritionnel **indécidable** (7 t de LNS sans
      bénéficiaires ; vitamine A et malnutrition aiguë sévère : effectifs RAP 2021, sans valeur).
- [x] Supplément nutritionnel : valeur nulle signalée (décision du 2026-12-22, note CEQ point 9 de la méthode).
- [x] Supplément nutritionnel, item s15 (2026-12-22) : code 5 de `s15q01`, **aucun ménage bénéficiaire**
      dans l'EHCVM 2021 (12 965 interrogés, 137 le connaissent, 2 demandes) ; le module ne relève aucun
      montant. La valorisation est sans effet sur l'incidence ; note CEQ point 9 complétée.
- [x] (renvoyé le 2026-12-22) Codes 12, 13, 14 de `s15q01` (EHCVM 2021, sans libellé) : hors périmètre de ce
      dépôt (données d'enquête ; ce dépôt ne traite que le modèle et le guide). Reporté dans
      `openfisca-ceq-afrique-ouest/docs/notes/plan-ehcvm-taxineq.md` (journal du 22/12, étape A2).
- [ ] Supplément nutritionnel, pistes **pour le guide seulement** (plus pour l'imputation, vu l'item s15
      vide) (2026-12-22, `docs/notes/recherche-2021/nutrition.md`) : toujours
      **indécidable**. Lus : PAM ACR 2021 (LNS 7 t sans bénéficiaires ; scolaire 119 343 bénéf., 613 écoles,
      95 jours ; nutrition 100 247 USD sans ventilation) ; BM P161770 ICR (900 004 cumulés, sans valeur).
      Restent : UNICEF CI 2021 (portail 403) et prix
      ATPE (Supply Division) ; PNN et annuaire sanitaire 2021 ; ISR P161770 2021-2022 ; recouper les
      119 343 écoliers PAM avec les cantines du RAP 2021.
- [x] Décisions de méthode côté microsimulation (valeur des kits, calage de la gratuité ciblée, taux
      USD/FCFA 2021, double classement PFSP/COVID) : énoncées dans `ceq-baremes-2021-s15.md`.
- [x] Taux USD/FCFA moyen 2021 (2026-12-21) : 1 USD ≈ 554,6 FCFA = 655,957 ÷ 1,18274 (BCE, série
      EXR.A.USD.EUR.SP00.A, moyenne annuelle 2021) ; versé dans la note CEQ, point 4.

### Décisions de l'utilisateur (2026-12-21) et suite

- Le guide ne porte que les dispositifs et les chiffres publiés ; **aucun calcul par tête** sauf méthode
  énoncée. Fait : calculs retirés des 8 dispositifs (kits, cantines, effectifs PFSP, annualisations).
- Volume **« protection sociale »** créé (`site/fr/protection-sociale`, `ppg-volume --minimal`) pour
  filets sociaux, COVID-19, THIMO.
- Méthode d'imputation et calculs : dans une **note CEQ** (hors guide).
- Commit accordé une fois la reprise faite.

- [x] Déplacer `site/fr/sante/_filets_sociaux.qmd` vers `protection-sociale/` ; créer `_soutien_covid.qmd`
      et `_travaux_himo.qmd` ; renseigner `_quarto.yml` et `index.qmd` des volumes santé et protection sociale.
- [x] Chapitres santé/éducation : remplacer les sections « … pour une microsimulation » par « Chiffres
      publiés » (chiffres attribués à leur source, sans quotient) ; périmètre des `index.qmd` sans renvoi CEQ.
- [x] `site/fr/index.qmd` partie III : ajouter le volume protection sociale.
- [x] Renommer `docs/notes/baremes-2021-s15.md` en note CEQ (`ceq-baremes-2021-s15.md`) : valeurs, calculs
      et méthode (kits valeur basse ; calage sur la dépense pour gratuité ciblée, cantines, MILDA ; taux
      USD/FCFA 2021 ; double classement PFSP/COVID) ; mettre à jour les renvois.
- [x] `quarto render` des 3 volumes, `ppg-check-jargon`, `uv run pytest`, puis `/commit` par l'utilisateur.
      Fait le 2026-12-21 : chapitres `site/fr/protection-sociale/{_filets_sociaux,_soutien_covid,_travaux_himo}.qmd`
      (ancres `sec-ps-*`) ; sections « Chiffres publiés » ; étiquette de la partie III élargie aux
      prestations en espèces ; 3 volumes rendus, `ppg-check-jargon` propre, `ppg-verify-all --no-render` OK
      (6 tests). Commité par l'utilisateur le 2026-12-21.
- [x] Pousser `benjello/sante-education` et ouvrir la PR (accordé le 2026-12-21).

## Publication des volumes santé, éducation, protection sociale (2026-12-21)

PR #3 fusionnée (3244975) ; déploiement bloqué par le golden (accueil modifié) et, au fond, volumes absents de
`structure-fr.yml`. Branche `benjello/structure-transferts` (option A, plan par comptes du socle) :
- [x] `structure-fr.yml` : protection sociale en partie II (prestations en espèces) ; partie III « Santé et
      éducation » (`redistribution_nature`) ; `ppg-structure` régénère accueil et `_quarto.yml`.
- [x] Infobulles du glossaire des 3 volumes ; liens « Comment ce guide est constitué » vers la page du site ;
      formulations de recherche retirées du texte rendu (`gratuite-education-primaire`, `soutien-covid-19`).
- [x] Assemblage `--optimize`, `ppg-acceptance` OK, golden recapturé (32 pages), `ppg-verify-all` OK.
- [x] Commit, PR #4, fusion. Déploiement en échec : titres renumérotés III/IV/V (session parallèle, même copie)
      partis dans la PR #4 ; rétablis I/II/III par la PR #5 (worktree séparé), déploiement vert le 2026-12-22,
      3 volumes en ligne.
- [x] Renumérotation III/IV/V (2026-12-22, branche `benjello/numeros-fixes`) : ce n'était pas une affaire de
      parties en tête mais la règle des numéros fixes décidée le 22/12 (option A du chantier G3, session du socle) :
      chaque partie porte le rang de son compte dans le gabarit `sequence-comptes`, contrôlé par
      `structure.check_fixed_numeral` (socle 0070da3). Socle monté (cad435f → bdc1d5c), titres III/IV/V,
      `ppg-structure`, assemblage, golden recapturé (seul écart : titres de l'accueil), gel des pages
      fiscalité et SMIG rafraîchi (catalogue `west-africa` modifié, contenu inchangé au golden),
      `ppg-verify-all --no-render` et `ppg-acceptance` OK.
- [x] `site/fr/{sante,education,protection-sociale}/comment-constitue.qmd` orphelins : supprimés (2026-12-22, non commité).
- [x] Infobulles de `cotisations-sociales`, `marche-travail`, `retraites` : alignées sur celles de fiscalite
      (2026-12-22). Reste à faire régénérer par l'assemblage pour éviter une nouvelle dérive.
- [x] Contrôle `jargon_depouillement` sans site assemblé : signalé au backlog du socle (2026-12-22).

## Accises : dates d'effet de l'eau, des cartouches et de la TSU (2026-12-22)

Recherche bornée (agent juriste, 30 min), cartouches et eau contrôlées sur pièce.
- [x] **Cartouches** : 12 F au **26 avril 1970** (loi n° 70-209, art. 19 ; JO spécial n° 20 du 15/04/1970 ;
  date d'application de la circulaire des douanes n° 66 du 30/04/1970, douanes.ci 2708.pdf, lue). Étape
  `cartouches-1970` du dispositif ; modèle 1.8.1, PR openfisca-cote-d-ivoire#106 (ouverte).
- [x] **Eau** : tarifs 0/27/165/221/108 F/m³ au **9 janvier 1995** (décret n° 94-657, art. 1er, JO du 05/01/1995
  p. 17-18, copie FAOLEX `corpus/national-sources/faolex/ivc195652.pdf`, lue ; JO + 3 jours francs). Étape `eau-1995`.
- [x] **Convention de délai revue** (2026-12-22) : décret 61-175 relu ; art. 1er = trois jours francs uniformes ; art. 2 =
  jour de publication constaté sur un registre du ministère de l'Intérieur (peut suivre la date imprimée). Les dates
  « JO + 3 jours francs » sont des bornes inférieures ; préférer la date administrative quand elle existe. Consigné
  dans `docs/notes/sourcage-etapes-tabacs-mutations.md`. Aucune date de dispositif changée (eau 1995 : pas de date
  administrative connue).
- [x] Modèle 2.0.1 (ex-1.8.1, PR #106 fusionnée après rebase sur 2.0.0) ; `data/instantanes.yml` recapturé (2026-12-22).
- [ ] Tarif des cartouches avant 1970 (10 F) : non daté.
- [x] **TSU (produits pétroliers)** (2026-12-22, branche `benjello/tsu-affectation`, non commitée) : vérifié sur pièce
  que l'art. 408 du CGI = part Budget + part FER de l'art. 411 (12+73 = 85 super ; 55+20 = 75 essence) ; part Budget
  « modifiable par arrêté interministériel » (art. 411), « fixée par arrêté mensuel » (rapports dépenses fiscales 2018
  p. 9 et 2020-2025 p. 10) ; arrêté de mars 2021 (copie DGH, OCR lu : effet 01/04/2021, super 86,40, gasoil 124,53 ;
  il vise un arrêté n° 043 du 15/03/2021 antérieur) donné en exemple dans `petrole-2014`, **pas** entré dans la série
  (arrêtés suivants inconnus). Nouvelle étape `petrole-2025` : part électricité au 01/07/2025 (ord. 2025-406, CGI
  art. 411 : 20/20/5 F/l, 20 F/kg DDO et fuel-oil). _gen, golden recapturés ; verify-all, acceptance OK.
- [x] TSU, ord. 2025-406 (2026-12-22, PR #18 fusionnée) : communiqué du Conseil des
  ministres du 18/06/2025 (copie Fratmat, lu sur pièce) : l'ordonnance ne modifie que l'art. 411 ; adoptée avec
  l'abrogation de la TSDAR (ord. 2018-643) ; ~2/3 des prélèvements TSDAR deviennent « une nouvelle composante de la
  TSU » → la part électricité s'ajoute aux parts Budget et FER, art. 408 non modifié. Étape `petrole-2025`
  réécrite, _gen et golden recapturés, verify-all et acceptance OK. Modèle inchangé (tarif légal art. 408).
- [ ] TSU : texte même de l'ord. 2025-406 et de l'ordonnance d'abrogation de la TSDAR (n° 2025-405 du 18/06/2025,
  effet 01/07/2025 selon CINEWS ; versé au dispositif le 2026-12-22 ; ratification votée par l'AN le 12/05/2026) (JO, hors libre accès ; loi
  de ratification adoptée par le Sénat, RTI 06/11/2026, non lue) ; TSDAR elle-même (2018-2025) absente du guide
  (tarifs, assiette) ; éventuel tarif total de la TSU après juillet 2025 (DGH, structure des prix). Série des arrêtés mensuels de la part Budget (DGH, JO) ; date d'effet de l'ord.
  2014-50 (indécidable en libre accès). Modèle : `tsu_litre`/`tsu_kilogramme` restent « sans chemin » — ne les
  ajouter qu'avec la convention retenue — fait : tarif légal art. 408 (décision du 2026-12-22), modèle 2.1.0.
- [x] (socle) `ppg-assemble` ne rend pas de nouveau un chapitre quand seul un `dispositifs/*.yml` change (texte ancien
  dans `_site` ; il a fallu `quarto render _droits_accises.qmd --cache-refresh`). Signalé au backlog du socle (2026-12-22) ; non reproduit au rendu suivant.

## 2026-12-22 (suite 14) — PR #18 fusionnée ; CMU et TSDAR (branche `benjello/cmu-communique-tsdar`)

- [x] PR #18 fusionnée (pas de CI sur PR ; déploiement Pages sur `main`).
- [x] CMU : cotisation 1 000 F/personne/mois appuyée sur le communiqué du CM du 22/02/2017 (copie Ivoire-Juriste, lu
  sur pièce) → bloc « cotisation » passé à `verifie` ; partage 50/50 employeur-salarié (privé) d'après la fiche
  servicepublic.gouv.ci (antérieure à 2017), laissé « annonce » dans le texte. Chapitre santé ajusté.
- [x] TSU : ordonnance d'abrogation de la TSDAR nommée (2025-405) dans l'étape `petrole-2025` (Le Mandat Express
  26/03/2026, CINEWS). _gen, golden recapturés ; verify-all, acceptance OK.
- [ ] Modèle : le partage 50/50 de la cotisation CMU (`sante_salarie`) et la date des premiers prélèvements (phase
  active 01/10/2024 non vérifiée sur pièce) restent sans texte réglementaire lu.
- [ ] Pistes non suivies : biblio.cndj.ci, assemblee-nationale.ci (rapport de commission sur 2025-406), droit-afrique,
  legal.ci, cnam.ci ; finances.gouv.ci (HTTP 500, article AN du 12/05/2026 sur 2025-406).
- [x] PR #19 fusionnée (CMU communiqué, TSDAR 2025-405). Commit socle f0c7b03 : déjà sur origin/main.
- [x] Modèle : PR openfisca-cote-d-ivoire#108 (2.1.1, `cmu_obligatoire` daté du 22/02/2017 et sourcé, sans effet
  sur les calculs) fusionnée le 2026-12-22 (5608bd2) ; worktree retiré, branches locales fusionnées supprimées.
  Instantané du guide inchangé : aucun `chemin` ne vise `cmu_obligatoire` (arbre : type « valeur », inchangé).
- [x] Guide : dispositif CMU relié au modèle (2026-12-22) : bloc `parametres` (cotisation 1 000 F, sans chemin ;
  part salarié/employeur 500 F → `cmu_obligatoire`), plan `docs/notes/sante-cmu-plan.yml`, page en blocs `_gen`
  (valeurs, chronologie, base législative) ; instantané capturé sur origin/master 2.1.1 ; `ppg-contribute
  --references` : 0 écart. Reste sans chemin : `cotisation_mensuelle` (total 1 000 F absent du modèle).
- [x] (2026-12-22 : poussé, fusionné par openfisca-cote-d-ivoire#109, 125fb76) Modèle (local, non poussé) : commit 0871882 « Ignore pi ghost-autocomplete input history » sur master local
  d'openfisca-cote-d-ivoire (.gitignore seulement) — pousser ou abandonner.
- [ ] Juriste, 2e passe (2026-12-22, ~3 min, tout indécidable) : juriafrica et assemblee-nationale.ci injoignables
  (000), finances.gouv.ci 403/500, catalogue biblio.cndj.ci non interrogeable, openedition rdctss/5484 bloqué (Anubis).
  Presse (AIP, Koaci 21/05/2026) : ratification de 2025-406 ne cite que l'art. 411 → option (a) du modèle confirmée
  faute de mieux. Date des premiers prélèvements CMU : seul indice un blog tiers (FAAPA) « recouvrement démarré le
  1er juillet 2019 » (= date des formules du modèle) ; Wikipédia : 01/10/2024 (phase active) ; Koaci n° 129006
  (« paiement repoussé de quatre mois », corps non lu). Pistes : autre IP pour juriafrica, demande à la CNDJ,
  exposé des motifs de la loi de ratification, communiqué CNAM/CNPS daté.

## 2026-12-22 (suite 16) — paramètres des transferts versés au modèle

- [x] Modèle : PR openfisca-cote-d-ivoire#110 (2.2.0, fusionnée le 2026-12-22, f7ba2be) : `cmu_cotisation_mensuelle` (1 000 F),
  `prestations.filets_sociaux_productifs.{transfert_trimestriel,forfait_sortie}`, `prestations.soutien_covid_19.transfert_menage`,
  `prestations.travaux_himo.remuneration_journaliere` ; sources reprises des dispositifs ; `make test` vert.
- [x] (fait le 2026-12-22, branche `benjello/transferts-chemins` : chemins posés, instantané et arbre recapturés sur
  origin/master 2.2.0, `ppg-contribute --references` : 0 écart ; golden recapturé — l'écart sur `_couverture_maladie`
  préexistait sur main, rendu identique avant/après) Après fusion de #110 : poser les `chemin:` dans `dispositifs/{couverture-maladie-universelle,filets-sociaux-productifs,soutien-covid-19,travaux-himo}.yml`,
  recapturer l'instantané sur origin/master (/tmp/of-pays), `ppg-contribute --references` → 0 sans chemin, _gen et golden.
- [x] (fusionnée le 2026-12-22, 6a9aabd, questions ci-dessous toujours ouvertes) Modèle : PR openfisca-cote-d-ivoire#111 (2.3.0) : variables `pfsp_*`, `soutien_covid_transfert`,
  `thimo_remuneration`, agrégat `transferts_monetaires_publics` sur bénéficiaires en entrée. À trancher avant de la sortir du
  brouillon : THIMO transfert ou revenu d'activité ; borner le FSS à 2020-2021 ; branchement CEQ (imputation EHCVM s15,
  double classement PFSP cohorte 4 / COVID). Base passée à master après fusion de #110.
- [x] Modèle 2.3.0, questions tranchées le 2026-12-22 (accord de l'utilisateur) : THIMO = revenu d'activité (hors
  `transferts_monetaires_publics`) ; FSS COVID-19 borné à 2020-2021 (`end`) → PR openfisca-cote-d-ivoire#112 (2.3.1), CI verte,
  fusionnée le 2026-12-22, 2.3.1 publiée sur PyPI.
- [x] (fait le 2026-12-22) Montée du guide sur 2.3.1 : le guide n'épingle pas le modèle (pas dans `pyproject.toml`/`uv.lock`,
  rendu sur `data/instantanes.yml` seul) ; instantané recapturé sur le paquet PyPI 2.3.1 → **inchangé** (62 entrées ; 2.3.1 ne
  touche que des variables). Pas de rendu ni de golden à refaire.
- [ ] Reporté : branchement CEQ (imputation EHCVM s15, double classement PFSP cohorte 4 / COVID).
- [ ] Reste sans chemin : `bourses-scolaires` (`bourse_entiere`, `demi_bourse`) → reporté (décision du 2026-12-22) : au modèle seulement si l'analyse redistributive en a besoin.

## 2026-12-22 (suite 19) — période coloniale, étape 2 (non commité ; git en écriture bloqué dans la session)

- [x] Coordination SN rétablie (volet `local/wS:pG#790j`). Décision de l'utilisateur : **CI seulement, l'AOF à la session
  Sénégal**. Inventaire AOF commun (`west-africa/docs/notes/aof-sources-federales.md`, registre `commun`, `inventaire.md`)
  commencé puis transmis au Sénégal (messages wt_9erwnbb2dcel, wt_c30nneuokao8).
- [x] `_impot_revenu.qmd` § « Aux origines : la capitation et l'impôt sur le revenu de la colonie » : arrêté du 14/05/1901,
  comptes du budget local 1932, 1933, 1937, 1939, 1940 (lus à l'image), figure AOF par `finances_aof` ; références (4) versées
  par `ppg-bibliography` ; glossaire `impot-capitation`, `budget-local` ; phrase non sourcée sur l'héritage cédulaire
  retirée ; encadré « À reconstituer » mis à jour.
- [x] Correction de l'inventaire CI : l'IR local figure **dès le compte 1933** (pas 1938) ; réaménagement de la capitation de
  1939 mal daté (la date du 1er janvier 1939 porte sur l'émission des rôles) ; IRVM institué en 1940 (OCR « 1910 »).
- [x] (2026-12-22, suite 20) Branche `benjello/antecedents-coloniaux-ir` : eea18c0 (section, références, glossaire, notes),
  7b8ca4d (golden recapturé avec socle-uemoa local par PYTHONPATH ; `ppg-verify-all --no-render` OK). Non poussée.
- [ ] **EN ATTENTE** push de socle-uemoa b2295e8 (`aof.py`, commité par la session Sénégal, push soumis à l'accord de
  l'utilisateur) → `uv lock --upgrade-package socle-uemoa`, commit du lock, push de la branche, PR.
- [ ] **EN ATTENTE relecture** Registre `west-africa`, section `cote_d_ivoire` (depuis le 30/12 : registre du dépôt de
  sources `cote-divoire`, Q360 a ; les deux entrées y sont, commitées) : deux entrées CI (JOCI cb32802066f, budget
  local cb41280719z ; note budget local complétée des montants lus 1933, 1937) + phrase CI dans `docs/inventaire.md`
  (§ sources fédérales) : à commiter après relecture humaine, **commit séparé** (le Sénégal a commité le reste : 828d876).
- [x] (2026-12-22, suite 20) socle-uemoa poussé (843f095..3d82817) ; lock CI sur 3d82817 ; **PR #30** ouverte (pas de CI de
  PR : la fusion publie, décision de l'utilisateur). west-africa : entrées CI commitées à part (ab0807b, au-dessus de 828d876
  du Sénégal), **non poussé**.
- [x] (2026-12-22, suite 20, non commité : git bloqué) **Purge des notes de travail** (G1 du socle, 18 chapitres) : script
  `socle-socio-fiscal/scripts/g1_continuities_to_registry.py` (+ `_impot_revenu` à la main) → « L'état du droit » au
  1er décembre 2026 + registre ancré ; 23 tournures « à reconstituer » réécrites en constat neutre (règle 4) dans 9 YAML de
  dispositifs et 4 qmd ; socle-socio-fiscal → bb7dee3 ; `_gen` régénérés ; rendu : working_notes 0 ; `socle.toml`
  `working_notes_blocking = true` ; golden recapturé ; `ppg-verify-all` OK. À commiter sur `benjello/purge-notes-travail`
  (base : PR #30).
- [x] (2026-12-22, suite 20, non commité) Saisie à l'image des recettes du budget local (`docs/notes/budget-local-ci/`) :
  1913 (55 articles, total 8 947 144,52 F = somme ; sondé à l'image vue 143), 1924 (attention : recouvrements de Bingerville
  seulement, ~20,9 MF réels selon l'exposé), 1937 (récapitulatif + ch. I ; partiel), 1949 et 1954 (récapitulatifs ; unité
  « francs », CFA non imprimé). Sondages restant à faire : 1937, 1949, 1954.
- [ ] Saisies : détail 1937 ch. II-XI **fait (dépenses complètes ch. I-XXI + Tableaux 6-9, 25/12)** ; annexes 1924 (opérations hors Bingerville, vues 36-103) ; détail 1954.
- [ ] Enregistrement colonial (`docs/notes/budget-local-ci/enregistrement-colonial.md`, partiel) : « Droits d'enregistrement et
  de greffe » au budget local dès 1904 (OCR) ; lus : 1909 4 230,05 F, 1910 6 785,32, 1911 2 559,28, 1912 2 664,27, 1913
  2 369,50 F (droits fixes ; passage aux droits proportionnels « à l'étude » en 1912). Texte fondateur (décret AOF ou arrêté
  local) **non trouvé** ; pistes : sommaires JOCI 1913-1920, Bulletin officiel du ministère des Colonies, instrument
  « Comptabilité des colonies ». Texte ivoirien des années 1960 non cherché. Peut alimenter le TODO de
  `_droits_enregistrement.qmd` (§ mise en place).
- [x] Usage des saisies dans le guide : tableau `#tbl-budget-local-ci` (1913-1954) dans `#sec-ir-colonial`, livré par la PR #33 (constaté le 2026-12-23).
- [ ] Texte instituant l'IR local (1932-1933) : **indécidable en ligne** (`docs/notes/budget-local-ci/ir-local-1933.md`). Borne :
  ligne « Impôt sur le revenu » (prévu 500 000 F) au budget primitif 1933, approuvé par l'arrêté général n° 2894 F du
  25 novembre 1932 (cité vue 19 de bpt6k1422109c). Pistes : JOAOF et JORF 1932-1933, ANOM, Archives nationales de CI, Penant.
- [ ] Capitation : arrêtés de taux 1902-1939. Balayage partiel des sommaires JOCI (vue 5 de 244/361 fascicules 1902-1920,
  tous les prioritaires ; OCR seulement) : `docs/notes/budget-local-ci/capitation-arretes-jo.{csv,md}` (17 actes, liste des
  fascicules restants). Taux **fixés chaque année** (arrêté du 12/11/1914 « fixant le taux … pour l'année 1915 ») : lire à
  l'image les fascicules bd6t53607956, bd6t5360796k, bd6t5360797z (nov.-déc. 1914) ; arrêté du GG du 30/12/1908 modifiant
  celui de 1901 (JOAOF, AOF) ; remises aux chefs (9/7/1904, 25/11/1908). Restent la vue 6 des sommaires et 117 fascicules.
  Relèvement de 1937.

## 2026-12-22 (suite 21) — livraison période coloniale

- [x] PR #30 fusionnée (antécédents coloniaux de l'IR) ; déploiement Pages réussi (run 51133140022).
- [x] PR #31 (purge des notes de travail, G1 sur 18 chapitres) et #32 (saisies `docs/notes/budget-local-ci/`) ouvertes, base main.
- [x] PR #33 (contient #31 et #32) : tableau `#tbl-budget-local-ci` (recettes du budget local 1913-1954) dans `#sec-ir-colonial` ;
  borne de l'IR colonial (arrêté général n° 2894 F du 25/11/1932, visé par l'arrêté n° 3763 F. 1 du 4/12/1934, lu à l'image) ;
  références des comptes 1913, 1924, 1949, 1954.
- [x] Sondages à l'image 1937 (vue 81) et 1954 (vue 472) conformes ; CSV 1954 : 8 lignes « néant » réalignées (forme seulement).
- [x] west-africa poussé (ab0807b + 828d876 du Sénégal). Reste dans west-africa une modification non commitée de
  `scripts/gallica_openapi.py` (non faite par la session CI) : à la session qui l'a faite.
- [x] #31, #32, #33 fusionnées le 2026-12-22 (accord de l'utilisateur) ; déploiement réussi (run 51135815744).
- [x] (fait le 2026-12-22) Vue 87 du compte 1937 (détail du chap. Ier) resondée à l'image : conforme (`recettes-1937.md`).
- [x] (fait le 2026-12-22, branche `benjello/modele-2-3-1`, PR #35) Enregistrement colonial : paragraphe en tête de
  `#sec-enr-mise-en-place` (droits d'enregistrement et de greffe au budget local, 1910-1912, droit fixe / droits
  proportionnels, exposé du compte de 1912 p. IX relu à l'image) ; titre de la référence `ci-compte-definitif-1913` corrigé
  (volume 1912-1914). TODO resserré.
- [ ] Enregistrement colonial, suite : texte fondateur (REC-ENR-1), texte des droits proportionnels après 1913 (REC-ENR-2),
  texte post-indépendance de remplacement ; 1914 (vue 250) et 1904 à lire à l'image ; question à signaler à la session Sénégal
  (décret rendant l'enregistrement applicable en AOF). Pistes : `docs/notes/budget-local-ci/enregistrement-colonial.md`.
- [x] PR #35 fusionnée le 2026-12-22 (accord de l'utilisateur), déploiement réussi (run 51139349159).
- [x] (fait le 2026-12-22, branche `benjello/capitation-1915`) Arrêté n° 1222 du 12/11/1914 (taux de capitation 1915, 2 F 50 à
  5 F par cercle/district/tribu, JOCI 15/11/1914 p. 489-490, lu à l'image ; vue 27 resondée) versé à `#sec-ir-colonial` ;
  note `capitation-taux-1915.md` ; réf. `ci-arrete-capitation-1914` (+ `ci-arrete-roles-capitation-1914`, non citée).
- [ ] Capitation, suite (`capitation-taux-1915.md` § Reports) : arrêté GG du 21/11/1912 (taux extrêmes) et GG du 30/09/1908 ;
  discordance de visas 30 sept. / 30 déc. 1908 ; arrêté du 25/06/1913 (taux 1914) ; série annuelle 1909-1920 ; total 8 542,50 F
  de l'arrêté n° 1226 (vue 29, OCR). Mise en garde : `gallica_openapi.py chercher` muet alors que l'OCR contient le mot.
- [x] Détail 1937 ch. II-XI (fait, 25/12 ; voir `depenses-1937.md`).

## 2026-12-22 (suite 26) — capitation 1914

- [x] PR #36 (capitation 1915) déjà fusionnée à la reprise (941db80).
- [x] (branche `benjello/capitation-1914`, non commitée) Arrêté n° 581 du **14 juin 1913** fixant les taux de capitation pour
  1914 (JOCI 15/06/1913, p. 337-338, `bd6t5360883d` vues 21-22, lu à l'image ; erratum JOCI 30/06/1913 p. 355 : Boundiali
  3 F 25) : note `docs/notes/budget-local-ci/capitation-taux-1914.md` ; réf. `ci-arrete-capitation-1913` ; une phrase dans
  `#sec-ir-colonial`. Golden identique ; `ppg-verify-all` OK. Le visa « 25 juin 1913 » de l'arrêté n° 1226 est discordant
  avec la date imprimée (14 juin) : non tranché.
- [ ] Capitation, suite : taux 1913 et 1909-1912, 1916-1920 (même méthode : `texte <ark> 1-N | grep -i capitation` sur les
  JOCI de mai-décembre de l'année précédente) ; arrêtés GG 30/09/1908 et 21/11/1912 (JOAOF) ; rôles supplémentaires
  1912-1913 (JOCI 31/07/1913, p. 396-397, OCR seulement).

- [x] PR #37 fusionnée (7e8495f) et déployée (run 51142711041).

## 2026-12-22 (suite 27) — enregistrement colonial : la taxe fédérale de 1915

- [x] Compte 1914 vue 250 lu à l'image : « Droits d'enregistrement et de greffe » prévu 2 000, recouvré 2 733,50 (chap. II
  « Contributions perçues sur liquidations »).
- [x] (non commité, sur main) **REC-ENR-2 résolu** : arrêté du GG de l'AOF du **8 mai 1915** (taxe sur les actes et conventions,
  proportionnelle ou fixe, payée à l'enregistrement ou par vignettes ; remplace les droits d'enregistrement, de timbre et de
  greffe des arrêtés locaux ; produit aux budgets locaux), approuvé par décret du 7/09/1915, rectifié par décret du 23/12/1915
  (BOMC 1916, p. 181-186 et 219-220, `bpt6k6471699m`, lu à l'image p. 181-182 et 184). En CI : timbre-taxe en vigueur le
  1/10/1916 ; tarifs doublés en 1917 ; enregistrement 5 806 F (1917) → 52 558 F (1918) ; timbre 52 021 F (1918) (compte
  1917-1921 `bpt6k14221049`, vues 28, 153-154, image). Versé : paragraphe dans `#sec-enr-mise-en-place`, réf.
  `aof-arrete-taxe-actes-1915` et `ci-compte-definitif-1917-1921`, note `enregistrement-colonial.md` § Passe 2. Golden identique,
  verify-all OK. **À livrer en PR (accord requis).**
- [ ] Enregistrement colonial, reste : « textes récents » locaux d'avant 1915 (REC-ENR-1 réduit) ; texte du doublement des tarifs
  en 1917 ; arrêté local de mise en vigueur au 1/10/1916 ; texte post-indépendance. À signaler à la session Sénégal : arrêté GG
  8/05/1915, décrets 7/09/1915, 23/12/1915, 14/09/1913 (Sénégal), 4/08/1860 (inventaire AOF commun, non modifié ici).
- [x] PR #38 fusionnée (f3f2bee, accord de l'utilisateur ; dépôt sans CI de PR, vérification locale) ; déploiement réussi
  (run 51148290645).

## 2026-12-22 (suite 28) — capitation : le tarif de 1913 et la réforme des taux extrêmes de 1912

- [x] (sur main, non commité) Taux 1913 lus à l'image : arrêté n° 322 du 23/04/1912 (JOCI 30/04/1912, p. 226-227,
  `bd6t53608719` vues 14-15 ; 2 F 50-4 F 50), arrêté GG n° 1711² du 21/11/1912 (JOCI 15/02/1913, p. 35, `bd6t53616866`
  vue 3 ; rapporte l'arrêté n° 1311 du 30/12/1908 ; taux 1 F 50-5 F fixé chaque année par le LG en Conseil
  d'administration), arrêté n° 1009 bis du 26/11/1912 (JOCI 28/02/1913, p. 107, `bd6t5361721j` vue 35 ; refait le tarif
  1913, cinq lignes à 5 F). Note `capitation-taux-1913.md` ; réf. `ci-arrete-capitation-1912-avril`,
  `aof-arrete-capitation-1912`, `ci-arrete-capitation-1912-novembre` ; paragraphe de `#sec-ir-colonial` réécrit. Golden
  identique, verify-all OK. **À livrer en PR (accord requis)**, avec la ligne #38 de la suite 27.
- [x] Discordance 30 sept. / 30 déc. 1908 : trois textes lus à l'image donnent **30 décembre 1908** (n° 1311, approuvé
  par dépêche ministérielle du 24/02/1909) ; le « 30 septembre » des arrêtés n° 581 et 1222 est vraisemblablement une
  coquille de visa. Texte de 1908 non vu.
- [x] Balayage des sommaires JOCI 1908-1911 et 1916-1919 ; lus à l'image et versés : n° 598 du 18/09/1909 (taux 1910,
  1 F 50-4 F 50), n° 518 du 14/09/1910 (taux 1911), n° 911 A du 30/11/1917 (**impôt personnel indigène** 1918, 2 F-10 F),
  n° 910 A du 30/11/1917 (**impôt personnel des Européens**, 10 F/an dès le 1/01/1918), n° 698 A du 31/10/1918 (tarif
  1918 maintenu pour 1919). Cinq réf. de plus (`ci-arrete-capitation-1909`, `-1910`, `ci-arrete-impot-personnel-1917`,
  `-1918`, `ci-arrete-impot-personnel-europeens-1917`) ; nouveau paragraphe dans `#sec-ir-colonial` ; note
  `capitation-taux-1913.md` (§ Autres années). Golden identique, verify-all OK. Même PR.
- [ ] Taux 1916 : **indécidable par le JOCI numérisé**. Piste nouvelle : l'arrêté du **14 août 1915** « portant
  modification du taux de l'impôt de capitation à la Côte d'Ivoire » (abrogé par le n° 911 A), absent des JOCI
  d'août-sept. 1915 : sans doute un arrêté GG (JOAOF 1915). Taux 1909, 1912, 1917, 1920 non trouvés (séries lacunaires).
- [ ] Capitation, détails : arrêté GG n° 1311 du 30/12/1908 (texte, plafond) ; arrêtés 1908 « … dans le cercle de »
  (régime par cercle avant 1909 ?) ; « produit de l'impôt de capitation dans le cercle » (sommaires 1911) ; taux du
  district de Tombougou (JOCI 30/06/1912, p. 347) ; arrêté du 22/10/1915 sur les exemptions (mod. 24/02/1917) et
  n° 506 I A du 31/07/1918 ; visas « 14 mai » / « 14 mars 1901 » discordants.
- [x] PR #39 (lot capitation 1910-1919 + ligne #38) fusionnée (9d48ec2, accord de l'utilisateur ; dépôt sans CI de PR,
  vérification locale) ; déploiement lancé (run 51161977696).
- [x] Taux 1916 : l'arrêté du 14/08/1915 est **local** (n° 624 G.P.), non GG ; le taux 1916 est fixé par l'arrêté local
  n° 802 G.P. du 22/10/1915 (maintenu pour 1917). Titres lus à l'image dans la table annuelle du JOCI 1915
  (`bd6t53589452`, vue 19, p. XV) ; textes p. 453-454 du JOCI du 31/12/1915, **non numérisé** (Gallica). Note
  `capitation-taux-1913.md` corrigée. Guide inchangé (pas de taux lu).
- [ ] Capitation, sources hors ligne : JOCI du 31/12/1915 p. 453-454 (tarifs 1916-1917) et JOAOF fin 1908 (arrêté GG
  n° 1311 du 30/12/1908 ; JOAOF non numérisé sur Gallica, JOCI janv.-mars 1909 absents) → ANOM (BIB AOM 50108) ou BnF
  (FOL-LC12-341, microfilm M-5696). Pistes en ligne non suivies : tables annuelles du JOCI 1908 et 1909 ; BOMC 1909.

## 2026-12-22 (suite 30) — enregistrement colonial : mise en vigueur 1916, tarif de 1917, permis miniers

- [x] (non commité, sur main) Mise en vigueur au 1/10/1916 : **fédérale** (sauf Niger, 1/06/1917), rapport du 4/09/1917,
  BOMC 1917 n° 304 p. 919-920 (`bpt6k62043281`, image). Doublement des tarifs 1917 : **arrêté GG du 14/05/1917**, approuvé
  par décret du 4/09/1917 (p. 920-934) : immeubles 1 → 2 %, meubles 0,50 → 1 % (image p. 198-199 de 1915 et 926-927 de
  1917). Permis miniers 1910 : décret du 6/07/1899, art. 25 et 33 (≤ 5 % du prix de cession), JOCI 15/01/1900 p. 4-5.
  Versé : deux phrases dans `#sec-enr-mise-en-place`, réf. `aof-arrete-taxe-actes-1917`, `aof-decret-mines-1899`, pages
  de `aof-arrete-taxe-actes-1915` portées à 181-206. Note `enregistrement-colonial.md` § Passe 3. Golden identique,
  verify-all OK. Livré : PR #40 fusionnée (4815d70), déploiement run 51272147097.
- [ ] Enregistrement colonial, reste : arrêtés locaux des droits fixes avant 1915 ; arrêté de 1904 « chargeant le Receveur
  de l'Enregistrement du recouvrement des … » (table JOCI 1904, `bd6t53615577`, à lire) ; arrêté local de promulgation
  1916 (non numérisé) ; textes JOCI 1917 p. 271 et 542 (non numérisés) ; texte post-indépendance. À signaler à la session
  Sénégal : arrêté GG 14/05/1917 + décret 4/09/1917, arrêté GG 16/03/1917, décret 6/07/1899 (mines).

## 2026-12-22 (suite 31) — enregistrement colonial : arrêtés de 1891, 1902 et 1906

- [x] Arrêté du 11/01/1904 lu (OCR) : produits domaniaux confiés au Receveur de l'Enregistrement ; hors tarif, non versé.
- [x] (non commité, sur main) Droits fixes avant 1915 : service créé par l'arrêté du gouverneur de la Guinée du 3/04/1891
  (Rivières du Sud et Dépendances ; visa « 1894 » de 1904 = coquille) ; arrêté local du 1/07/1902 (cessions de permis :
  5 % du prix) ; arrêté local du 28/02/1906 (droit fixe 1 F 50 par acte ; permis : 0 F 10 / 0 F 50 par ha). Lus à
  l'image. Versé dans `#sec-enr-mise-en-place`, deux réf. ; note `enregistrement-colonial.md` § Passe 4. Golden
  identique, verify-all OK. Livré : PR #41 fusionnée (a946f14 ; dépôt sans CI de PR, vérification locale),
  déploiement run 51291670760.
- [ ] Enregistrement colonial, reste : texte de l'arrêté du 3/04/1891 (tarif d'origine ; JO des Rivières du Sud, hors
  JOCI) ; arrêté local
  de promulgation 1916 et JOCI 1917 p. 271 et 542 (non numérisés) ; texte post-indépendance. À signaler à la session
  Sénégal / Guinée : arrêté du gouverneur de la Guinée du 3/04/1891 (création de l'enregistrement aux Rivières du Sud).

## 2026-12-23 (suite 33) — enregistrement colonial : arrêtés de 1905

- [x] Arrêté du 3/06/1905 (Clozel ; JOCI 15/07/1905 p. 200-201, lu à l'image) : règles de forme (registre spécial par
  analyse pour actes notariés, jugements, greffe, huissiers ; transcription in extenso des autres ; récépissé) ; aucun
  tarif. Versé (incise dans `#sec-enr-mise-en-place`, réf. `ci-arrete-enregistrement-1905`).
- [x] Arrêté du 9/02/1905 (remises du Receveur) : non trouvé aux JOCI 15/02-15/05 et 15/07/1905 ; sans effet sur le
  tarif, recherche close (note `enregistrement-colonial.md`).
- [x] Texte post-indépendance (REC-ENR-2) : piste secondaire seule — loi n° 63-524 du 26/12/1963 dont « est issu »
  le CGI (présentation Droit-Afrique / Eyrolles, vérifiée) ; le livre III du CGI 2026 ne cite pas son origine (plus
  ancien modificatif : annexe fiscale, loi 67-588). Non versé. Note `enregistrement-colonial.md`.
- [ ] Enregistrement : lire la loi n° 63-524 au JORCI (fin 1963 / début 1964) — accès manuel (abonnement SGG, Juriscope
  derrière Cloudflare, British Library, ANOM, revue Penant 1964). Hors ligne.

## 2026-12-23 (suite 34) — tarif des contributions et taxes locales de 1908

- [x] Supplément « Tarif des contributions et taxes locales » relié au JOCI du 31/12/1908 (`bd6t5361731w`, vues 29-35, lu à
  l'image vues 29 et 33) : capitation 2 F 50 par an (arrêté du 14 mai 1901) ; enregistrement 1 F 50 par acte (arrêtés
  du 3/04/1891 et 28/02/1906) ; droits de greffe (arrêté du 27/08/1894), droits fixes de 0 F 75 à 12 F. Versé : une phrase
  dans `#sec-ir-colonial`, une dans `#sec-enr-mise-en-place`, réf. `ci-tarif-contributions-1908` ; notes
  `capitation-taux-1913.md` et `enregistrement-colonial.md` § Passe 5. verify-all OK.
- [x] Aucun autre supplément de tarif dans les derniers fascicules de 1902-1920 (aucune pagination romaine) ; le compte
  du JOCI 31/12/1913 (237 vues) contient un « Rapport en Conseil de gouvernement » (non dépouillé).
- [ ] Arrêté du 27/08/1894 (droits de greffe) : JOCI 1894 non numérisé (série Gallica à partir de 1899). Hors ligne.
- [x] Arrêté GG n° 1311 du 30/12/1908 : BOMC 1909 (`cb344836924`, 22 fascicules) balayé par ContentSearch (« capitation »,
  « 30 décembre 1908 ») : absent (le BOMC publie les décrets, non les arrêtés GG approuvés par dépêche). **Indécidable en
  ligne** ; reste JOAOF fin 1908 / début 1909 (ANOM, BnF). Recherche close.

## 2026-12-23 (suite 35) — budget local 1937, recettes : détail des chapitres II à XI

- [x] Compte définitif 1937, recettes, `bpt6k1189428v` (vues 88-93, p. 84-94, Tableau n° 4 « Développement des
  recettes ») : détail complet des chapitres II à XI saisi dans `docs/notes/budget-local-ci/recettes-1937.csv`
  (113 lignes ajoutées) ; `.md` homonyme mis à jour (structure, contrôles somme = total, doutes). Enregistrement
  (chap. II art.1er) : recouvrement 1 527 003,73 F (prévu 1 306 000) ; Timbre (art. 2) : 1 253 872,12 F (prévu
  1 050 000). Tous les totaux de chapitre recoupent le récapitulatif p. 74, sauf deux écarts internes signalés non
  résolus.
- [x] **Résolu le 2026-12-23** : écart de 300 000,00 F sur le total de l'art. 4 « Forêts » (chap. II) et écart de
  10 000,00 F sur les droits de l'art. 3 « Revenus de la colonie » (chap. IV) — lecture des pages de droite (p. 85,
  89, restes à recouvrer/observations) et du renvoi « (1) » (vue 93, p. 95) : les deux totaux d'article imprimés
  (2 164 822,63 et 1 474 109,12) sont des **coquilles du document**, contredites chacune par une seconde occurrence
  imprimée ailleurs (récapitulation de chapitre, vues 89 et 91, qui donnent les valeurs correctes 2 464 822,63 et
  1 464 109,12, cohérentes avec la somme des lignes). Les totaux de chapitre (II et IV) étaient déjà justes. Renvoi
  « (1) » lu : « dont 1.159.020 fr. 40 d'excédents de recouvrement au chapitre Ier », n'explique aucun des écarts.
  Détail dans `docs/notes/budget-local-ci/recettes-1937.md` (sondage du 2026-12-23, « pages de droite et renvoi
  (1) »). CSV non modifié (valeurs lignées restées justes, seuls les totaux d'article en cause).
- [x] **Résolu le 2026-12-23** : coquille confirmée à la récapitulation finale des recettes (vue 93/p. 94) :
  recouvrement du chapitre IV imprimé 7 120 743,48 contre 7 120 638,53 partout ailleurs ; confirmé par la colonne
  plus-values de la même ligne (p. 95), cohérente seulement avec 7 120 638,53.
- [x] Observation p. 83 lue (25/12) : elle traite des écarts avec le Trésor et des excédents de recouvrements
  (1.159.020,40 F, arrêté local 177 F. 1), **pas des dégrèvements** ; sens des lignes « Dégrèvements » non établi par le
  document (détail : `recettes-1937.md`).
- [x] Vues 94-95 (p. 96-97) : **pas le début du tableau des dépenses** — vue 94/p. 96 est une page blanche (verso) ;
  le Tableau n° 5 « Développement des dépenses » commence vue 95/p. 97. Voir entrée ci-dessous.

## 2026-12-23 (suite 36) — budget local 1937, dépenses : amorce du Tableau n° 5

- [x] Localisé et début de saisie : Tableau n° 5 « Développement des dépenses », `bpt6k1189428v`, vues 95 à 127
  (p. 97 à ≈ 160 ; Tableau n° 6 à partir de la vue 128/p. 161). Chapitre Ier « Dettes exigibles » saisi intégralement
  dans `docs/notes/budget-local-ci/depenses-1937.csv` (10 lignes) et `.md` homonyme (structure des colonnes : crédits,
  mandats émis, paiements rubrique, effectués par article/chapitre, différences en plus/en moins ; chaque vue = page
  de gauche + page de droite). Contrôles somme = total : crédits et mandats du chapitre Ier ✓, sauf un écart de
  500 F signé non résolu (colonne « effectués par chapitre » imprime 316 691,69 contre 316 191,69 = somme des
  articles et colonne mandats).
- [x] *(périmé : saisie complète le 2026-12-25, Tableaux 6-9 compris)* Reste à saisir : chapitres II à XX (vues 96-127, ~19 chapitres repérés par leurs titres OCR
  seulement — Gouvernement, Services d'administration générale, Travaux publics, Services d'intérêt social, Dépenses
  diverses…, non confirmés à l'image), puis les totaux par section et la récapitulation (vue ≈ 126-127), puis le
  rapprochement avec la colonne dépenses du récapitulatif général (Tableau n° 2, vue 81/p. 74, non saisie côté
  dépenses). Chantier de même ampleur que celui des recettes (voire plus grand : 19 chapitres contre 11). À reprendre
  en lots comme les recettes, en suivant le format posé dans `depenses-1937.md`.
- [x] **Résolu le 2026-12-25** : écart de 500 F au total du chapitre Ier des dépenses — confirmé coquille/mauvaise
  lecture par DEUX recoupements indépendants (récapitulation générale du Tableau n° 5, vue 126, et colonne dépenses
  du Tableau n° 2, vue 81/p. 75) qui impriment toutes deux 316 191,69 pour ce chapitre, contre 316 691,69 à la p. 99.
  Ligne du CSV conservée telle que lue (consigne : valeur lue, pas corrigée).

## 2026-12-25 (suite 37) — budget local 1937, dépenses : Tableau n° 5 complet (21 chapitres) + rapprochement

- [x] Saisie complète du Tableau n° 5 « Développement des dépenses » (`bpt6k1189428v`, vues 96-126, p. 98-159) en
  4 lots délégués bornés (I-IV, V-VIII, IX-XIII, XIV-XXI + récapitulation générale) : `depenses-1937.csv`
  (720 lignes, 18 champs vérifiés par script à chaque lot) et `depenses-1937.md` (localisation, structure des
  colonnes, contrôles somme = total par chapitre et par section, doutes). Totaux généraux imprimés : crédits
  primitifs 97 357 000 F ; crédits définitifs 144 036 953,51 F ; mandats = paiements effectués 106 843 457,28 F ;
  différence en moins 37 193 496,23 F. Tous les contrôles somme = total concordent (21 chapitres, 3 sections, total
  général), sauf quelques coquilles mineures signées non corrigées (chap. XV art. 10, 10 000 F ; deux lectures
  `incertain` chap. XX).
- [x] Rapprochement avec le récapitulatif général (Tableau n° 2, vue 81, p. 74-75) : la colonne dépenses de ce
  tableau (jamais lue avant) recoupe exactement les totaux de chapitre et de section du Tableau n° 5 (prévisions =
  crédits primitifs, paiements = mandats), y compris une **troisième confirmation** que le chapitre Ier est à
  316 191,69 F (coquille p. 99 définitivement close). Excédent définitif de l'exercice imprimé à la vue 81
  (recouvrements 123 607 816,39 − paiements 106 843 457,28) : **16 764 369,11 F imprimé contre 16 764 359,11 F
  calculé, écart de 10 F non tranché** (chiffre des dizaines, cache local à 1500 px de large insuffisant).
- [x] Écart de 10 F sur l'excédent définitif de l'exercice 1937 (vue 81) : à confirmer sur un scan haute résolution. (vérifié 2026-12-25 : tranché en suite 38 : coquille de l'original, 16.764.359,11 au Tableau n° 7)
- [ ] Lectures `incertain` à revoir sur un second scan (tous lots) : chap. III art. 1er § 5 (crédit 4.100/1.100,
  glyphe ambigu) ; chap. IV art. 4 (4 F) ; chap. XIII (en moins 653 940,27 F, report de l'art. 9) ; chap. XV
  art. 10 (10 000 F) ; chap. XX art. 5 § 9 et art. 6 § 1 (glyphes 4/1).
- [x] Tableau n° 6 (« État détaillé des mandats impayés : Néant », vue 128/p. 161) et suivants (Tableau n° 7 vue 130,
  Tableau n° 8 vue 132) non dépouillés, hors périmètre de cette saisie. (vérifié 2026-12-25 : Tableaux 6-9 saisis, `docs/notes/budget-local-ci/tableaux-6-8-1937.csv`, l. 1235)
- [x] Normaliser si besoin les guillemets des notes CSV contenant des « ; » (la lecture par `csv` standard passe
  déjà, testé). (vérifié 2026-12-25 : fichiers réécrits en quoting `csv` standard, l. 1241)
- ~~[ ] Textes des arrêtés locaux cités en observations (n° 177 F.1 du 14/06/1937, n° 204 F.1 du 27/05/1938, n° 467~~
  ~~F.1 du 19/11/1937, n° 3961 F.3 du 28/12/1936, n° 62 F.3 du 03/02/1937) : absents du corpus examiné, non cherchés.~~ *(doublon périmé, vérifié 2026-12-25 : repris et à jour)*
- Branche `benjello/depenses-1937`, 5 commits (recettes résolus + 4 lots dépenses + rapprochement), PR à ouvrir.
- [x] Versé dans `#sec-enr-mise-en-place` : recettes 1937 de l'enregistrement (art. 1er, 1 527 003,73 F, dont actes
  1 520 739,93) et du timbre (art. 2, 1 253 872,12 F, dont timbre-taxe 1 192 182,90), prévisions 1 306 000 et 1 050 000
  (vue 88, p. 84, relu à l'image par la session principale) ; réf. `ci-compte-definitif-1937-1940`. verify-all OK.

## 2026-12-25 (suite 38) — budget local 1937 : Tableaux 6-8, écart de 10 F, relecture des `incertain`

- [x] Écart de 10 F sur l'excédent 1937 : tranché. Tableau n° 7 (vue 130, p. 163) imprime 16.764.359,11 en chiffres et en lettres ; le …369,11 de la vue 81 est une coquille.
- [x] Tableaux n° 6 (mandats impayés « Néant »), n° 7 (comparaison générale) et n° 8 (caisse de réserve, vues 132-134, p. 165-167) saisis : `docs/notes/budget-local-ci/tableaux-6-8-1937.csv` (40 lignes). Caisse de réserve : 29.239.034,24 F au 1er juin 1937, 34.668.798,71 F au 30 juin 1938.
- [x] Règle de saisie (décision 2026-12-25, confirmée par l'utilisateur) : une colonne porte la valeur imprimée ; une coquille de l'original est signalée en note, jamais corrigée dans la colonne `montant_F`.
- [x] Relecture des 27 lignes `incertain` du Tableau n° 5 : 9 corrigées (coquilles de l'original, valeur imprimée conservée), 18 confirmées (`relecture-incertain-1937.csv`).
- [ ] Prélèvement sur la caisse de réserve : 13.713.797,10 F au chapitre 10 des recettes contre 7.713.797,10 F au relevé de la caisse (20 mai 1938) : 6.000.000 F non expliqués (prélèvement antérieur au 1er juin 1937 possible, non établi).
- [x] Tableau n° 9 « Procès-verbal de concordance » (vue 136) saisi (3 lignes) : recettes, dépenses et excédent identiques au Tableau n° 7 ; confirme 16.764.359,11.
- [x] Enregistrements 221 et 557 de `depenses-1937.csv` : valeur imprimée conservée (378,61 ; 14.052,50), statut `lu`, coquille probable en note (2026-12-25).
- [x] Quatre contrôles refaits (2026-12-25) : art. 10 chap. XIII, art. 5 chap. X, chap. VIII, art. 4 chap. VII ; résultats dans `depenses-1937.md` (fin) et notes du CSV (lignes 221, 227, 557).
- [x] Guillemets des notes à « ; » : fichiers réécrits en quoting `csv` standard, colonnes constantes (18, 10, 9) vérifiées (2026-12-25).
- [ ] Textes des arrêtés locaux cités en observations (n° 177 F. 1 du 14 juin 1937 ; 204 F. 1 du 27 mai 1938 ; 467 F. 1 du 19 nov. 1937 ; 3961 F. 3 du 28 déc. 1936 ; 62 F. 3 du 3 févr. 1937 ; décret du 16 juil. 1935, non cherché) : recherche du 2026-12-25 (juriste, 1 min) = aucun texte libre. Gallica ne couvre le JO de la Côte d'Ivoire que 1899-1920 ; Google Books `dMGrQcddhpUC` (JO CI 1938) et `Uq8IUh1AwfoC` (v. 43, 1937) en extraits seulement ; HathiTrust 101730208 (v. 43) en recherche seule ; papier : BnF FOL-LC12-347, ANOM BIB AOM 50111. Les extraits donnent les arrêtés généraux d'approbation : 1610 F. 1 (pour le 177 ; confirmé par le compte lui-même, p. 83 : « approuvé par arrêté général 1610 F. 1 du 26 juin 1937 », lu le 25/12), 3553 F. 1 D. du 3 déc. 1937 (pour le 467), 692 F. 5 du 13 mars 1937 (pour le 3961), 693 F. 5 du 15 mars 1937 (pour le 62) ; non vérifiés au-delà de l'extrait. Pistes non suivies : recherche plein texte HathiTrust, JO de l'AOF sur Gallica, ANOM en ligne.
- [x] Écart 467/469 (2026-12-25, relu à l'image, zoom) : le chap. VII (vue 105, p. 116-117) imprime bien « n° 469 F. 1 du 19 novembre 1937 », le chap. IX (vue 109, p. 124-125) bien « n° 467 ». Deux arrêtés distincts de même date ou coquille de l'original : indécidable sans le texte ; les deux sont conservés tels qu'imprimés.
- Piège d'outil : lancer `Read` dans le même bloc que la commande qui crée l'image échoue ; nommer les fichiers de façon unique.

## Relais core-uemoa (roadmap, 25/12 ; détail : core-uemoa docs/notes/backlog.md, tec-uemoa-cedeao.md)
- ~~Sourcer le taux réduit de TVA de 9 %~~ fait (25/12) : annexe fiscale 2009 (ord. n° 2008-381, art. 2, p. 5, copie Droit-Afrique du JO), 9 % au 2009-01-01 (date déduite) ; étape ajoutée à `tva.yml`, modèle 2.3.8 (PR #119). Restent : ordonnances 2008-219 et 2008-283 (9 % temporaire 2008, non lues) ; annexe 2011 art. 4 (extension à tous les laits, non lue) ; origine du 9 % pour produits pétroliers, viande et riz de luxe ; lien avec la directive 02/2009 : l'annexe 2011 (art. 4) étend le 9 % « conformément à la directive 02/98 modifiée par la directive 02/2009 » (DGI citée par le Trésor), l'annexe 2009 ne la cite pas ; annexe 2010 non lue. CI main en échec depuis #67 (jargon « n'a pas été retrouvée » dans droits-douane.yml) : corrigé ici.
- ~~Citer l'acte national si TAI/TCP appliqués~~ sans objet (25/12) : `droits-douane.yml` ne mentionne ni TCI, ni TAI, ni mesure de sauvegarde ; à reprendre seulement si le guide les documente.
- ~~Tabacs~~ vérifié (25/12) : aucun dispositif ni page ne cite la directive 03/98 ni 01/2017. Énoncé : ne plus citer la directive 03/98 après 2019 (directive 01/2017, 50-150 %, depuis le 31/12/2019) — vérifier les dispositifs.
- ~~Pression fiscale~~ fait (25/12, annexe comptes nationaux : Pacte 2015 art. 8, suspension du 27/04/2020, décision 01/2022 ; série BCEAO de définition inconnue, dit) — reste : ratio masse salariale non publié dans le guide (sans objet). Énoncé initial : dire si le taux suit la définition de 2022 (décision 01/2022) ; dater tout critère de convergence (pacte suspendu en 2020 : pas de « non-respect ») ; ratio masse salariale/recettes fiscales après 2022 non comparable sans le dire.
- ~~Retirer les entrées `socle-socio-fiscal` de `.claude/settings.local.json`~~ fait (25/12, local).
- ~~Accord guide ↔ modèle : attend le correctif ppg-agreement (attestee_le)~~ fait (25/12, PR #70) : ppg-core 2a9a6f2, valeur 105/105 (15 valeurs conventionnelles attestées non comptées), texte 63/63 (taux réduit 2009 rattaché à l'annexe fiscale 2009 : `etapes: tva-2009#1`), seuils réécrits ; tâche programmée arrêtée.

## 2026-12-25 (soir) — budget local 1937 clos, 1924 : droits constatés

- Budget 1937 : dépenses (ch. I-XXI), Tableaux 6-9 saisis/lus ; il ne reste que deux points sans source (6.000.000 F de la caisse de réserve ; textes des arrêtés locaux, payants/papier). Poussé sur main.
- **Découverte** : le « Tableau n° 3 » de 1924 (vues 38-41, `bpt6k14221064`) porte une colonne « droits constatés » (et restes à recouvrer, comparaisons) absente de `recettes-1924.csv` (impôt personnel : droits constatés 11.723.887,50 contre 763.472 recouvrés à Bingerville). **Fait** : `recettes-1924-droits-constates.csv` (118 lignes ; droits constatés 19.191.299,41 F, recouvré 6.083.209,18 = CSV existant, sommes vérifiées). Reports : écart non élucidé de 62.909,07 F entre droits constatés ch. I (13.204.090,93) et recouvrement de l'exposé (13.267.000, tableau n° 1) ; en moins de 259.000 imprimé pour 250.000 (ch. II art. 4 §1, incertain) ; ch. VII art. 1 §3 « Agences spéciales » 27.081,19 F de droits sans sens précisé ; tableaux « restes à recouvrer par exercice » (1915-1922) seulement en notes ; ~~intégrer les droits constatés au guide~~ fait (25/12, décision de l'utilisateur) : réserves de #tbl-budget-local-ci (`_impot_revenu.qmd`), glossaire `droits-constates`. Les vues 42-103 (relevés annexes) restent non dépouillées (utilité faible).
- ~~Correctif `attestee_le` de `ppg-agreement`~~ monté le 25/12 (PR #70).

## 2026-12-25 (nuit) — « compensation » remontée de 1954 à 1913 (dans les CSV saisis, sans nouvelle lecture d'image)
- 1954, 1949 : aucune ligne « compensation » ni « dégrèvement » ; seules des contributions/subventions du budget général (1954 : 1.036.514.008 F ch. 26 ; 1949 : ch. 6, 736.856.000 F) — nature différente, non assimilable.
- 1937 : pas de subvention de compensation ; « Taxe compensatrice » (taxes additionnelles, §1) 272.125,96 F recouvrés / droits acquis 304.004,96 / prévu 200.000 : c'est une taxe, pas une subvention. Lignes « Dégrèvements » (§ bis des impôts sur rôles) saisies en recouvrements.
- 1924 : « Subvention de l'État en compensation des dégrèvements (décret du 14 janv. 1918, tirailleurs) » : ligne présente, **vide aux deux colonnes** (prévu et recouvré), aussi dans les droits constatés.
- 1913 : seule la subvention du Gouvernement général (1.900.000 F), sans compensation.
- Conclusion : pas de série de compensation ; la ligne 1924 est vide. Absence d'une ligne dans un CSV ≠ absence au compte (détail article par article de 1954, vues 458-468, non saisi). Report : si besoin, lire ces vues pour 1954/1949.
- 2026-12-25 : comparaison Cogneau faite à l'échelle de l'AOF (aucune série CI) : `budget-local-ci/comparaison-cogneau.md` (part CI 13,5 % en 1913, 19,6 % en 1937 ; 1949/1954 : unité lue : F CFA après 1945 (part 9,6 % en 1949, 11,1 % en 1954/55), à confirmer sur le classeur). Report : lire l'unité dans l'annexe HAL hal-03105552 ; PSE 2021-62 si accord de diffusion.

## 2026-12-25 — accord guide ↔ modèle rétabli
- ppg-core monté à 2a9a6f2 : accord valeur 105/105, date 85/100, texte 63/63 ; `agreement.lock.yml` réécrit (PR #70).
- 25/12 : golden recapturé (cellule TVA 2009), gel rafraîchi ; pression fiscale UEMOA (PR #71).
- 25/12 : CI des PR activée (workflow régénéré par `ppg-deploy install`, PR #72) ; droits constatés 1924 au guide (PR #73).
- [ ] Modèle : doublon `prelevement_communautaire_de_solidarite` : décision du 25/12 = attendre une autre rupture majeure pour grouper.
- [x] (25/12 : passent, 6/6, avec les extras ; rien à corriger) `tests/` échouent à la collecte sans `uv sync --extra site --extra dev` (module `reperes_cote_ivoire` non installé) ; la CI ne tourne que sur main (pas de contrôle des PR) : ajouter `pull_request` au workflow ? (petit gain, coût CI).

## 2026-12-25 — relais core (via roadmap)
- ppg-core b0c3045 (PR #74) ; formes courtes `title-short` (PR #75 ; 2 à la main : ci-tarif-contributions-1908, uemoa2020declpacte).
- [x] `serie_pib` sur les rattachements 1990-1991 de la vue `rendement` (fait 25/12 : relevé `ci-pib-fmi-1987-1991`, ligne « GDP » du mémorandum de SM/92/224 tabl. 20 p. 77, lu sur l'image ; ratios 1987-1991 : 1,9 / 1,9 / 1,8 / 2,4 / 2,2 %). 1981-1985 fait aussi (25/12, PR #77) : PIB de SM/86/128 tabl. II « Supply and Use of Resources » p. 93, relevé renommé `ci-pib-fmi-1981-1991` ; ratios 1,7 / 1,9 / 2,1 / 1,9 / 1,7 %. Anomalie du document notée : total des ressources 1983 = composantes + 18,0. Piste socle (non faite, chantier core) : `serie_pib` en segments sur un rattachement, comme `serie_rendement`, pour éviter de fusionner deux documents dans un relevé.
- [x] Adoption SOC-11 (fait 25/12 : `verification.yml` vide, `site.verification: true`, page « Comment ce guide est vérifié » au menu ; 21 chapitres en premier jet ; golden recapturé). Reste à l'auteur : déclarer les chapitres contrôlés contre les textes (`checked_against_texts`) quand il le jugera.

## 2026-12-25 (fin) — dates corrigées, chemins du socle
- Les sessions du 25/12 avaient daté par erreur au 26/12 et au 27/12 (horloge système : 25/12, signalé par `ppg-session start`) : dates ramenées au 2026-12-25 dans ce backlog (sections récentes), `catalog.yml` (`consulte_le`), le relevé `ci-pib-fmi-1981-1991` (`releve_le`), `plan-macro.yml` et `recettes-1937.md` ; gel des pages concernées purgé et rendu de nouveau, golden inchangé.
- Chemins `../../socle-socio-fiscal` (dépôt disparu) remplacés par `../core` (AGENTS.md, socle.toml, README, pyproject) ; `ppg-agents --configure .` relancé (agent `depouilleur-tiers` ajouté à opencode.json).

## Contrôles de cohérence du 26/12

Passe de contrôles systématiques (rien d'autre n'étant actionnable) :
- `ppg-verify-all --no-render` : OK. Catalogue, caches et plan : cohérents (0 série orpheline) ; 8 caches non tracés, tous
  des contrôles ou des séries longues documentées (`ci-tva-dgi-2015-2019`, `ci-airsi-dgi`,
  `ci-recettes-dgi`, `ci-bdsm-ere-agregats`, `ci-fmi-gfs-s13`, PIB EDEN long, WDI, WEO).
- Recoupements chiffrés : TVA OCDE SDMX = PDF 2022 (9 ans, 0 écart) ; ITS OCDE contre DGI 2015-2019 < 3 % ; PIB base 2015
  contre WEO < 2 % sauf 1990, 1993, 1994 (−8 %) ; contre **WDI : rupture de base en 1996** (1990-1995 = ancienne base du FMI,
  identique à SM/96/276) — consigné au catalogue.
- Intégrité de `~/data/cote_d_ivoire/env/2015` (SHA256SUMS) : OK ; `ppg-doctor --data` : rien sur la Côte d'Ivoire.
- Liens du catalogue (21) : 403 sur imf.org (filtrage des robots, PDF déjà relus) ; **404 sur
  `api.imf.org/external/sdmx/3.0/data/dataflow/IMF.RES/WEO_2026_APR_VINTAGE/`** (point d'accès WEO à corriger quand la série
  WEO sera rafraîchie).
- [x] **Fait (26/12)** : 41 entrées (éducation 13, protection sociale 11, santé 17), 43 citations posées. Reste : décret
  n° 2017-123 et arrêté n° 003/MSHP/MEPS du 4/01/2019 sans texte trouvé ; dates de publication GCNF, PAM, PEJEDEC inconnues ;
  titres officiels des fiches Service public, pages PSGouv et PNLP (titres descriptifs). **Phase active de la CMU : fait (26/12,
  nuit)** : la date du 1/10/2024 (Wikipédia) était fausse ; note P4H « Point sur la CMU », mai 2020, p. 2 (lue, SHA256 16f73584…) :
  prélèvements au 1/07/2019, prestations au 1/10/2019 ; AIP 25/12/2024 et KOACI 20/03/2019 concordent. Texte, dispositif et
  bibliographie santé corrigés (`p4h-point-cmu-2020`, `aip-cmu-prestations-2024`, `koaci-cmu-cotisations-2019`). Décret
  modificatif de 2019 (report des cotisations au 1/07/2019) : numéro toujours inconnu. Constat initial :
  **Volumes éducation, protection sociale et santé : `references.json` vides**, aucune clé `[@…]` dans leurs 11 chapitres ;
  les sources sont nommées dans le texte (ex. « CNAM, *Actes et tarification de la CMU*, 2019 ») ou viennent des fiches
  `dispositifs/*.yml` par les inclusions générées. À convertir en entrées bibliographiques ; une phrase sans source à reprendre
  (`sante/_couverture_maladie.qmd` : « phase active lancée le 1er octobre 2024 »).
- Index du backlog : renvois par numéro de ligne périmés, remplacés par des titres de section.
- 35 branches distantes fusionnées supprimées (branches non fusionnées : `site` seulement, gardée).

## Modèle : manques de métadonnées par degré de confiance (core #225, 26/12)

Audit `ppg-explorer audit` (json-model 5.1.2, clone `labels-ar` : `PPG_JSON_MODEL=~/projets/openfisca-json-model`) :
A 9, B 63, C 36 ; 23 fichiers refusés par json-model, tous pour `metadata.attestee_le`.
- [x] **A (9) : fait**, openfisca-cote-d-ivoire #125 (2.4.2) : renommage en `last_value_still_valid_on` ; 14 fichiers refusés restent.
- [x] **Q-attestee : tranchée par core (#228, option a)** ; fait, openfisca-cote-d-ivoire #126 (2.4.3) : les 14 `attestee_le`
  de la première valeur (défaut depuis 1950) passées en `metadata.notes` sous la première date ; le socle y lit la date.
  json-model : 0 fichier refusé, l'explorateur se construit.
- [x] **B : fait (#126, 2.4.3)**, `fix --tier B --conventional-date 2008-01-01` (core #228 ne déduit plus sur dates
  conventionnelles) : 34 propositions, sondage de 23 contre les textes (juriste, `build/explorer-b-sondage.csv` : 15 OK,
  6 FAUX, 2 indécidables), **20 appliquées**, 14 écartées (cgrae.agent/etat : référence sur l'état antérieur ;
  cmu_* : 22/02/2017 = adoption ; bourses : date de publication ; forfait_sortie, travaux_himo : conventionnelles ;
  transfert_trimestriel, soutien_covid_19 : indécidables ; IPF/IRF 2014 : loi non lue ; tva.taux_reduit).
  Reports : textes non lus (annexe fiscale 2016 art. 12, ordonnance 2023-719, décret 2017-123 CMU, arrêté 0048/MEN/DOB
  2012 bourses) ; page imprimée de l'annexe 2012 art. 21 à reconfirmer (pied « Page 44 », référence « 43 ») ; cgrae :
  retirer la référence Fonction publique (état antérieur) puis indexer.
- [x] **C : fait en partie (#127, 2.4.4)** : 30 paramètres à plusieurs dates aux références indexées par date (aucune sous
  une date conventionnelle 1950 : date attestée, ou note) ; 3 taux IRC (comptes de dépôts > 1 an) référencés au CGI 2026
  art. 193-2° a (10 %, 5 %, 1 % vérifiés). Audit après : B 24, C 30 (dont 17 dates de valeur conventionnelles non
  couvertes, état réel). **Reste (D/C)** : 6 droits d'enregistrement et 2 IRC/foncier à date unique conventionnelle
  (rien à ventiler) ; `bons_et_obligations_tresor_moins_1_an` / `entre_1_an_et_5_ans` (10 %, 5 %) absents de l'art. 193 :
  source à trouver ; `bareme_pwc` sans aucune source ni historique git (à sourcer ou supprimer : décision modèle) ;
  `smig_mensuel` 1994 (presse seulement) ; `abattement`/`abattement_igr` 2024 (clôture `null`, ordonnance 2023-719 à
  rattacher) ; AT avant 1999 sans source. Juriste par domaine, lots bornés.
- [x] **B resserré (core #229/#230, guide #133, 26/12)** : dry-run B 10, C 44, un seul type « index reference by ».
  Sondage des 10 (`build/explorer-b-sondage-2.csv`) : 0 juste, 7 FAUX, 3 indécidables → **rien appliqué**, modèle
  reste 2.4.4. Faux remontés à core (dates « conventionnelle/borne/adoption en Conseil/annonce » non captées ; liste
  mêlant des références antérieures d'un autre taux ; références toutes postérieures de > 2 ans à la date).
- [x] **Restes D (juriste, 26/12), modèle #128 (2.4.5)** : (1) `creances.bons_et_obligations_tresor_*` (10 %, 5 %) =
  ancien art. 193-2° c du CGI, pour les personnes physiques ; abrogé par l'annexe fiscale 2019 (loi 2018-984, art. 12,
  PDF p. 41, imprimée 17, relu) qui exonère ces intérêts (art. 236 ter) : 0 au 2019-01-01 (date déduite). Début des taux
  non établi (2004 selon l'exposé des motifs) ; personnes morales non modélisées. (2) `abattement`/`abattement_igr` :
  clôture 2024 référencée (ordonnance 2023-719 art. 1-2, copie tierce ; annexe fiscale 2025 art. 16 A, PDF p. 78, relu :
  « a supprimé l'abattement de 20 % »). Date du 1/01/2024 non lue sur texte officiel : la note DGI 00026 du 3/01/2024 (6 p., OCR le 26/12) ne la donne pas
  (« entrée en vigueur de l'ordonnance » sans date) ; reste le JO de l'ordonnance (hors libre accès).
  (3) **`bareme_pwc` : supprimé (Q113 a, 2.4.7)** : 7 tranches 0/15/20/25/35/45/60 % aux seuils de l'IGR sur salaires de 1979 sur
  revenu net, bande à 10 % absente ; ni source, ni date, inutilisé dans le code, dernier commit 2020. Options : (a) supprimer
  (+ : rien de non sourcé, `bareme.yaml` couvre 1979 ; − : perte d'une saisie peut-être tirée de PwC WTS) ; (b) garder
  en C. **Recommandé : a** ; ce qui ferait changer : une page PwC WTS ancienne retrouvée qui en fasse un contrôle.
- [ ] **Textes non lus (juriste, 26/12 : aucun des quatre lu)** : décret 2017-123 introuvable (NATLEX 403) ; abidjan.net
  (APA, 1/03/2019) : un décret modificatif fixe le début du paiement des cotisations CMU au 1/07/2019 (numéro inconnu,
  secondaire) → `cmu_*` à redater quand le texte est lu ; annexe fiscale 2016 art. 12 (`droits_sociaux`, 1 %) : **lue le 26/12 (nuit)** sur une copie tierce
  (fichier-pdf.fr, 58 p., SHA256 a4a2990a… ; art. 12 p. imprimée 22, p. 37 du PDF) : crée l'art. 764 bis (1 %), supprime le
  19° de l'art. 703 ; note de service DGI n° 4060 jointe : effet au **4/01/2016** ; loi n° 2015-840 du **18** (et non 28)
  décembre 2015 → modèle #131 (2.4.8, date 2016-01-04), dispositif et instantané du guide ; JO n° 21 spécial non consulté ; arrêté 0048/MEN/DOB du 21/05/2012 non publié (montant 36 000 F non attesté par texte) ;
  **annexe fiscale 2014 (loi 2013-908) lue** (archive web de la copie Droit-Afrique du JORCI du 27/12/2013, 12 p., scan,
  OCR ; SHA256 4020db42…, copie dans `build/af2014/`) : art. 9-11 = champ des impôts fonciers (art. 156, 158 ; IPF étendu
  aux bâtis productifs), **aucun taux** → modèle #129 (2.4.6, documentation et référence ; explorer B 0, C 52). Capture
  au corpus : accord ~/data (avec Q-EDEN-2026-12).
- [x] **EDEN 2026-12-26 monté (décision Q114 a de l'auteur)** : export direct CI 1960-2025 (tableaux 2, 3, 5) capturé au
  corpus WA par `ppg-capture` (`corpus/bceao/eden-ci-tab*-1960-2025.csv`, mises en long `eden-direct-ci-tab*-2026-12-26.csv`),
  millésimes 2026-12-26 des 3 pivots TOFE (PR WA #16) ; guide : `ci-tofe-recettes`, `ci-recettes-fiscales`, `ci-tofe-depenses`
  = export 1960-2025, `ci-pib-nominal` 2023-2024 d'EDEN (au lieu du WEO, mêmes valeurs), lock, catalogue, notes de lecture ;
  pression fiscale et recettes/PIB désormais 1990-2024 (au lieu de 2018-2022) ; golden recapturé. Révisions : D1 2024
  10 896,5 → 10 757,2, R1 2024 8 775,9 → 8 663,5. **IHPC d'EDEN rebasé (2023 = 100)** : `ci-ipc` reste en base 2014
  (millésime 2025-03-19) ; à déclarer comme pivot distinct le jour où les prix constants doivent aller au-delà de 2024.
  Annexe fiscale 2014 capturée (`corpus/national-sources/droit-afrique/`). Q-pwc = a (Q113) : `bareme_pwc` supprimé, modèle
  #130 (2.4.7).

## Modèle : test par année (Q62, 26/12)

- [x] openfisca-cote-d-ivoire #121 (2.3.10) et #122 (2.3.11) : `tests/test_years.py`, 52 cas, 4 s.
- [ ] Défauts déclarés `KNOWN_FAILURES`, à corriger un par PR dans le modèle : (1) `impot_revenu[foncier]` et
  `impot_revenu.creances[taux]` absents avant 2008 (date conventionnelle) : dater d'après les textes ou découper les formules
  par régime ; (2) `tva`, `revenu_non_salarie`, `autres_revenus_du_capital`, `revenu_foncier_brut` : entrées déclarées ou
  venant du paquet CEQ ? (choix à faire avec roadmap).
- [x] PyPI : 2.3.11 publiée (vérifié le 26/12, `pip index versions`) ; le guide n'emploie pas le paquet, rien à monter.
- **Défaut (1) : décision attendue (26/12)**. Constat : aucun texte antérieur à 2014 ne date l'IRF (3 %) ni les taux de l'IRC
  dans le dépôt (dispositif `taxe-fonciere` : annexe fiscale 2014, loi n° 2013-908, hors libre accès ; IRC attesté en 2022
  seulement) ; dater « d'après les textes » demande une recherche, ralentie par la consigne de l'auteur du 26/12. Options :
  (A) garder `KNOWN_FAILURES` jusqu'à un texte. Avantages : rien d'inventé. Inconvénients : simulations avant 2008 en erreur.
  (B) formules découpées : impôt nul (ou variable non calculée) avant la première date du paramètre. Avantages : tests verts.
  Inconvénients : un zéro silencieux pour des impôts qui existaient (IRF, IRC bien antérieurs à 2008).
  (C) reculer la date conventionnelle (p. ex. 1960) en gardant `attestee_le`. Avantages : simple. Inconvénients : valeurs non
  sourcées sur 50 ans.
  (D) lecture ciblée des notes d'historique du CGI HTML DGI (art. 149-156 et 193, source déjà au registre, sans collecte neuve)
  par le juriste, puis A ou datation. **Recommandé : D puis A** ; ce qui ferait changer : besoin pressant de simuler avant 2008.
- **Décisions de l'auteur (26/12, « je suis tes recos »)** : défaut (1) = **D puis A** (juriste lancé le 26/12 sur les notes
  du CGI HTML, art. 149-156 et 193) ; défaut (2) = **C** (revenus en entrée, TVA calculée par CEQ), à confirmer avec roadmap
  (demande envoyée) ; catalogue ANStat = **reporté**, puis demande d'accès jointe à l'envoi groupé d'après la visio TaxIneQ.
- [x] **Appliqué (26/12)** : défaut (1) = **A** : le juriste a lu les notes du CGI HTML (V2026, art. 149-156, 193) : listes de textes
  modificatifs sans valeur ni date d'effet ; IRF, premier texte cité ord. 2008-381 ; IRC, ord. 87-260 et 2007-488 citées,
  non lues (JO hors libre accès) ; l'indice « 3 % depuis l'AF 2014 » n'est pas confirmé (loi 2013-908 citée, 2014-861 absente).
  Défaut gardé dans `KNOWN_FAILURES`, motif écrit. Défaut (2) = **C**, confirmé par roadmap et posé comme règle « revenus =
  entrées de l'injecteur ; impôts indirects = CEQ » : modèle **2.4.0** (openfisca-cote-d-ivoire #123, publiée sur PyPI ; CEQ
  afrique-ouest construit dans les deux modes ; aucune montée : contrainte `>=1.7`, le guide n'emploie pas le paquet).
- [x] **Fait (26/12)** : modèle **2.4.1** (openfisca-cote-d-ivoire #124, PyPI) : paramètre `comptes_de_depots_inferieur_a_1_an_particuliers`
  (13,5 %, `attestee_le: 2026-01-01`, date d'effet toujours inconnue) ; le taux des comptes courants particuliers (13,5 %) existait
  déjà : seul manquait celui des dépôts. Aucune formule ne lit ces taux. Historique :
  **Écart modèle ↔ CGI (juriste, 26/12)** : art. 193-2° (V2026) distingue dépôts ≤ 1 an et comptes courants à 13,5 %
  (particuliers) / 16,5 % (entreprises) ; le modèle met 16,5 % sans distinction. **Vérifié le 26/12** sur
  https://dgi.cgici.com/V2026/page-57.html (art. 193-2° a et b). Portée : ces taux de dépôt ne sont lus par aucune formule
  (`impot_revenu_creances` n'applique que le taux général de 18 %) ; correction = ajouter le taux « particuliers » attesté
  en 2026, date d'effet inconnue (la note cite 87-260, 2007-488, 2012-1179, 2018-984 sans dire lequel l'a introduit) :
  à faire dans le modèle avec `attestee_le`, une PR. Textes de 1987, 2007-488, 2008-381 : JO hors libre accès.

## 2026-12-27 — SOC-21 (fiche données) et SOC-22 (core-uemoa → core)

- [x] Fiche données CI migrée au schéma fiche-donnees/1 : roadmap#32 (fusionnée par roadmap), puis roadmap#35 (clés régionales
  afristat, phmecv, bceao de core#284 ; `schema:` activé, `check --strict` 0/0) — fusion par roadmap. Génériques manquants versés au
  fichier commun : core#283 (fusionnée). Six retours sur le schéma transmis à core par roadmap (v1.1).
- [x] roadmap#35 fusionnée ; worktree `roadmap-fiche-ci2` retiré.
- [x] GUI-21 : aucun commit local non poussé (27/12), signalé à roadmap.
- [x] Manques de la fiche : roadmap#38 (licence PHMECV indécidable en ligne, MICS 2016 et EDS 2021 : producteurs et conditions du DDI).
- [x] roadmap#38 fusionnée ; worktree `roadmap-fiche-ci3` retiré.
- [x] GUI-61 : `[parametres] source = "modele"` (27/12) ; ppg-contribute --references 0 écart ; rendu complet, golden OK, pages identiques (hors identifiants itables).
- [x] GUI-62 : 9 paramètres raccordés au modèle (cotisations PF, AT min/max, retraite salarié/employeur, CGRAE agent/État ; SMIG ; allocation familiale) ; couverture 95/115 (contre 86) ; instantanés capturés sur openfisca-cote-d-ivoire master c8b5cf1 (ajouts seuls) ; ppg-contribute 0 écart ; pages identiques ; cliquet `tables-couverture.lock.yml` créé. Reste non couvert (20) : branches IR (abattements, créances, valeurs mobilières, RICF, barème PwC, foncier, réduction retraités) — hors cotisations.
- [x] Q158 a : 5 chantiers proposés à roadmap (27/12) : bascule `[parametres] source = "modele"` (ppg-contribute --references : 0 écart, bascule possible) ; cotisations sociales du raccord guide-modèle (84/113) ; séries TOFE et recettes fiscales prolongées à 2024 ; relevé « composé » au socle ; taux de capitation 1909-1920 (JOCI Gallica). Attendre leur inscription et l'attribution par roadmap.
- [ ] Conditions UNICEF MICS (mics.unicef.org, 403 pour les automates) : à lire par navigateur humain.
- [x] SOC-22 : cote-divoire#144 fusionnée (imports `ppg_core.regions.*`, dépendance `ppg-core-uemoa` retirée, sous-socle
  `../core/regions/uemoa`) ; sorties des annexes identiques ; core prévenu (retour : `ppg-agents --configure` ne retire pas l'ancien
  paquet de `.pi/settings.json` ni de `.claude/settings.local.json`, nettoyés à la main).
- [x] TXT-26 (27/12) : taux de capitation 1909-1920, note `docs/notes/budget-local-ci/capitation-taux-1909-1920.md`. 1920 :
  arrêté n° 1073 A du 18/12/1919, 2 à 15 F (JOCI 15/01/1920 p. 24-26, vues 54-56 relues à l'image) ; 1917 : tarif du 22/10/1915
  maintenu (n° 652 A, lu à l'image) ; 1912 : n° 337 ter du 8/05/1911 connu par la table, fascicule non numérisé ; 1909 :
  indécidable par le JOCI numérisé. Trois phrases dans `#sec-ir-colonial`, trois références.
- [ ] Capitation, suite de TXT-26 (§ Reports de la note) : JOCI mai-juin 1911 (taux 1912) et janv.-mars/mai 1909 hors Gallica
  (BnF FOL-LC12-341, ANOM) ; texte de l'arrêté n° 802 G.P. du 22/10/1915 (tarif 1916-1917) ; discordance 11/31 octobre 1918
  (n° 698 A) ; `voisins` limité aux arks `bpt6k`.
- [x] Capitation 1921 (29/12, consigne de roadmap) : arrêté n° 905 A du 25/11/1920 (Antonetti), JOCI 30/11/1920 p. 448-449
  (`bd6t53586187`, vues 8-9, lu à l'image) : abroge le n° 1073 A ; **4 à 15 F** au 1/01/1921 (2 à 15 F en 1920). Note
  `capitation-taux-1909-1920.md` § 1921 ; `#sec-ir-colonial` : paragraphe scindé, phrase 1921, tableau
  `tbl-ir-capitation-taux` (taux extrêmes 1901-1921) ; réf. `ci-arrete-impot-personnel-1920` ; golden recapturé (1 page).
  Reste : approbation du GG (JOAOF fin 1920), non vue.
- [x] Q164 a (27/12, core#303/#304) : socle monté (a8b10e0), `ppg-verification --fill-sha256` (65 empreintes dans
  `sources/citations-jo.yml`), `--write`, golden recapturé (seule `fr/verification.html` change). 60/94 dispositions prouvées ;
  6 chapitres au niveau 2 (core en attendait 7 : `_salaire_minimum` retenu, textes cités en désaccord avec le modèle, 1/2).
- [ ] Liste de travail du niveau 2 (`uv run ppg-verification --provisions-csv build/dispositions-non-prouvees.csv`) : 34 non
  prouvées : 18 sans texte cité conservé et vérifié au registre des citations, 14 au stade « annonce », 2 « à reconstituer » ;
  plus le désaccord texte/modèle de `_salaire_minimum`. Nouvel avis B3 (lisibilité) : `_droits_enregistrement.qmd` l. 204
  répète le tableau de la l. 104.
- [x] Niveau 2, lot 1 (27/12, attribué par roadmap) : 10 documents déjà conservés au corpus inscrits au registre des
  citations (relus à la page, SHA256) : 9 des 18 dispositions « sans texte conservé » prouvées (34 → 25 non prouvées).
  Correction de fond : la loi n° 2015-635 (lue en entier, art. 1-4) ne dit rien de la gratuité ; la fiche et le chapitre
  `_gratuite_ecole` lui attribuaient « le principe de la gratuité de l'enseignement public » (corrigé ; étape renommée
  « école obligatoire, loi de 2015 »). Socle monté à e445b81 (core#309 : `act_ids` ne traverse plus un autre acte) :
  `_salaire_minimum` passe au niveau 2 (7 chapitres).
- [ ] Niveau 2, reste des « sans texte conservé » (9) : copie à collecter dans ~/data (accord requis pour écrire) :
  kits 2024-2025 (presse seulement), TVA 1994-2002 (BM 13115-CI au registre WA, FMI 98/46, loi 2001-338), TVA 2009
  (annexe fiscale 2009, copie fichier-pdf.fr), accises pétroliers-électricité (CGI HTML art. 411), covid 2020 (page
  filetsociaux-ci.org), PEJEDEC (BM ICR, note UCP), PSGouv 2022-2024 (page html), MILDA 2021 (PNLP, OIG), CMU 2017
  (communiqué, servicepublic). Bourses barème 2021 : seule copie conservée = DPPD-PAP (une ligne de crédit, pas le
  barème) ; le CSV data.gouv.ci du barème est à conserver.
- [x] Niveau 2, lot 2 (27/12) : étapes « annonce ». CMU 2017 : décrets n° 2017-47 et 2017-123 (copies ERIS du JO via NATLEX,
  corpus west-africa) et n° 2019-244 lus ; cotisation 1 000 F (art. 3), partage 50/50 (art. 10) désormais confirmé par le texte ;
  art. 30 : cotisations dues au 1er octobre 2017, réécrit par le 2019-244 (régime d'assistance médicale seul, 1er juillet 2019 ;
  la nouvelle rédaction ne date plus le régime général de base). La date « d'abord prévue au 1er avril 2019 » (presse) est retirée
  du chapitre. COGES : décret n° 2020-997 lu sur une copie certifiée conforme SGG (art. 27-28 nouveaux). 4 entrées au registre ;
  25 → 22 non prouvées ; chapitre CMU au niveau 2 (8 chapitres). Les rangs `#n` des paramètres pointent vers un texte d'étape :
  ajouter un texte en tête décale ces rangs (piège constaté, corrigé).
- [ ] Niveau 2, étapes « annonce » restantes (documentaliste, 27/12) : textes introuvables en libre accès : arrêté n° 0048/MEN/DOB
  (bourses, 21/05/2012), décret n° 2019-498 (gratuité ciblée, JORCI n° 66 du 19/08/2019 p. 875 d'après Codinorm ; PDF p4h.world
  en 404), ord. 2013-280 et 2015-206 (droits de mutation ; 2014-163 seulement en copie de notaire), ord. 2020-382 (fonds Covid),
  ord. 2025-407 (prime CGRAE), loi 2003-206 (TVA, citée par le CGI art. 359), barème filets sociaux 2026, réforme CNPS d'oct. 2025.
  Pistes : annexe fiscale 2014 au corpus (`droit-afrique/annexe-fiscale-2014-jorci-2013-12-27.pdf`) pour l'ord. 2013-280 ;
  décret AEJ 2015 (droitci, numéro discordant 2015-451 / 2015-996) pour le mandat THIMO ; décret CMU d'assujettissement du
  25/01/2017 ; publications ANStat (rebasage PIB 2015).
- [x] Niveau 2, lot 3 (27/12, Q180 a) : 7 copies collectées par `ppg-capture` dans `cote-divoire/corpus/official-gazettes` (CGI HTML
  art. 411, PSGouv gratuité ciblée par la voie de repli, page UGP Filets sociaux covid 2020, page PNLP MILDA archivée, prix de
  référence MILDA du Fonds mondial, CSV data.gouv.ci des bourses, annexe fiscale 2009 en copie tierce fichier-pdf.fr) et 6
  documents déjà au corpus west-africa (OIG GF-OIG-23-018, ICR PEJEDEC, note UCP-PEJEDEC, BM 13115-CI, FMI 98/46, loi
  2001-338 : les deux scans relus par OCR page à page) ; 13 entrées au registre. 22 → 15 non prouvées ; reste « sans texte
  conservé » : kits 2024-2025 (presse seule, exclue par Q180 a). Bourses 2021 : le barème est maintenant prouvé par le CSV
  (et non plus par la seule ligne de crédit de la DPPD-PAP, que l'appariement par URL comptait à tort). Accises : rangs `#1`
  pour tabacs 2018 et 2024 (le texte qui fixe la valeur) ; désaccord texte/modèle levé, 10 chapitres au niveau 2.
- [ ] Appariement par URL du socle (`measure_provisions`) : un document cité par une étape pour un autre objet (DPPD-PAP pour
  les bourses) suffit à la « prouver ». À proposer à core : lier la preuve au rang du texte, ou exiger que le registre
  nomme le dispositif (`fichiers`). Constaté le 27/12.

## 2026-12-27 — TXT-06 (journaux officiels, volet CI)

- [x] TXT-06 (Q188 a, 27-28/12) : dépôt de sources `~/data/policy-guides-sources/cote-divoire` créé (`ppg-init --sources`,
  remote privé benjello/policy-guides-sources-cote-divoire, entrées au manifeste) ; corpus copié par `ppg-move --apply`
  (100 fichiers, mêmes inodes) de `official-gazettes/cote-divoire` vers `cote-divoire/corpus/official-gazettes` (nom anglais,
  donnees.md après la note de l'auteur) ; `ppg-repath` : 196 citations dans 30 fichiers (guide, corpus.yml) et 2 dans west-africa
  (PR west-africa#19). Les 536 « résidus » sont des noms de fichiers dans des URL, rien à reprendre.
- [x] TXT-06, suite (Q359 a, 30/12) : anciens chemins `official-gazettes/cote-divoire` et `west-africa/corpus/cote_ivoire`
  supprimés, lien `~/projets/jo-cote-ivoire` retiré (restic A du 29/12, instantané 038ffb38). Voir « Fait ».
- [ ] Piste « annexe fiscale 2014 » pour l'ord. 2013-280 (droits de mutation) : négative. Le fascicule du corpus west-africa
  (`droit-afrique/annexe-fiscale-2014-jorci-2013-12-27.pdf`, 12 p., relu par OCR le 28/12) ne touche pas l'art. 760 du CGI.
- [x] core#335 (28/12) : l'étape filets sociaux « barème du projet de décembre 2016 à 2023 » repasse non prouvée (rang #1 non
  conservé ; la preuve venait du Bilan 2011-2020) : conserver le texte de rang #1 ou revoir les rangs.
- [x] Renvoi au script `scripts/g1_continuites_vers_registre.py` corrigé, renommé `g1_continuities_to_registry.py` (core#334).

## 2026-12-28 — Impôt synthétique et régime de l'entreprenant (Q254 b, openfisca-cote-d-ivoire#133)

- [x] Modèle 2.5.0 : impôt synthétique (CGI art. 77, barème relu à l'image sur la copie eregulations du CGI postérieur à 2007 ;
  tranche 42-44 M = 3 400 000 F, valeurs imprimées arrondies, pas la règle des 81 900 F par million), TCE, TEE, IME 7 % (2021)
  puis 6 % (2022). Variables d'entrée `chiffre_affaires`, `adherent_cga`, `activite_commerciale`. Explorateur CI : #132 (2.4.9).
- [ ] Textes à lire : annexe fiscale 2021 (loi n° 2020-972), art. 33 (régime de l'entreprenant ; taux TEE 4 % commerce vu seulement
  dans le synoptique DGI 2022) ; texte 2021 de l'IME (7 % vu dans l'exposé des motifs 2022) ; annexes fiscales 2014-2016 (barème 2014
  attesté par continuité) ; ordonnance n° 2000-252 (date d'effet du tarif) ; loi n° 2001-338 (date d'effet de la réduction CGA) ;
  date d'effet de l'IME à 6 % ; CGI HTML DGI 2026 (403 pour le juriste le 28/12) et ses notes d'historique.
- [ ] Non modélisés : minimum de perception, exclusions d'activités, établissements multiples (art. 78-2°), part des collectivités,
  taxe forfaitaire des petits commerçants et artisans (CA ≤ 5 M, avant 2021), périodicité trimestrielle (projet AF 2026, art. 36).
- [ ] Le guide n'a pas de chapitre sur la fiscalité des petits contribuables : à proposer (dispositif `impot-synthetique`).

## 2026-12-28 — Niveau 2, lot 4 (attribué par roadmap)

- [x] Socle monté (core b7c15ce, avec core#335). ICR P143332 de la BM (déjà au corpus west-africa) inscrit au registre (p. 7,
  13, 16) : l'étape « barème 2016-2023 » redevient prouvée ; l'étape « à partir de 2015 » passe de `a_reconstituer` à
  `verifie` (approbation 29/05/2015, entrée en vigueur 27/10/2015 ; décret de création de l'UGP toujours non identifié).
- [x] Décret n° 2019-498 (gratuité ciblée) : copie certifiée conforme SGG hébergée par P4H, collectée par `ppg-capture`
  (`cote-divoire/corpus/official-gazettes/2019/`), lue par OCR page à page (p. 2 à l'image). Correction de fond : le texte ne
  vise ni les ESCOM ni des comités anti-racket (presse 2023) ; il institue l'exemption pour femmes enceintes et enfants de
  0 à 5 ans (art. 3-4), urgences 48 h (art. 7-8), CNGTC (art. 9-15), budget de l'État (art. 16). Étape `verifie` ; chapitre
  gratuité ciblée au niveau 2 (11 chapitres). 15 → 13 non prouvées (16 avec le socle monté).
- [ ] Reste (13) : kits 2024-2025 (presse seule, Q180 a) ; bourses 1964 (`a_reconstituer`) et arrêté 0048/MEN/DOB de 2012 ;
  TVA 2003 (loi 2003-206) ; mutations 2013-2015 (ord. 2013-280, 2015-206 ; JORCI n° 03 spécial du 15/05/2013 p. 29 et n° 05
  spécial du 10/04/2015 p. 64) ; PIB base 2015 ; filets sociaux 2026 ; fonds covid (ord. 2020-382) ; THIMO 2023 ; CNPS
  oct. 2025 et prime CGRAE (ord. 2025-407), deux chapitres chacun. Recherche du documentaliste le 28/12 : aucun texte en
  libre accès ; JORCI et CNDJ (biblio.cndj.ci) sous abonnement.
- [ ] Pistes manuelles (navigateur) : anstat.ci en 403 Cloudflare pour les trois publications du rebasage base 2015 (note
  « changement de l'année de base… SCN 2008 », méthodologie de rétropolation, comptes définitifs 2022) ; finances.gouv.ci
  en 403 (programme d'appui multisectoriel, filets sociaux 2026).
- [ ] Faits nouveaux à intégrer au guide (FSS : fait le 28/12, section suivante) : le FSS COVID-19 est dissous par l'ord. n° 2026-245 du 29/04/2026 (JO n° 51 du
  25/06/2026, p. 1291, d'après la liste publique du CNDJ) ; le Conseil des ministres du 23/09/2026 a adopté une ordonnance
  modifiant la loi 99-477 (CNPS) et une modifiant l'ord. 2025-407 du 18/06/2025 (prime CGRAE), non numérotées ni publiées à
  cette date (communiqué gouv.ci 179019067632.pdf, p. 3-4). Le plafond « 100 % » de la réforme CNPS n'est pas retrouvé dans
  le communiqué du 01/10/2025 : à relire avant tout usage.
- [ ] Copie tierce de l'ord. 2014-163 (étude notariale, via Wayback) : sa transcription cite l'ord. 2013-280 dans ses visas ;
  utile si la règle de preuve admet une copie tierce pour l'étape mutations.

## 2026-12-28 — Dissolution du FSS et textes non libres (attribué par roadmap)

- [x] Dissolution du FSS COVID-19 intégrée (`dispositifs/soutien-covid-19.yml`, `_soutien_covid.qmd`) : étape du 29/04/2026,
  `a_reconstituer` (texte au JO n° 51 du 25/06/2026, p. 1291, non libre ; notice CNDJ : « abroge l'ordonnance n° 2020-382 »),
  sourcée par le compte rendu DGTCP du 06/12/2026 (audition du ministre en CAEF le 02/12/2026). Les trois étapes antérieures
  reçoivent `fin: 2026-04-28`. Deux références ajoutées à `references.json`. 13 → 14 non prouvées (l'étape nouvelle). Le bilan
  ministériel (512 177 ménages) dépasse le cumul 2020-2021 du rapport d'activités (331 055) : non réconcilié, dit dans le texte.
- [ ] À reprendre à leur publication : ordonnance modifiant la loi n° 99-477 (CNPS) et ordonnance modifiant l'ord. n° 2025-407
  du 18/06/2025 (prime spéciale de retraite CGRAE), adoptées en Conseil des ministres le 23/09/2026, non numérotées ni publiées
  au 28/12/2026 ; à guetter sur biblio.cndj.ci (recherche par numéro) ; chapitres `retraites/_retraites_salaries_du_secteur_prive.qmd`
  et `retraites/_retraites_agents_publics.qmd` (étapes « CNPS — réforme d'octobre 2025 » et « CGRAE — 2025-2026 »).
- [x] Liste des textes non libres transmise à relations (demande groupée, registre roadmap `docs/notes/demandes-donnees.yml`,
  aucun envoi à un tiers) ; références JO lues dans les notices du CNDJ (`biblio.cndj.ci/search/textes?number=…`) le 28/12 :
  1. Ord. n° 2013-280 du 24/04/2013 (réduction du droit de mutation immobilière), JO n° 03 sp. du 15/05/2013, p. 29 —
     `fiscalite/_droits_enregistrement.qmd`, étape 2013-2015.
  2. Ord. n° 2014-163 du 02/04/2014 (art. 760 du CGI), JO n° 04 sp. du 18/04/2014, p. 93 — idem.
  3. Ord. n° 2015-206 du 24/03/2015 (art. 760 du CGI), JO n° 05 spécial du 10/04/2015, p. 64 — idem.
  4. Loi n° 2003-206 du 07/07/2003 portant loi de finances pour 2003 (TVA 20 → 18 %), JO n° 01 du 14/07/2003, p. 1 —
     `fiscalite/_impots_indirects.qmd`, étape « à partir de 2003 ».
  5. Ord. n° 2020-382 du 15/04/2020 (création du FSS), JO n° 09 sp. du 08/05/2020, p. 77 — `protection-sociale/_soutien_covid.qmd`.
  6. Ord. n° 2026-245 du 29/04/2026 (dissolution du FSS), JO n° 51 du 25/06/2026, p. 1291 — idem.
  7. Ord. n° 2025-407 du 18/06/2025 (prime spéciale de retraite CGRAE), JO n° 10 spécial du 16/07/2025, p. 133 — deux chapitres
     retraites.
  8. Arrêté n° 0048/MEN/DOB du 21/05/2012 (conditions d'attribution de la bourse scolaire), référence JO inconnue (pas de notice
     CNDJ cherchée pour les arrêtés) — `education/_bourses_scolaires.qmd`.
  9. Texte instituant la bourse scolaire (1964), référence à identifier — idem, étape `a_reconstituer`.
  10. Texte d'application de la réforme CNPS d'octobre 2025 (pension minimum, taux d'annuité), référence à identifier — deux
     chapitres retraites.
  Téléchargement au navigateur par l'auteur (403 Cloudflare) : anstat.ci, trois publications du rebasage base 2015
  (`fiscalite/_annexe_comptes_nation.qmd`) ; finances.gouv.ci, programme d'appui multisectoriel (filets sociaux 2026,
  `protection-sociale/_filets_sociaux.qmd`). Hors liste (pas de texte normatif) : kits 2024-2025, THIMO 2023.

## 2026-12-28 — Niveau 2 : kits scolaires (choix laissé par roadmap)

- [x] Étape « kits 2024-2025 » prouvée par une source officielle (Q180 a respectée, plus de presse seule) : actualité MENA du
  16/09/2024 (education.gouv.ci, Activite/details/191), capturée en HTML par `ppg-capture` (`cote-divoire/corpus/official-gazettes/2024/`,
  catalogue policy-guides-sources-cote-divoire#2), inscrite au registre. Chiffres 2023-2024 (3 769 663 kits, 7,58 Md) ajoutés.
  Chapitre `_gratuite_ecole` au niveau 2 (12 chapitres) ; 14 → 13 non prouvées.
- [x] Écart FSS 512 177 / 331 055 ménages réconcilié (28/12, voir section suivante).

## 2026-12-28 — Écart des ménages FSS (attribué par roadmap)

- [x] Réconcilié par les rapports d'activités du FSS de décembre 2022 et novembre 2023 (le dernier publié), capturés par
  `ppg-capture` (catalogue policy-guides-sources-cote-divoire#3), inscrits au registre : 512 177 = 331 055 (2020-2021)
  + 180 852 (2022) + 270 (mai 2023), ménages *pris en charge* (listes retenues par le comité de gestion), cumul au
  30/11/2023, 38 321 925 000 FCFA. Ménages payés : 418 363 (81,7 %) ; 78 170 appuis non retirés annulés et reversés.
  Nouvelle étape « 2022-2023, dernières listes » (`verifie`) ; chapitre COVID 3/5 prouvées. L'électricité au tarif social
  compte 1 052 749 ménages au rapport, 1 052 589 dans le compte rendu DGTCP (coquille probable, signalée dans le texte).
- [ ] Les 36 rapports mensuels FSS 2020-2023 (solidarite.gouv.ci/beneficiaire/fss) ne sont pas tous au corpus ; inutile tant
  qu'aucun chiffre mensuel n'est cité.

## 2026-12-28 — Niveau 2 : THIMO 2023 et filets sociaux 2026 (choix laissé par roadmap)

- [x] THIMO 2023 : page du ministère de la Solidarité (Guibéroua, 17/04/2023) capturée et inscrite au registre ; étape `verifie`.
  Filets sociaux 2026 : page du ministère du 26/11/2026 (cohorte 10, 36 000 F/trimestre, 627 000 ménages) et page
  « Présentation » du BCP Filets sociaux (trois ans, sortie 72 000 F) capturées et inscrites ; étape `verifie`, puce
  « cohorte 10 » au chapitre. Catalogue policy-guides-sources-cote-divoire#4. Deux chapitres de plus au niveau 2
  (14) ; 13 → 11 non prouvées.
- [ ] THIMO : revalorisation 2026 (recherche du 28/12, agent documentaliste) : **aucun texte officiel trouvé**. Annonce
  ministérielle (M. Touré, vœux du 19/02/2026, connue par la presse : Koaci 19/02, Le Patriote 14/03) : 55 000 → 75 000 FCFA
  par mois ; AIP Sarhala (13/03/2026, https://www.aip.ci/332627/) : 75 000 et âge limite 40 → 55 ans pour l'édition 2026 ;
  le 100 000 de l'AIP Hambol (22/03/2026, https://www.aip.ci/336350/, propos oral d'un responsable régional) est isolé ;
  AIP Haut-Sassandra dit « 75 000 contre 65 000 » (écart non expliqué). Date d'effet non établie ; maintien de la retenue
  d'épargne de 20 000 F inconnu. Rien au guide tant qu'aucune source officielle (communiqué AEJ ou ministère, compte rendu
  du Conseil des ministres) n'est lue ; pistes : jeunesse.gouv.ci, agenceemploijeunes.ci au navigateur.
- Restent 11 non prouvées, toutes liées à un texte payant (JORCI/CNDJ), à un téléchargement au navigateur (anstat) ou à
  un texte non identifié (bourse 1964, arrêté 2012, CNPS oct. 2025, prime CGRAE) : plus rien de prêt sans l'auteur.

## 2026-12-28 — GUI-30, lisibilité (attribué par roadmap)

- [x] Constats `ppg-check-layout` : 72 à la calibration du 26/12, 67 au départ, 50 après (A1 1 → 0, A2 1 → 0, A3 3 → 2,
  C1 49 → 42, C2 6 → 3, D1 4 → 0, C4 0 → 0 ; B1, B3 et C6 inchangés). D1 : les quatre paragraphes de plus de 250 mots
  (`_droits_enregistrement` l. 50 et 52, `_impot_revenu` l. 44 et 404) découpés aux changements de sujet. Manifeste :
  `volume_mono_chapitre: entree` (le SMIG devient la page d'entrée du volume marché du travail ;
  `_salaire_minimum.html` redirige) et `parties_mono_volume: aplatir`. Pages de volume éducation, protection sociale et
  santé : les trois intertitres courts (« Ce que couvre ce guide », « Périmètre », « En savoir plus ») fondus en un texte
  continu. Cliquet amorcé : `lisibilite.lock.yml` (50 constats admis), contrôlé par `ppg-verify-all`.
- [ ] Reste, constats discutables : les 3 C2 et la plupart des 42 C1 portent sur des sections dont le contenu est produit
  par du code (figure, « L'état du droit », « Base législative »), que le contrôle ne compte pas comme texte ; signalé à
  core. Vrais restes : A3 (pages de présentation des volumes cotisations sociales et retraites, 40 et 52 mots en propre),
  B1 (résumé et présentation de « Fiscalité », 0,97), B3 (`_droits_enregistrement` l. 212, redite du tableau l. 104),
  C6 (`_impot_revenu`, section coloniale 10 fois la médiane).

## 2026-12-28 — GUI-30, restes (PR #164)

- [x] 50 → 46 constats : B1 (résumé de « Fiscalité » raccourci ; page de présentation récrite, elle omettait les chapitres
  enregistrement, taxe foncière et accises), B3 (tableau de l'état du droit des droits d'enregistrement réduit aux tarifs
  particuliers, renvoi au tableau de calcul pour le droit commun), C6 (section coloniale de l'IR scindée en « la capitation »
  et « l'impôt sur le revenu au budget de la colonie »), A3 cotisations sociales (paragraphe de plan avec liens). Cliquet abaissé.
- [ ] A3 retraites : fenêtre vide (présentation ≥ 80 mots mais ≤ 25 % de chapitres d'environ 290 mots comptés, le reste étant
  produit par code) ; constat passé de « trop maigre » à « trop lourd ». Même cause que les C1 : signalé à core.
- [x] Contrôles du 26/12 : bibliographies des volumes éducation, protection sociale et santé non vides (25, 32, 33 entrées) ;
  lien WEO du catalogue corrigé (`…/WEO_2026_APR_VINTAGE/+/CIV.NGDP.A`, 200, valeur 1989 = 4 302,6 Md comme le cache).
