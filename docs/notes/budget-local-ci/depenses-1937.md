# Dépenses du budget local de Côte d'Ivoire, exercice 1937 (compte définitif)

Source : `bpt6k1189428v` (Gallica, volume 1937-1940), lu à l'image. Fichier : `depenses-1937.csv`. Montants en francs, valeurs lues, non calculées.

**Statut : partiel. Saisis : chapitres Ier à IV (vues 96 à 100, p. 98 à 107). Point d'arrêt : fin du chapitre IV (vue 100, p. 106). Le chapitre V commence en bas de la p. 106 et n'est pas saisi.**

## Localisation (vérifiée par `gallica_openapi.py vues` + lecture d'image)
- Vue 93 (p. 94) : récapitulation finale des recettes. Vue 94 (p. 96) : page blanche (verso, transparence de la récapitulation). **Vue 95 (p. 97) : page de titre « DÉVELOPPEMENT DES DÉPENSES », « Tableau n° 5 »** (OCR : « TABLEAU N°5 »).
- **Tableau n° 5 : vues 95 à 127** (p. 97 à ≈ p. 160 ; la vue 128, p. 161, porte « Tableau n° 6 », vue 130 p. 163 « Tableau n° 7 », vue 132 « Tableau n° 8 »). Début de la 1re section « Dépenses ordinaires » : vue 96. Fin non lue à l'image : la section III « Dépenses extraordinaires » commence vue 123 (p. 152, chap. XX, d'après l'OCR des titres) et une récapitulation par section figure vue 126 (p. 158).
- **Chaque vue est une double page** (page de gauche : nomenclature et crédits/mandats/paiements ; page de droite : effectués, différences, observations). Les numéros du manifeste (98, 100, 102…) sont ceux de la page de gauche ; vue 96 = p. 98-99, vue 97 = p. 100-101.
- Chapitres, **vérifiés à l'image** pour I à V (section « Ire Section. — Dépenses ordinaires ») : **I Dettes exigibles** (vue 96, p. 98) ; **II Gouvernement (Dépenses de Personnel)** (début p. 98 en bas, fin vue 97, p. 100) ; **III Gouvernement (Dépenses de Matériel)** (vue 97, p. 100 → vue 98, p. 102) ; **IV Services d'Administration générale (Personnel)** (vue 98, p. 102 → vue 100, p. 106) ; **V Services d'Administration générale (Matériel)** (début vue 100, p. 106, avec art. 1er Secrétaire général et art. 2 Bureaux du Gouvernement ; **non saisi**, continue vue 101). Les numéros de la note initiale étaient justes pour I à V ; le chapitre IV est sur les vues 98-100 (la note disait « vue 98 »), le V débute vue 100.
- Chapitres suivants (OCR des titres, non confirmés) : VIII (vue 106) ; IX Dépenses des Exploitations (vue 108) ; XI Travaux publics (vue 112) ; XII et XIII Services d'intérêt social (vues 113-115) ; XIV Dépenses diverses (Personnel) (vue 119) ; sect. III extraordinaires, chap. XX (vue 123).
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

## Reste à faire
Chapitre V « Services d'Administration générale (Matériel) » à saisir en entier, **à partir de la vue 100 (p. 106-107, art. 1er et art. 2 visibles : ne pas les resaisir à moitié ; le chapitre continue vue 101, p. 108-109)**, puis chapitres VI et suivants jusqu'au XX (vues 101-127), totaux par section et récapitulation (vue ≈ 126-127), puis rapprochement avec le récapitulatif recettes/dépenses du Tableau n° 2 (vue 81, p. 74, colonne dépenses non saisie). Total chapitres I à IV : crédits 367.000 + 880.000 + 677.000 + 19.501.000 = 21.425.000 ; mandats 316.191,69 + 859.677,77 + 675.602,45 + 18.705.343,31 = 20.556.815,22 (sommes de contrôle de ce sondage, non imprimées). Format à reprendre tel quel ; une vue = deux pages ; zoomer en régions (`image ... 3400 8,17,42,24` pour les lignes de chiffres de gauche, `50,14,50,32` à 3000 px pour la droite).
