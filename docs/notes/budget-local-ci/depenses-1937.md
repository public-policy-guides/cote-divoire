# Dépenses du budget local de Côte d'Ivoire, exercice 1937 (compte définitif)

Source : `bpt6k1189428v` (Gallica, volume 1937-1940), lu à l'image. Fichier : `depenses-1937.csv`. Montants en francs, valeurs lues, non calculées.

**Statut : partiel. Saisis : chapitres Ier à VIII (vues 96 à 107, p. 98 à 121). Point d'arrêt : fin du chapitre VIII (vue 107, p. 120-121, total de chapitre et « Arrêté local n° 177 F. 1 du 14 juin 1937 »). Le chapitre IX commence en tête de la vue 108 (p. 122-123) et n'est pas saisi.**

## Localisation (vérifiée par `gallica_openapi.py vues` + lecture d'image)
- Vue 93 (p. 94) : récapitulation finale des recettes. Vue 94 (p. 96) : page blanche (verso, transparence de la récapitulation). **Vue 95 (p. 97) : page de titre « DÉVELOPPEMENT DES DÉPENSES », « Tableau n° 5 »** (OCR : « TABLEAU N°5 »).
- **Tableau n° 5 : vues 95 à 127** (p. 97 à ≈ p. 160 ; la vue 128, p. 161, porte « Tableau n° 6 », vue 130 p. 163 « Tableau n° 7 », vue 132 « Tableau n° 8 »). Début de la 1re section « Dépenses ordinaires » : vue 96. Fin non lue à l'image : la section III « Dépenses extraordinaires » commence vue 123 (p. 152, chap. XX, d'après l'OCR des titres) et une récapitulation par section figure vue 126 (p. 158).
- **Chaque vue est une double page** (page de gauche : nomenclature et crédits/mandats/paiements ; page de droite : effectués, différences, observations). Les numéros du manifeste (98, 100, 102…) sont ceux de la page de gauche ; vue 96 = p. 98-99, vue 97 = p. 100-101.
- Chapitres, **vérifiés à l'image** pour I à V (section « Ire Section. — Dépenses ordinaires ») : **I Dettes exigibles** (vue 96, p. 98) ; **II Gouvernement (Dépenses de Personnel)** (début p. 98 en bas, fin vue 97, p. 100) ; **III Gouvernement (Dépenses de Matériel)** (vue 97, p. 100 → vue 98, p. 102) ; **IV Services d'Administration générale (Personnel)** (vue 98, p. 102 → vue 100, p. 106) ; **V Services d'Administration générale (Matériel)** (vue 100, p. 106 → vue 102, p. 110-111, saisi le 2026-12-23). Les numéros de la note initiale étaient justes pour I à V ; le chapitre IV est sur les vues 98-100 (la note disait « vue 98 »), le V débute vue 100.
- Chapitres VI à VIII **vérifiés à l'image** (2026-12-23) : **VI Services financiers (Personnel)** (vue 103, p. 112-113) ; **VII Services financiers (Matériel)** (vue 104, p. 114 → vue 105, p. 116-117) ; **VIII Dépenses des Exploitations industrielles (Personnel)** (vue 106, p. 118 → vue 107, p. 120-121). L'OCR des titres ne se retrouve donc pas : le « IX Dépenses des Exploitations » vu à la vue 108 par l'OCR est probablement le IX « (Matériel) » (transparence lisible au verso de la vue 107 : « Chapitre IX. — Dépenses des Exploitations industrielles… ») ; à vérifier à l'image.
- Chapitres suivants (OCR des titres, non confirmés) : XI Travaux publics (vue 112) ; XII et XIII Services d'intérêt social (vues 113-115) ; XIV Dépenses diverses (Personnel) (vue 119) ; sect. III extraordinaires, chap. XX (vue 123).
- Vues 96 à 100 : une vue = p. gauche (98, 100, 102, 104, 106) + p. droite (99, 101, 103, 105, 107). Pagination imprimée : « COMPTE DÉFINITIF 1937 » à gauche, « BUDGET LOCAL DE LA COTE D'IVOIRE » à droite ; le chapitre Ier est précédé de l'intitulé « Ire SECTION. — DÉPENSES ORDINAIRES » (vue 96, p. 98).

