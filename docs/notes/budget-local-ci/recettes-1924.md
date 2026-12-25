# Budget local de la Côte d'Ivoire — recettes, compte définitif 1924 (proxy de 1925, absent)

Fichier : `recettes-1924.csv` (100 lignes, séparateur `;`). Statut : **complet** pour le tableau détaillé ; 1922 et 1923 ignorés.
Source : Gallica `bpt6k14221064` (103 vues), « Budget local de la Côte d'Ivoire, compte définitif 1924 » ; arrêté provisoirement en Conseil d'administration le 10 nov. 1925, approuvé par la Commission permanente du Conseil de gouvernement le 28 nov. 1925 (vue 35, p. 9).

## Structure
- **Tableau détaillé** « Compte définitif 1924 — Recettes », pp. 2, 4, 6, 8 (moitiés gauches des vues 32, 33, 34, 35 ; les pages paires de dépenses sont à droite). Colonnes imprimées : « Nature des produits par chapitre » / « Prévisions budgétaires » / « Recouvrements effectués » / « Observations » (vide). Chapitres I-VII section I Recettes ordinaires ; VIII-IX section II Recettes extraordinaires. Lecture à l'image.
- **Exposé des motifs** (vues 15, 17-23, pp. XI-XIX) : tableau n° 1 (recouvrements par chapitre 1922-24) et « Examen détaillé » par article (prévisions / recettes réalisées / en plus-en moins).
- `montant_recouvre_F` = « Recouvrements effectués » du tableau détaillé. `montant_prevu_F` = « Prévisions budgétaires ». « » » imprimé = vide dans le CSV (« Mémoire » noté en note).
- Le recouvré imprimé du ch. I art. 1 (impôt personnel, 763.472) n'existe qu'au total de l'article (pas par paragraphe) ; idem ch. I art. 2-4.

## Point d'attention majeur : couverture du recouvré
L'exposé (vue 15, p. XI ; vue 17, p. XIII) dit que les recettes **constatées au Trésor à Bingerville** ne sont « qu'une faible partie des opérations » ; les opérations des agences spéciales, de Bassam, d'Abidjan et des comptables intermédiaires n'ont pas été régularisées. Le total 6.083.209,18 F est donc **très inférieur** aux recouvrements réels (tableau n° 1 : **20.913.000 F** ; impôts sur rôles 13.267.000). L'impôt personnel « recouvré » 763.472 F n'est pas la recette réelle (exposé : 11.723.887,50 F, restes 1922 inclus). **Ne pas utiliser le recouvré par article comme niveau de recette ; seul le tableau n° 1 (arrondi) donne l'ordre de grandeur.** Les chiffres du tableau n° 1 sont repris en dernière ligne du CSV (non comparables au total détaillé). Chap. V (prélèvement caisse de réserve, 2.143.044,05) = comblement du déficit de non-régularisation (exposé vue 22).

## Contrôles somme = total (tous OK)
| Contrôle | Calcul | Imprimé |
|---|---|---|
| Ch. 1 recouvré | 763.472 + 492.631,50 + 1.700 | 1.257.803,50 ✓ |
| Ch. 1 prévu | 10.200.000 + 15.100 + 1.150.000 + 24.000 | 11.389.100 ✓ |
| Art. 3 Domaine | 244.529,81 + 192.124,90 + 25,60 + 5.804,50 | 442.484,81 ✓ |
| Ch. 2 | 191.373,32 + 239.725,63 + 442.484,81 + 56.591 | 930.174,76 ✓ ; prévu 1.439.650 ✓ |
| Ch. 3 | 603.609,87 + 13.963,50 + 27.618,54 + 355.023,75 | 1.000.215,66 ✓ ; prévu 2.056.350 ✓ |
| Ch. 4 | 4.370,50 + 220.804,11 + 69.393,04 + 20.525,60 | 315.093,25 ✓ ; prévu 1.353.180 ✓ |
| Total général | 1.257.803,50 + 930.174,76 + 1.000.215,66 + 315.093,25 + 2.143.044,05 + 152.853,41 + 284.024,55 | 6.083.209,18 ✓ ; prévu 16.778.280 ✓ |
| Tableau n° 1 | 13.267+2.669+2.727+2.098+152 (milliers) | 20.913 ✓ |
Sommes par paragraphe recalculées et égales au total d'article : Domaine, Postes (603.609,87), Usines (27.618,54), Revenus de la Colonie (220.804,11), Produits divers (69.393,04).

## Doutes
- Ch. III art. 1, §5-6 : une seule paire de chiffres, accolade imprimée (mandats d'articles d'argent + mandats poste locaux) ; saisie en une ligne.
- Ch. II art. 3 §1 à §6 et Ch. IV art. 4 : lisibles, aucun doute de chiffre .
- Ch. IV art. 4 §3 : recouvré 1.009,20 au tableau détaillé, mais 1.033,75 dans l'exposé (vue 21, p. XVII : « amendes et frais de justice des juridictions françaises » hors Bingerville) — grandeurs différentes (hors chef-lieu), non un écart.
- Exposé vue 17 : art. 4 « taxes assimilées », prévu 24.000 / recouvré 1.700 identiques au tableau.
- Le recouvré du ch. I est absent par paragraphe : pas de ventilation impôt personnel / prestations.

## Reports / lacunes (backlog)
- Les « situations annexes » (« tableaux ci-annexés » des opérations restant à imputer, par chapitre) permettraient de reconstituer les recouvrements hors Bingerville par article : non dépouillées (vues 36-103, notamment 38-54 pp. 12-32, 57-65 pp. 36-52, 68-88 pp. 56-76 : à vérifier ce qu'elles contiennent). Seules les grandeurs de l'exposé citées en note sont lues.
- Aucun exercice 1925 en ligne (BnF : 1923-24 puis 1928).
- Pas de déflateur ni de reconstruction de total « réel » : les 20.913.000 F de l'exposé sont une estimation de l'ordonnateur, à contrôler par les annexes.


## Droits constatés (ajout 2026-12-25)
Le « Tableau n° 3 » (vues 38-41) porte en plus les **droits constatés** et les restes à recouvrer : saisis dans `recettes-1924-droits-constates.csv` (+ `.md`). Total général : droits constatés **19.191.299,41 F** (section I 18.907.274,86 ; section II 284.024,55), recouvré 6.083.209,18 (identique au présent fichier), reste à recouvrer 13.108.090,23. Somme des chapitres = total de section vérifiée (2026-12-25). La vraie mesure du produit fiscal 1924 est donc les droits constatés (impôt personnel : 11,7 MF constatés contre 0,76 MF recouvré à Bingerville).
