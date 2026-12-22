# Recettes du budget local de Côte d'Ivoire, exercice 1937 (compte définitif)

Source : `bpt6k1189428v` (Gallica, volume 1937-1940), compte définitif 1937, lu à l'image. Fichier : `recettes-1937.csv`. Montants en francs (F), valeurs lues, non calculées.

**Statut : récapitulatif complet ; détail limité au chapitre Ier (impôts perçus sur rôles). Détail des chapitres II à XI non saisi (partiel).**

## Structure et colonnes
- **Récapitulatif par chapitre** : vue 81, p. 74 (Tableau n° 2, « Situation définitive des recettes et des dépenses de l'exercice 1937 »). Colonnes : « PRÉVISIONS budgétaires » ; « RECOUVREMENTS effectués » ; « Observations » (vide). Chapitres 1 à 11 en trois sections (I ordinaires 1-7, II communes 8, III extraordinaires 9-11).
- **Détail du chapitre Ier** : vue 87, p. 82 (Tableau n° 4 « Développement des recettes », page de gauche) : « PRÉVISIONS budgétaires » ; « DROITS acquis à la colonie » (recopiés dans la note) ; « RECOUVREMENTS effectués » → `montant_recouvre_F`. Page de droite (p. 83) : restes à recouvrer, plus/moins-values, observations (non saisie, sauf lecture d'orientation).
- Les lignes « Dégrèvements » (n° bis) sont imprimées en colonne recouvrements avec un montant positif ; **elles s'additionnent aux lignes principales** pour retrouver le total d'article (voir contrôles). Prévisions : « » » imprimé = vide dans le CSV.
- Prévisions du chapitre Ier : 46 575 000 au récapitulatif (budget) ; 49 125 000 au détail (« prévisions totales », 2 550 000 de prévisions supplémentaires incluses, cf. vue 27 p. 15).

## Contrôles somme = total
- Recouvrements, chap. 1-6 : 53 013 506,60 + 38 236 353,40 + 6 075 730,61 + 7 120 638,53 + 278 972,49 = **104 725 201,63** = total imprimé ✓ (aussi p. 15, vue 27).
- Prévisions chap. 1-6 : 83 467 000 ✓ ; section III : 4 718 817,66 + 13 713 797,10 + 450 000 = **18 882 614,76** ✓ ; général 104 725 201,63 + 18 882 614,76 = **123 607 816,39** ✓ ; prévisions 83 467 000 + 200 000 + 13 690 000 = 97 357 000 ✓.
- Article 1er (rôles) : somme des 8 lignes lues = 43 496 118,11 contre total imprimé 43 496 118,10 : **écart 0,01** (lecture d'un chiffre à revérifier, probablement un centime d'une ligne ; total imprimé retenu).
- Art. 3 : ✓ (4 103 066,10) ; art. 4 : ✓ (5 176 910,60) ; art. 5 : 6 296,15 + 17,80 = 6 313,95 ✓ ; chap. Ier : 43 496 118,10 + 231 097,85 + 4 103 066,10 + 5 176 910,60 + 6 313,95 = 53 013 506,60 ✓. Droits acquis : totaux d'articles ✓ (44 153 817,95 ; 4 459 233,48 ; 4 097 801,35).
- Recoupement : impôt sur le revenu 622 248,61 (prévu 450 000, droits 905 902,25) = valeur déjà lue au dossier, confirmée.

## Doutes
- Écart de 0,01 F art. 1er ci-dessus.
- Sens des « Dégrèvements » dans la colonne recouvrements (additionnés dans les totaux) : à lire avec l'observation p. 83 (non saisie).
- Les recettes « propres à l'exercice » diffèrent du total des recouvrements (restes antérieurs inclus) : voir vue 27-28 (p. 15-16).
- Chapitres 2 à 4 et sections II-III : seuls les totaux de chapitre sont saisis ; détail en vues 88-95 (p. 84 s.), à faire.

## Sondage à l'image (2026-12-22)

- Vue 81 (p. 74), relue à 1600 px : les 16 valeurs du récapitulatif (prévisions et recouvrements, chap. 1-11, totaux 104.725.201,63 / 18.882.614,76 / 123.607.816,39) concordent avec le CSV. Vue 87 (p. 82, détail du chap. Ier) relue à l'image le 2026-12-22 (1600 px, art. 1er zoomé à 1800 px) : prévisions, droits acquis et recouvrements de l'art. 1er concordent avec le CSV ; totaux des art. 3 (4.103.066,10), 4 (5.176.910,60) et du chapitre Ier (49.125.000 / 53.013.506,60) aussi. Contrôle : somme des §§ de l'art. 1er = 43.496.118,11 contre 43.496.118,10 imprimé (arrondi).