## Structure des colonnes (lue à l'image)
Nomenclature des dépenses (n° de paragraphe à gauche) ; « CRÉDITS résultant du budget primitif et d'actes postérieurs » ; « MANDATS émis » ; « PAIEMENTS rubrique » (renseigné seulement pour certaines lignes de détail) ; « EFFECTUÉS PAR article » ; « EFFECTUÉS PAR chapitre » ; « DIFFÉRENCES entre les prévisions budgétaires rectifiées et les paiements effectués : en plus / en moins » ; « OBSERVATIONS » (références d'arrêtés, ex. « Arrêté local n° 177 v. 1 du 14 juin 1937 » en regard du chapitre II). Chaque chapitre se termine par une « Récapitulation » par article, un total de chapitre et une ligne « Différence en moins / Crédit sans emploi ». Montants au centime ; « » » = néant.
Colonnes du CSV : `credits_F`, `mandats_emis_F`, `paiements_rubrique_F`, `effectues_article_F`, `effectues_chapitre_F`, `difference_en_plus_F`, `difference_en_moins_F`, plus `section;chapitre;article;paragraphe`.

## Contrôles chapitre Ier
- Crédits : 59 276 + 207 000 + 100 724 = 367 000 ✓. Art. 2 : 200 000 + 7 000 = 207 000 ✓.
- Mandats : 59 275,19 + 204 052,60 + 52 863,90 = **316 191,69** ✓ avec la colonne mandats. Art. 2 : 626 + 198 230,60 + 5 196 = 204 052,60 ✓.
- Différences en moins : 0,81 + 2 947,40 + 47 860,10 = 50 808,31 ✓ ; 367 000 − 316 191,69 = 50 808,31 ✓.
- **Écart** : la colonne « effectués par chapitre » imprime 316.691,69 (relu à 2200 px), soit 500 F de plus que 316 191,69 : coquille d'impression probable ou chiffre mal lu ; signalé, non corrigé (valeur 316191.69 utilisée pour les mandats, 316691.69 en colonne chapitre).

## Sondage du 2026-12-22 (suite) : chapitres II à IV (vues 96 bas à 100), lu à l'image
Méthode : double page découpée en deux moitiés à 2600 px, puis zoom à 3400 px sur les lignes de chiffres (crédits / mandats / paiements) et à 3000 px sur les colonnes de droite (effectués, différences, observations). Valeurs recopiées telles qu'imprimées ; 73 lignes ajoutées en fin de `depenses-1937.csv` (articles, paragraphes de détail, totaux d'article, totaux de chapitre). Convention des lignes : pour un article à paragraphes, les lignes de paragraphe portent `mandats_emis_F` et `paiements_rubrique_F` ; la ligne « TOTAL de l'article n » porte crédits, mandats, `effectues_article_F` et les différences en plus / en moins ; pour un article sans paragraphe, la ligne unique porte `effectues_article_F` ; le « TOTAL du chapitre » porte `effectues_chapitre_F`. Les différences « nettes » imprimées sous les totaux (« — 189 07 », « + 213.539 58 », « En plus aux paiements ») sont reportées dans la colonne note.

### Contrôles somme = total (tous refaits par script sur les valeurs saisies)
- **Chapitre II** : crédits 205.500 + 561.000 + 22.000 + 73.000 + 18.500 = **880.000** ✓ ; mandats (récapitulation) = **859.677,77** ✓ ; en plus 3.812 + 34.972,46 = 38.784,46 ✓ ; en moins 1.166,70 + 39.964,49 + 17.975,50 = 59.106,69 ✓ ; net 20.322,23 ✓.
- **Chapitre III** : crédits 360.000 + 241.400 + 64.780 + 3.800 + 7.020 = **677.000** ✓ ; mandats = **675.602,45** ✓ ; crédit sans emploi 1.397,55 ✓. Art. 1er : somme des 9 lignes ✓ à 360.000 / 359.810,93 / 561,27 / 750,34 (condition : crédit du § 5 = 4.100, voir doutes). Art. 2, 3, 4 ✓.
- **Chapitre IV** : crédits des 11 articles = **19.501.000** ✓ ; mandats = **18.705.343,31** ✓ ; les colonnes « différences » du total sont les sommes des **différences nettes par article** (en plus : 266.808,63 + 213.539,58 + 67.557,17 = 547.905,38 ✓ ; en moins : les huit autres = 1.343.562,07 ✓) ; net 795.656,69 = 19.501.000 − 18.705.343,31 ✓. Art. 2, 3, 4, 5, 6, 7, 8, 9, 10 : crédits, mandats, en plus et en moins de chaque article = somme des paragraphes ✓.
- **Aucun écart** de somme à signaler sur ces trois chapitres. Deux points d'impression/lecture : (1) chap. II art. 4 « effectués par article » imprimé 33.031,51 alors que mandats et récapitulation donnent 33.035,51 (écart de 4 F, statut `incertain`, valeur imprimée conservée) ; (2) chap. III art. 1er § 5, crédit lu « 4.100 » (glyphe ambigu 1/4) retenu par cohérence (statut `incertain`).
- Note de lecture : la colonne « paiements rubrique » n'est renseignée que pour les lignes de paragraphe (égale aux mandats) ; le chapitre IV art. 4 § 3 (indemnités aux membres des conseils des notables : 20.000 de crédit, mandats « » ») est entièrement non employé.

