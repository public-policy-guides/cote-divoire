# Sources santé et éducation — pilote dispositifs pour la microsimulation (2026-12-15)

> **Suite du 2026-12-21 :** les barèmes 2021 ont été recherchés sur pièces officielles. Synthèse à jour
> par programme s15, avec méthode d'imputation et calculs : note pour CEQ, hors guide,
> `docs/notes/ceq-baremes-2021-s15.md` (remplace le tableau « Ce qui manque » ci-dessous) ;
> détail : `docs/notes/recherche-2021/`. Deux dispositifs ajoutés (`soutien-covid-19`, `travaux-himo`) ;
> statuts relevés à `verifie` là où la pièce a été lue (loi CMU 2014, loi 2015-635, barème PFSP, bourses,
> kits, cantines, gratuité ciblée 2021, MILDA 2021). Filets sociaux, soutien COVID-19 et THIMO sont
> passés dans le volume `site/fr/protection-sociale/` ; les pages ne publient que des chiffres sourcés,
> sans quotient (le tableau ci-dessous, qui cite un coût de kit calculé, est historique).

> **Pilote.** Première alimentation des sections SANTÉ et ÉDUCATION du dépôt, absentes jusqu'ici. But :
> fournir aux microsimulations d'incidence (méthode CEQ, étude TaxIneq AFD 2020) les barèmes des
> transferts publics qu'une enquête ménages (EHCVM 2021, module s15) recense en occurrences, sans
> montant. Budget : 75 minutes, recherche web ouverte (aucun corpus local ou `${POLICY_GUIDES_SOURCES}`
> disponible pour ce thème au moment de la recherche). Branche `benjello/sante-education`, non commitée.

## Dispositifs créés

