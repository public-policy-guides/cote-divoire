# Note pour CEQ — barèmes 2021 des programmes du module s15 de l'EHCVM 2021 (Côte d'Ivoire)

> **Note de travail pour la microsimulation d'incidence (méthode CEQ), hors guide.** Elle contient des
> calculs (quotients, annualisations, effectifs dérivés) que le guide ne publie pas : le guide ne porte
> que les dispositifs et les chiffres publiés, attribués à leur source (décision du 2026-12-21). Chaque
> calcul ci-dessous énonce sa méthode.

Synthèse du 2026-12-21. L'EHCVM 2021 dit quels ménages ont reçu chaque programme, pas le montant : voici
la valeur à imputer, sa source et son degré de preuve.
Détail, extraits et pages : `docs/notes/recherche-2021/{sante,education,transferts}.md`. Dispositifs :
`dispositifs/*.yml` (étapes 2020-2021 ajoutées le 2026-12-21). Pièces téléchargées : textes de
`sources/textes-officiels.yml` au corpus JO (`${POLICY_GUIDES_SOURCES}/cote-divoire/corpus/official-gazettes/<année>/`,
`provenance.csv`) ; autres pièces dans `${POLICY_GUIDES_SOURCES}/cote-divoire/corpus/national-sources/<producteur>/`
(`capture.txt`).

Rangs de source : 1 texte juridique ; 2 document budgétaire ou administratif ivoirien ; 3 document de
bailleur ; 4 presse. « Lu » = chiffre lu dans la pièce. « Calculé » = quotient de deux chiffres lus.

## Valeurs à imputer

| # | Programme s15 | Valeur 2021 proposée | Unité | Preuve | Dispositif |
|---|---|---|---|---|---|
| 1 | Dons de céréales / nourriture | PAM : 0,54 USD/personne/jour × 90 jours (prévu) ; urgence 2020 : 90 USD/ménage | personne ou ménage | rang 3, barème prévu, application 2021 non établie ; **exécuté 2021** (PAM, *2021 Annual Country Report*, « assisted a total of 29,758 beneficiaries with USD 502,525 through cash-based transfers, and 654 mt of food ») : déplacés de 2020, inondés, COVID-19 (5 016 pers., 97 778 USD), personnes vivant avec le VIH (46 493 USD) ; vivres (riz, haricots, huile) de janvier à mars ; aucune ration ni valeur par personne publiée | — (note transferts § d) |
| 2 | Nourriture à l'école (cantines) | ≈ 3 500 FCFA/élève/an (part du Trésor : 3 166 500 000 / 899 401) ; PAM ≈ 39,5 USD/élève/an | élève bénéficiaire | rang 2-3, **calculé** (crédit programmé, pas exécuté) | `gratuite-education-primaire` |
| 3 | Nourriture contre travail | **0 en 2021** : activité inactive (PAM, *2021 Annual Country Report* : « did not allow WFP to implement Food Assistance for Assets (FFA) activities and thus no cash nor food was distributed ») ; barème prévu 0,54 USD/personne/jour × 66 jours non appliqué | personne | rang 3, lu | — |
| 4 | Supplément nutritionnel | **indécidable** : aucun barème ni valeur unitaire publiés (crédit 2021 du projet nutrition : 9,5 Mds FCFA, tout le projet). PAM 2021 : 7 t de « LNS » distribuées, aliment supplémentaire prêt à l'emploi 0 sur 29 t prévues, sans bénéficiaires rattachés (tableau des denrées). Services publics gratuits sans valeur unitaire (RAP 2021, santé) : vitamine A et déparasitage, 5 759 827 puis 5 793 633 enfants de 6-59 mois (p. 731) ; malnutrition aiguë sévère, 40 080 enfants (p. 714 ; 40 800 p. 736, incohérence interne) | — | rang 2-3, lu (effectifs) ; valeur non publiée | — |
| 5 | HIMO | 2 500 FCFA/jour, ≈ 55 000 FCFA/mois, 6 mois (≈ 330 000 FCFA par participant) | participant | rang 2-3 lu jusqu'à fin 2020 et en 2023 ; **barème 2021 non lu** ; 2021 : 5 977 jeunes, 572 701 939 FCFA (AEJ, RAP 2021 p. 1283), soit ≈ 95 800 FCFA par jeune (**calculé** ; contrats à cheval sur deux années possibles) | `travaux-himo` |
| 6 | Transferts en cash du gouvernement/ONG | 36 000 FCFA/trimestre, 144 000 FCFA/an (+ 72 000 FCFA de sortie en fin de cycle) | ménage | rang 2-3, lu | `filets-sociaux-productifs` |
| 7 | Prise en charge des femmes enceintes | **pas de valeur unitaire sur pièce** ; enveloppe 2021 : 18 Mds FCFA (crédit voté, paludisme + accouchement + césarienne) ; exécuté 2021 : 11 344 137 792 FCFA (projet de loi de règlement 2021, p. 15, total sans détail par ligne) + 819 997 942 FCFA FAS | — | rang 2, lu (enveloppe) | `gratuite-ciblee-soins` |
| 8 | Soins des moins de 5 ans | idem (même enveloppe) ; tarifs CMU des consultations comme valeur de référence : 100 à 5 000 FCFA selon l'établissement | consultation | rang 2, lu (tarifs 2019) | `gratuite-ciblee-soins`, `couverture-maladie-universelle` |
| 9 | Soutien COVID-19 | 75 000 FCFA par ménage, versés en une fois en 2021 | ménage | rang 2, lu (75 000 à chaque liste ; 10 260 750 000 / 136 810) | `soutien-covid-19` |
| 10 | Moustiquaires | prix de référence 1,89 à 2,69 USD par moustiquaire (achat, hors distribution) ; 18,5 M distribuées en 2021 | moustiquaire | rang 3, lu ; coût ivoirien effectif non trouvé | `moustiquaires-milda` |
| — | Kits scolaires (hors s15) | 1 kit/élève du primaire public ; ≈ 2 000 à 4 700 FCFA selon la méthode | élève | rang 2, calculé | `gratuite-education-primaire` |
| — | Bourses (hors s15) | 36 000 FCFA (entière), 18 000 FCFA (demi) par an | boursier | rang 2, lu (data.gouv.ci, juillet 2021) | `bourses-scolaires` |
| — | Suppression des frais COGES (hors s15) | 1 527 741 260 FCFA exécutés en 2021 pour 3 488 COGES ; barème par élève (3 000 / 5 000 FCFA) seulement à partir de 2022 | COGES | rang 2, lu | `gratuite-education-primaire` |