### Observations (colonne de droite)
Seules les lignes de total de chapitre portent une mention : « Arrêté local n° 177 F. 1 du 14 juin 1937 » (chap. II, III, IV) ; chap. III : en plus « Arrêté local n° 204 F. 1 du 27 mai 1938 ». Le texte de l'arrêté n'est pas dans le corpus examiné.

### Dépassements notables (lus, pour le chapitre IV)
Art. 4 « Administration indigène » : mandats 3.124.808,63 contre 2.858.000 de crédit (+ 266.808,63) ; art. 9 « Gardes de cercle » 4.135.539,58 contre 3.922.000 (+ 213.539,58) ; art. 10 « Personnel de relève » 1.862.557,17 contre 1.795.000 (+ 67.557,17). Sous-emploi : art. 3 « Administration française » 6.541.669,47 / 6.951.000 ; § 5 « Equipes de recensement » 1.266 / 154.000.

### Anomalie de format préexistante (CSV)
Les lignes du chapitre Ier (lignes 2 et 9 du fichier) contiennent des « ; » non protégés dans la colonne note (23 et 20 champs au lieu de 18) ; non corrigé (consigne : n'éditer que la fin du fichier). À normaliser (guillemets) avant lecture automatique. Les 73 lignes ajoutées ont toutes 18 champs.

## Sondage du 2026-12-23 : chapitres V à VIII (vues 100 bas à 107), lu à l'image
Méthode identique (quatre quarts de vue à 3000 px : haut/bas × gauche/droite ; la résolution native de la vue est ≈ 3000 px de large, donc inutile de zoomer plus : les glyphes 1/4, 3/5/6 restent parfois ambigus). 200 lignes ajoutées en fin de `depenses-1937.csv` (282 lignes au total, **toutes à 18 champs**, vérifié) selon les mêmes conventions (lignes de paragraphe, « TOTAL de l'article n », total de chapitre avec récapitulation par article en note ; article sans paragraphe = ligne unique). Colonne « paiements rubrique » laissée vide quand elle est imprimée « » » (ch. V art. 10 ; ch. VI art. 4, 5, 8 etc. : colonne non renseignée pour les articles sans paragraphes).

### Pages
Ch. V : vue 100 (p. 106-107, art. 1er et 2), vue 101 (p. 108-109, art. 3 à 6), vue 102 (p. 110-111, art. 7 à 12 + total) ; ch. VI : vue 103 (p. 112-113) ; ch. VII : vue 104 (p. 114-115, art. 1 à 3), vue 105 (p. 116-117, art. 4 à 7 + total) ; ch. VIII : vue 106 (p. 118-119, art. 1 à 7), vue 107 (p. 120-121, art. 8 à 13 + total). Les pages de gauche portent « COMPTE DÉFINITIF 1937 », celles de droite « BUDGET LOCAL DE LA COTE D'IVOIRE ».

### Totaux de chapitre (lus)
| Chap. | Crédits | Mandats = effectués | En plus | En moins | Net (imprimé) |
|---|---|---|---|---|---|
| V Services d'Adm. générale (Matériel) | 5.023.500 | 4.988.568,02 | 528.556,35 | 563.488,33 | − 34.931,98 (crédit sans emploi) |
| VI Services financiers (Personnel) | 4.138.000 | 3.427.391,93 | 127.286,92 | 837.894,99 | − 710.608,07 |
| VII Services financiers (Matériel) | 2.144.500 | 1.918.036,48 | 198.814 | 425.277,52 | − 226.463,52 |
| VIII Exploitations industrielles (Personnel) | 10.569.000 | 10.422.650,44 | 523.702,61 | 670.052,17 | − 146.349,56 |
Sommes de contrôle de ce sondage (V à VIII) : crédits 21.875.000 ; mandats 20.756.646,87 (non imprimées). Avec I à IV (21.425.000 / 20.556.815,22) : crédits I à VIII 43.300.000 ; mandats 41.313.462,09 (sommes de contrôle).

### Contrôles somme = total (par script, sur les valeurs saisies)
- **Chapitres V à VIII** : pour chaque article à paragraphes, crédits, mandats, en plus, en moins = sommes des lignes ✓ (après les corrections d'ambiguïté ci-dessous) ; crédits et mandats du chapitre = somme des articles de la récapitulation ✓ ; colonnes différences du total = sommes des différences **nettes par article** (convention du chap. IV) ✓ pour les quatre chapitres ; net = crédits − mandats ✓ (34.931,98 ; 710.608,07 ; 226.463,52 ; 146.349,56).
- **Aucun écart de somme non expliqué.**

### Lectures ambiguës (statut `incertain`, valeur retenue = celle qui rend les totaux imprimés exacts ; à revérifier sur un autre exemplaire/scan)
- Ch. V art. 6 § 1 : différence en moins lue « 235.490 05 », retenue 235.390,05 (= 810.000 − 574.609,95 ; total imprimé 242.324,30).
- Ch. V art. 7 § 3 : crédit illisible, 15.000 déduit (total 17.000 et en moins 8.545,20).
- Ch. V total : mandats « 1.988.568 02 » à gauche, 4.988.568,02 en colonne chapitre ; retenu 4.988.568,02 (crédits − effectués = crédit sans emploi imprimé 34.931,98).
- Ch. VII art. 1 § 3 : en plus lue 13.721,15, retenue 13.724,15 ; art. 2 § 2 : en moins lue 52.131,54, retenue 52.231,54 ; art. 2 total en plus lu 51.148,95, retenu 54.148,95 ; art. 3 § 3 : en moins lue 109,50, retenue 109,56 ; art. 4 § 5 : en moins lue 378,61, retenue 378 ; art. 4 § 11 : en plus lue 5.831,33, retenue 5.831,23 ; art. 5 § 8 : crédit lu 12.000, retenu 42.000.
- Ch. VIII art. 4 Imprimerie : crédit lu 194.000, retenu 494.000 (différence en plus imprimée 60.190,02 ; total chapitre 10.569.000).
Chaque retenue est justifiée dans la note de la ligne concernée. Les ambiguïtés non levées par un total imprimé n'ont pas été rencontrées.

### Observations (colonne de droite)
Seuls les totaux de chapitre portent une mention : « Arrêté local n° 177 F. 1 du 14 juin 1937 » (ch. V, VI, VII, VIII) ; ch. VII, en plus : « Arrêté local n° 469 F. 1 du 19 novembre 1937 ». Textes des arrêtés absents du corpus examiné.

### Faits de lecture notables
Ch. V art. 3 « Circonscriptions administratives » : 2.282.022,43 contre 2.033.000 (+ 249.022,43), dont § 9 Moyens de transport 1.581.348,45 / 1.346.000 ; art. 11 « Magasins » (rachat du stock du Dépôt des gardes de cercle) : 731.287 contre 550.000 (+ 181.287). Ch. VI art. 6 Remises et primes diverses : 188.153,04 contre 728.000 (§ 1 Contributions directes : 77.642,90 / 635.800). Ch. VII art. 6 : remboursements de droits et taxes indûment perçues 744.070,35 / 520.000. Ch. VIII art. 5 Travaux publics (Arrondissement) : 2.445.893,59 / 2.073.000 ; art. 12 Personnel de relève : 997.892,36 / 1.110.000.

## Reste à faire
Chapitre IX (vue 108, p. 122-123 : à vérifier à l'image, probablement « Dépenses des Exploitations industrielles (Matériel) »), puis chapitres suivants jusqu'au XX (vues 108-127) : X ? XI Travaux publics (OCR vue 112), XII-XIII Services d'intérêt social (vues 113-115), XIV Dépenses diverses (Personnel) (vue 119), sect. III extraordinaires chap. XX (vue 123) ; totaux par section et récapitulation (vue ≈ 126-127) ; rapprochement avec le Tableau n° 2 (vue 81, p. 74, colonne dépenses non saisie). Revérifier les 11 lectures `incertain` ci-dessus sur un second scan si disponible. Format à reprendre tel quel ; une vue = deux pages ; quarts de vue à 3000 px (`image <ark> <vue> 3000 0,0,50,50 | 0,48,50,50 | 50,0,50,50 | 50,48,50,50`). Total chapitres I à VIII (contrôle) : crédits 43.300.000 ; mandats 41.313.462,09.