| Dispositif (`dispositifs/<id>.yml`) | Barème sourcé | Statut dominant |
|---|---|---|
| `couverture-maladie-universelle` | Cotisation forfaitaire 1 000 FCFA/mois ; taux de prise en charge 70 %/30 % (régime général) ; prise en charge totale (régime d'assistance médicale) | `annonce` (textes réglementaires — décret n° 2017-123 du 22/02/2017 — non ouverts directement) |
| `gratuite-ciblee-soins` | Pas de montant par acte ; comptage d'actes 2022-2024 publié (16 734 360 actes) | `verifie` pour le comptage, `a_reconstituer`/`annonce` pour le fondement juridique |
| `moustiquaires-milda` | Aucun prix unitaire ; distribution gratuite en nature | `a_reconstituer` |
| `filets-sociaux-productifs` | Transfert trimestriel 36 000 FCFA/ménage (barème 2026) | `annonce` (aucun décret identifié) |
| `gratuite-education-primaire` | Kits scolaires : ~1 943 FCFA/kit (calcul dérivé, 2024-2025) ; frais COGES supprimés (pas de montant moyen) ; cantines non chiffrées | `verifie` pour les kits (chiffres de presse), `a_reconstituer` pour COGES et cantines |
| `bourses-scolaires` | 36 000 FCFA (bourse entière) / 18 000 FCFA (demi-bourse), secondaire général, versé une fois par an | `verifie` pour le montant, `annonce`/`a_reconstituer` pour les textes fondateurs |

Pages : `site/fr/sante/{index,_couverture_maladie,_gratuite_ciblee,_moustiquaires}.qmd` (le chapitre
filets sociaux est passé en `site/fr/protection-sociale/` le 2026-12-21),
`site/fr/education/{index,_gratuite_ecole,_bourses_scolaires}.qmd`. Les deux volumes rendent sans erreur
(`quarto render .` avec `QUARTO_PYTHON` pointé sur le venv `uv`, voir § Validation).

## Limite méthodologique assumée

**Aucun corpus local de Journal officiel n'a été constitué pour la santé ou l'éducation** dans ce
budget : contrairement aux dispositifs fiscaux et sociaux déjà présents dans ce dépôt (méthode
`du-corpus-au-repere.md`, dépouillement sur PDF locaux avec page exacte), cette alimentation vient de
recherche web ouverte (presse, portails institutionnels, Wikipédia, un article académique). Plusieurs
décrets et lois sont cités par leur numéro et leur date **sans que leur texte ait été ouvert** par cet
agent (budget de temps) : ils sont marqués `annonce`, pas `verifie`, conformément à la convention
(`a_reconstituer`/`annonce` tant qu'un texte n'a pas été lu sur pièce). Un dépouillement futur devrait :

1. Chercher ces décrets au Journal officiel de Côte d'Ivoire (SGG, accès abonné — cf. `docs/notes/corpus-jo-sgg.md` du dépôt, déjà documenté comme obstacle) ou sur les sites de la CNAM (ipscnam.ci), du ministère de la Santé (sante.gouv.ci) et du MENA (education.gouv.ci), qui publient parfois leurs propres textes en PDF.
2. Vérifier chaque numéro de décret cité ici par une seule source secondaire (Wikipédia, article de presse) auprès d'une deuxième source, ou directement sur le texte.

## Ce qui manque pour imputer chacun des 11 programmes s15 de l'EHCVM 2021

| Programme s15 (EHCVM) | Barème trouvé ici | Ce qui manque pour imputer un montant |
|---|---|---|
| 1. Dons de céréales / nourriture | **Aucun dispositif identifié.** Programme non recherché (hors mandat santé/éducation explicite) ; pourrait relever du Programme national d'appui à la sécurité alimentaire ou d'ONG (PAM). | Identifier l'organisme et le barème (quantité ou valeur par ménage) ; probablement hors du périmètre de ce dépôt fiscal/social, ou à créer dans un futur volume « sécurité alimentaire ». |
| 2. Nourriture à l'école (cantines) | `gratuite-education-primaire` : volet existant, cité par le PSGouv | Effectif de bénéficiaires, coût par repas ou par élève et par an, source officielle chiffrée (budget du MENA alloué aux cantines, ou rapport PAM/UNICEF) — non trouvé dans le temps imparti. |
| 3. Nourriture contre travail | **Aucun dispositif identifié.** Non recherché. | Programme à rechercher spécifiquement (souvent un programme HIMO ou PAM avec composante vivres-contre-travail) ; aucune piste trouvée ici. |
| 4. Supplément nutritionnel | **Aucun dispositif identifié.** Non recherché. | Probablement un programme UNICEF/PAM de nutrition (suppléments pour enfants ou femmes enceintes) ; non couvert par la gratuité ciblée des soins, qui est un remboursement d'actes, pas une distribution nutritionnelle. À rechercher séparément. |
| 5. HIMO (travaux à haute intensité de main-d'œuvre) | **Aucun dispositif identifié.** Hors périmètre santé/éducation ; relève plutôt d'un futur volume « emploi/marché du travail » (l'Agence Emploi Jeune du PSGouv gère ce type de programme). | Rechercher le barème de rémunération journalière des chantiers HIMO (AGEROUTE, Agence Emploi Jeune) — non fait ici. |
| 6. Transferts en cash du gouvernement/ONG | `filets-sociaux-productifs` : 36 000 FCFA/trimestre/ménage (barème 2026) | Montants des phases antérieures (2015-2025) non reconstitués ; transferts d'ONG (hors PFSP) non recherchés ; le PFSP est la seule source de cash gouvernemental couverte ici. |
| 7. Prise en charge des femmes enceintes | `gratuite-ciblee-soins` : liste des actes couverts, comptage d'actes 2022-2024 | **Aucun montant en FCFA par acte** : pour imputer une valeur, il faut un coût unitaire externe (ex. coût moyen de consultation par type d'établissement, enquête HHFA 2023 de l'OMS/Afrique : 792 FCFA adultes/510 FCFA enfants en ESPC, 5 750 FCFA en CHU, 1 408 FCFA en CHR, 1 017 FCFA en HG, 563 FCFA en ESPC — repéré mais **non intégré en dispositif** par manque de temps : à vérifier et à sourcer précisément avant usage, car ce n'est pas un coût des actes gratuits eux-mêmes). |
| 8. Soins des moins de 5 ans | `gratuite-ciblee-soins` (même dispositif que ci-dessus, public enfant) | Même lacune : pas de montant par acte. |
| 9. Soutien COVID-19 | **Aucun dispositif identifié.** Non recherché (le PSGouv distingue un « Plan de soutien économique, social et humanitaire », PSESH, à vérifier). | Rechercher le barème des transferts COVID-19 (2020-2021), probablement ponctuels et déjà clos ; non fait ici. |
| 10. Moustiquaires | `moustiquaires-milda` : existence et campagnes datées, **aucun prix unitaire** | Prix unitaire du bien (moustiquaire MILDA), ratio de distribution par ménage ; non publié par les sources trouvées (distribution gratuite financée par bailleurs, pas de valeur affichée au bénéficiaire). |
| (bourses, hors s15 mais utile EDUCATION) | `bourses-scolaires` : 36 000/18 000 FCFA | Effectifs de boursiers par niveau (pas recherché) ; seuils d'éligibilité (points, moyenne) non traduits en règle simulable. |

**Synthèse : 2 programmes sur 11 ont un barème monétaire directement exploitable** (cash PFSP ;
indirectement, kits scolaires si on élargit à l'éducation). **4 ont une existence et une datation
établies mais aucun montant** (gratuité ciblée x2 entrées s15, moustiquaires, cantines). **5 n'ont
reçu aucune recherche** dans ce budget (céréales, nourriture-contre-travail, supplément nutritionnel,
HIMO, COVID-19) — à signaler explicitement comme indécidable faute de recherche, pas comme absence de
dispositif.

## Validation effectuée

- `uv run --project . python -c "socle.dispositif.charger(...)"` : les 6 fichiers `dispositifs/*.yml` se chargent sans erreur.
- `uv run --project . ppg-check-jargon site/fr/sante/*.qmd site/fr/education/*.qmd` : « 6 fichier(s) contrôlé(s) : aucun jargon de dépouillement. »
- `quarto render .` (avec `QUARTO_PYTHON` pointé sur le venv du dépôt, pour que `nbformat`/`socle` soient visibles de Quarto) dans `site/fr/sante` et `site/fr/education` : les deux volumes se rendent sans erreur (`_site/index.html` produit).
- `ppg-verify-all` n'a pas été exécuté (pas de manifeste `structure-*.yml` pour ces volumes, scaffoldés en mode `--minimal` hors chaîne architecte/rédacteur ; à faire lors d'un prochain passage si ces volumes sont enrichis via la chaîne standard).

## Reporté au backlog (`docs/notes/backlog-ci.md`)

Voir l'entrée « Santé et éducation : pilote dispositifs (2026-12-15) » ajoutée au backlog.

## Réutilisable pour le Sénégal et le Mali

- **La méthode de recherche** (CMU/assurance maladie nationale, gratuité ciblée mère-enfant, cantines,
  kits, bourses, filets sociaux) est un bon canevas de requêtes pour tout pays d'Afrique de l'Ouest :
  les intitulés de programmes sont proches (chaque pays a sa propre « couverture maladie universelle »,
  ses « filets sociaux », son programme de cantines).
- **Le schéma dispositif** (`id`, `titre`, `etapes` avec `periode`/`nature`/`date_effet`/`rupture`/
  `statut`/`textes`) s'applique tel quel ; aucune adaptation pays nécessaire.
- **La commande `ppg-volume --minimal`** scaffolde rapidement un volume santé ou éducation prêt à
  rendre : à réutiliser directement pour le Sénégal/Mali.
- **La leçon à ne pas répéter** : chercher d'abord si un corpus JO local existe (`corpus.yml`,
  `docs/notes/corpus-*.md`) avant de partir sur le web ouvert — un corpus local aurait permis des
  citations `verifie` au lieu d'`annonce` pour les décrets de CMU et de gratuité ciblée.
- **Le constat sur les 11 programmes s15** (2 chiffrés, 4 datés sans montant, 5 non recherchés) est un
  gabarit de tableau à reproduire pour chaque pays, avant de lancer une imputation.
