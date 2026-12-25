# Budget local de la Côte d'Ivoire — recettes 1924 : tableau n° 3, droits constatés

Fichier : `recettes-1924-droits-constates.csv` (118 lignes, séparateur `;`). Statut : **complet** pour le tableau de recettes des vues 38 à 41 (Section I chap. I-VII, Section II chap. VIII-IX, récapitulation et total général). Les vues 42+ (relevés annexes) ne sont pas saisies (hors périmètre ; aucune observation du tableau n'y renvoie).
Source : Gallica `bpt6k14221064`, « Budget local de la Côte d'Ivoire, compte définitif 1924 », « Tableau n° 3 — Développement des recettes » : vue 38 (pp. 12-13, chap. I à II art. 3), vue 39 (pp. 14-15, chap. II art. 4 à III), vue 40 (pp. 16-17, chap. IV à VI), vue 41 (pp. 18-19, chap. VII à IX, récapitulation). Tout lu à l'image (quarts de chaque moitié de vue).

## Structure et colonnes
Double page : à gauche CHAPITRES / ARTICLES / PARAGRAPHES / DÉTAIL DES RECETTES / PRÉVISIONS BUDGÉTAIRES / DROITS constatés au profit de la colonie / RECOUVREMENTS EFFECTUÉS ; à droite MONTANT des titres restant à recouvrer / COMPARAISON DES RECETTES AVEC LES PRÉVISIONS (en plus aux recouvrements ; en moins aux recouvrements) / OBSERVATIONS.
CSV : `exercice;section;chapitre;article;paragraphe;libelle;prevu_F;droits_constates_F;recouvre_F;reste_a_recouvrer_F;en_plus_F;en_moins_F;ark;vue;page_imprimee;statut;note`. Une ligne par paragraphe, puis « TOTAL de l'article n », « TOTAL du chapitre n » ; en fin, 11 lignes `RÉCAPITULATION` (chap. 1 à 9, total Section I, total général). « » » imprimé = vide. Le « en plus / en moins » est calculé par l'imprimé sur les **recouvrements** (recouvré − prévu), pas sur les droits.
Observations imprimées : à droite, tableaux « restes à recouvrer par exercice » des chap. I (p. 13), II (p. 13), III (p. 15), IV (p. 17, tableau pivoté), I-IV (p. 19) ; ils sont reportés en note des lignes concernées. Notes (1) et (2) imprimées recopiées en note (différences Trésor/ordonnateur : 30 F art. II-3/4 ; 204 F art. III-3 ; 237,97 F art. IV-3/4/5).

Chap. I : l'imprimé donne un seul jeu de chiffres par article (accolade sur les paragraphes) : les lignes de paragraphe sont vides, les chiffres sont au total de l'article. Il en va de même de ch. III art. 1 §5-6 (une ligne « 5-6 »). Les prévus par paragraphe de `recettes-1924.csv` pour le chap. I (10.000.000 / 200.000, etc.) viennent du tableau n° 2 et n'existent pas dans le tableau n° 3.

## Totaux imprimés (francs)
| | Prévu | Droits constatés | Recouvré | Reste à recouvrer |
|---|---|---|---|---|
| Ch. I Impôts sur rôles | 11.389.100 | 13.204.090,93 | 1.257.803,50 | 11.946.287,43 |
| Ch. II Liquidations | 1.439.650 | 1.144.883,27 | 930.174,76 | 214.708,51 |
| Ch. III Exploitations industrielles | 2.056.350 | 1.169.344,12 | 1.000.215,66 | 169.128,46 |
| Ch. IV Ordres de recette | 1.353.180 | 408.950,23 | 315.093,25 | 93.856,98 |
| Ch. V Prélèvements ordinaires Caisse de réserve | — | 2.143.044,05 | 2.143.044,05 | — |
| Ch. VI Exercices antérieurs | 40.000 | 809.881,07 | 152.853,41 | 657.027,66 |
| Ch. VII Recettes d'ordre | — | 27.081,19 | — | 27.081,19 |
| **Total Section I** | 16.278.280 | **18.907.274,86** | 5.799.184,63 | 13.108.090,23 |
| Ch. IX Prélèvements exceptionnels Caisse de réserve | 500.000 | 284.024,55 | 284.024,55 | — |
| **TOTAL GÉNÉRAL** | 16.778.280 | **19.191.299,41** | **6.083.209,18** | 13.108.090,23 |

**Total général des droits constatés : 19.191.299,41 F** (Section I 18.907.274,86 + Section II 284.024,55). Les chap. I-IV (recettes de l'exercice proprement dites, hors prélèvements sur la Caisse de réserve, reports d'exercices antérieurs et recettes d'ordre) : 15.927.268,55 F de droits constatés pour 3.503.287,17 F recouvrés (1.257.803,50 + 930.174,76 + 1.000.215,66 + 315.093,25). Impôts perçus sur rôles (chap. I) : droits constatés 13.204.090,93 F, dont impôt personnel 11.723.887,50 (prévu 10.200.000, recouvré 763.472 à Bingerville, reste 10.960.415,50), patentes et licences 1.419.353,72, taxes assimilées 40.341,62, impôt foncier 20.508,09. Le recouvré imprimé de ces lignes ne concerne que Bingerville (voir `recettes-1924.md`) ; les droits constatés sont la meilleure mesure du produit fiscal 1924. Ils sont proches du « recouvrement » de 13.267.000 F du tableau n° 1 de l'exposé des motifs (écart 62.909,07 F, non expliqué dans le document lu).

## Contrôles somme = total (script, francs et centimes)
- **Articles** (somme des paragraphes = total imprimé, 6 colonnes) : OK pour tous les articles à paragraphes saisis (ch. II art. 1, 3, 4 ; ch. III art. 1, 3, 4 ; ch. IV art. 2, 3, 4 ; ch. VII art. 1 ; ch. IX). Ch. I art. 1 à 4 : paragraphes sans chiffres (accolade), contrôle impossible, total pris tel qu'imprimé.
- **Chapitres** (somme des articles = total) : prévu, droits constatés, recouvré, reste : **OK pour les 9 chapitres**.
- **Section I** : somme des chap. 1 à 7 = total imprimé pour les 4 colonnes (16.278.280 ; 18.907.274,86 ; 5.799.184,63 ; 13.108.090,23) : OK. **Total général** (Section I + chap. 9) : OK (16.778.280 ; 19.191.299,41 ; 6.083.209,18 ; 13.108.090,23).
- **Identités de ligne** (droits − recouvré = reste ; recouvré − prévu = en plus − en moins) : vérifiées sur chaque ligne de paragraphe, aucune exception.
- **Écarts signalés, non corrigés** :
  1. Chap. II, III, IV : les « en plus » et « en moins » imprimés au **total du chapitre** ne sont pas la somme des articles : ils sont nets de compensation entre articles (II : 279.183,76 / 788.659 contre 437.718,16 / 947.193,40, écart 158.534,40 des deux côtés ; III : 103.609,87 / 1.159.744,21 contre 118.046,26 / 1.174.180,60, écart 14.436,39 ; IV : 51.649,71 / 1.089.736,46 contre 72.920,85 / 1.111.007,60, écart 21.271,14). Le net (« − 509.475,24 » etc.) est cohérent. Colonne `en_plus_F`/`en_moins_F` des totaux de chapitre : à ne pas additionner.
  2. Dans la récapitulation, la colonne « en moins » des chap. 2, 3, 4 reprend le **net** (509.475,24 ; 1.056.134,34 ; 1.038.086,75), non les 788.659 etc. du détail ; mention en note.
  3. Ch. II art. 4 §1 : « en moins » imprimé **259.000** alors que prévu 250.000 − recouvré néant = 250.000 ; le total imprimé 788.659 suppose 250.000 (somme des paragraphes avec 259.000 : 797.659). Coquille d'impression probable ; saisi tel qu'imprimé, statut « incertain ».
  4. Ch. III art. 3 total reste : 1.363 ; note (2) « différence de 204 francs avec le Trésor ».

## Recoupement avec `recettes-1924.csv`
Prévu et recouvré comparés ligne à ligne (83 lignes appariées par chapitre/article/paragraphe, plus les totaux d'articles et de chapitres, plus les chap. II art. 2, IV art. 5, V, VI, IX art. 2 vérifiés à la main) : **aucune différence** de prévu ni de recouvré, y compris total général prévu 16.778.280 et recouvré 6.083.209,18. Seule différence de forme : `recettes-1924.csv` ventile le prévu du chap. I par paragraphe (10.000.000 / 200.000 ; 15.000 / 100 ; 1.000.000 / 150.000 ; 20.000 / 4.000) ; le tableau n° 3 ne l'imprime qu'au total de l'article (les totaux concordent).

## Doutes
- Ch. II art. 4 §1 (« en moins » 259.000 ; voir ci-dessus) : seule ligne « incertain ».
- Ch. III art. 4 §2 : le recouvré s'imprime « - 600 » (tiret probablement une tache) ; lu 600 (droits = recouvré, reste néant, cohérent avec le « en plus » 100).
- Tableaux pivotés de la p. 17 (restes ch. IV par exercice) : lus aux seuls totaux de la colonne (somme des exercices = 93.856,98 : OK) ; le détail par article n'est pas ressaisi.
- Ch. VII art. 1 §3 « Agences spéciales » : 27.081,19 de droits constatés, aucun recouvré (restes) ; sens exact non précisé dans le tableau.

## Reports / lacunes
- Observations imprimées reprises en note, non saisies en tableau structuré : restes à recouvrer par exercice (ch. I à IV et tableau récapitulatif p. 19 : total 12.423.981,38 ; ch. I 11.946.287,43 / II 214.708,51 / III 169.128,46 / IV 93.856,98 ; ex. 1924 : 12.066.420,85, ex. 1923 : 319.289,75 ; lignes ex. 1915 à 1922 lues, non ressaisies). À ressaisir si l'on veut l'ancienneté des restes.
- Vues 42+ (relevés annexes) non dépouillées.
- Écart de 62.909,07 F entre droits constatés du ch. I (13.204.090,93) et recouvrement tableau n° 1 de l'exposé (13.267.000) non élucidé.