Bilan : **2 programmes s15 ont un montant 2021 lu sur pièce** (6 filets sociaux, 9 COVID-19) ; **1 a
un barème lu avant et après 2021, identique** (5 HIMO) ; **4 ont une valeur calculée ou de référence** (2 cantines, 7-8 gratuité ciblée,
10 moustiquaires) ; **3 n'ont qu'un barème prévu par le PAM** (1 ; 3, inactif en 2021, donc nul) ou rien (4, indécidable :
imputer zéro avec signalement, ou laisser hors incidence).

## Méthode d'imputation retenue (côté microsimulation)

1. **Kits scolaires** : valeur basse ≈ 2 000 FCFA par kit (10,5 Mds / 5 319 679 kits, discours
   ministériel 2022-2023 ; 2024-2025 : 8 Mds / 4 116 957 ≈ 1 943) ou haute ≈ 4 700 FCFA (dépense
   exécutée 2021, 15 499 161 159 FCFA / 3 277 823 kits 2020-2021, l'exercice pouvant couvrir deux
   rentrées). Retenu : la basse, qui correspond à une rentrée ; la haute en variante.
2. **Gratuité ciblée** : imputer un coût par acte suppose le nombre d'actes 2021 (non publié). Options :
   (a) tarifs CMU × actes déclarés dans l'EHCVM ; (b) enveloppe de 18 Mds répartie au prorata des
   bénéficiaires déclarés (calage). Retenu : (b), le calage sur l'enveloppe au prorata des bénéficiaires
   déclarés, pratique CEQ pour les transferts en nature. Le RAP 2021 de la santé (DGBF, *Rapports annuels
   de performance 2021*, p. 713 imprimée) ne donne pas le nombre d'actes mais des volumes : 352 210 kits
   d'accouchement, 32 809 de césarienne, 734 580 accouchements dans le public, 1 176 109 produits
   antipaludiques ; dépense exécutée sur l'activité « gratuité ciblée » du Fonds d'action sanitaire :
   0,82 Md (p. 709). Le reste des 18 Mds est programmé sur trois lignes du service financier (DAF) du
   ministère : paludisme 5,8 Mds, césarienne 5,65 Mds, accouchement 5,85 Mds (DPPD-PAP 2021-2023, p. 484 ;
   FAS 0,7 Md, p. 449), dont l'exécution n'est pas publiée dans le RAP (note `recherche-2021/sante.md`, § 2).
3. **Cantines et moustiquaires** : même calage sur la dépense publique au prorata des bénéficiaires déclarés (cantines : 3,17 Mds Trésor,
   plus le financement extérieur si l'on impute la part bailleurs).
4. **Conversion USD → FCFA** (PAM, Fonds mondial) : **1 USD ≈ 554,6 FCFA** (moyenne 2021). Calcul :
   parité fixe 1 EUR = 655,957 FCFA ÷ cours de référence moyen annuel 2021 de la BCE, 1 EUR =
   1,18274 USD (série `EXR.A.USD.EUR.SP00.A`, lue le 2026-12-21 sur data-api.ecb.europa.eu, statut A)
   = 554,63. Moyenne annuelle des cours quotidiens : pour un barème versé à une date connue, le cours
   du jour s'en écarte de − 4 % à + 6 % (extrêmes des 258 cotations quotidiennes 2021, série
   `EXR.D.USD.EUR.SP00.A` : 1,2338 et 1,1206 USD par euro, soit 531,7 et 585,4 FCFA par dollar).
5. **Double classement** filets sociaux / COVID-19 : la cohorte 4 du PFSP (100 000 ménages financés par
   l'État au titre de la riposte) peut déclarer « soutien COVID-19 » ; imputer selon la déclaration,
   sans cumuler.
6. **Effectif PFSP payé en 2021 = 192 000 ménages**, désormais **publié** : RAP 2021 du ministère de
   la Solidarité (DGBF, *Rapports annuels de performance 2021*, p. 1509-1515 imprimées : « 192 000 ménages
   ont reçu les transferts monétaires des quatre (04) trimestres de l'année 2021 sur les 227 000 ménages
   prévus » ; dépense exécutée 32,79 Mds). Le calcul qui suit, fait avant de trouver le RAP, aboutit au
   même nombre : cycle de trois ans à compter
   de l'enrôlement ; cohortes encore en cycle pendant 2021 = décembre 2018 (15 000, fin de cycle en
   décembre 2021) + décembre 2019 (77 000) + décembre 2020 (100 000). Les cohortes 2016-2017 (35 000)
   sont sorties en 2019-2020 ; le forfait de sortie de la cohorte de décembre 2017 a pu être versé début
   2021. Sert au calage des ménages déclarant un transfert en cash ; à confronter aux 127 000 ménages
   « financement Banque mondiale » de l'ISR d'octobre 2021 (hors cohorte État).
7. **Annualisation PFSP** : 4 × 36 000 = 144 000 FCFA par ménage et par an en cycle ; le forfait de
   sortie (72 000 FCFA) seulement l'année de sortie.
8. **Tarifs CMU comme valeur de référence** de la gratuité ciblée (option a du point 2) : consultations
   de 100 FCFA (ESPC rural) à 5 000 FCFA (CHU), arrêté n° 003 du 4 janvier 2019 présenté par la CNAM ;
   les tarifs de l'arrêté interministériel n° 253 du 4 avril 2019 n'ont pas été trouvés.
9. **Supplément nutritionnel (ligne 4)** : valeur **nulle, signalée** (décision de l'utilisateur du
   2026-12-22). Aucune valeur unitaire n'est publiée (ligne 4) ; les ménages déclarants restent
   comptés comme bénéficiaires, avec un transfert imputé à 0 et un indicateur « valeur non publiée »,
   plutôt que d'être retirés de l'incidence. À réviser si une piste de la section suivante aboutit
   (ATPE de l'UNICEF, projet nutrition P161770).
   **Constat du 2026-12-22 (microdonnées)** : l'item (code 5 de `s15q01`, « Supplément alimentaire pour
   les enfants malnutrits ») ne compte **aucun ménage bénéficiaire** (12 965 interrogés, 137 le
   connaissent, 2 demandes). La ligne est vide dans l'EHCVM 2021 : la valeur imputée est sans effet et
   les pistes de valorisation ne changent plus l'incidence. Détail : `recherche-2021/nutrition.md`.
   Les codes 12 à 14 de `s15q01` existent dans les données sans libellé (voir le backlog).

## Pistes qui trancheraient les lacunes

- ~~RAP 2021~~ : fait le 2026-12-21. Le volume consolidé (DGBF, 1 702 p., corpus JO cote_ivoire-2022-09)
  donne l'effectif PFSP payé, l'exécution des cantines, les kits distribués, des volumes de gratuité
  ciblée et THIMO (5 977 jeunes, 572 701 939 FCFA, p. 1283 imprimée) ; il ne donne pas le nombre total
  d'actes gratuits ni l'effectif des boursiers du secondaire. La « SITUATION D'EXECUTION 2021 - RAP » de
  budget.gouv.ci (4 p.) ne porte que sur le ministère du Budget.
- Rapport annuel pays 2021 du PAM (téléchargé pour les cantines ; à relire pour les rations et le
  « vivres contre travail »).
- Textes non trouvés en libre accès (JO réservé aux abonnés) : décrets CMU 2017-46, 2017-47, 2017-123 ;
  décret 2019-498 (gratuité ciblée) ; arrêtés n° 003 et 253 de 2019 (tarifs) ; arrêté 0048/MEN/DOB de
  2012 (bourses) ; ordonnance 2020-382 (FSS).
