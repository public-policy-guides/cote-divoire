# Veille documentaire sur les données : proposition d'organisation (27/12/2026)

Demande de l'auteur (27/12) : organiser et stocker une veille sur les données, par pays, avec la situation générale
(système statistique, organismes, conditions d'utilisation, etc.). Pilote : Côte d'Ivoire
(`roadmap/docs/notes/donnees/cote-divoire/paysage-donnees-ci.yml`, dépôt privé depuis la décision 3 b du 27/12). Statut : **Q-veille = A (décision de l'auteur, 27/12)** : fiches dans roadmap.

## 1. Ce qui existe déjà (ne pas doubler)

| Où | Contenu | Limite |
|---|---|---|
| roadmap, `docs/notes/demandes-donnees.yml` (+ rendus `demandes-donnees*.md`, `etat-des-lieux-instituts*.md`) | registre tous pays des **données manquantes** : demandes (classe 1-4, statut, procédure), instituts (ce que nous avons, question aux coauteurs, correspondance sans noms) | centré sur ce qui **manque** ; rien sur le système statistique, la loi, les catalogues en tant que tels, les conditions générales d'accès |
| dépôts-pays (pour la CI : déplacées dans roadmap, privé, le 27/12), notes de généalogie des enquêtes | généalogie détaillée des lots d'enquête détenus | prose, une enquête à la fois, pas de vue d'ensemble |
| `~/data/MANIFEST.yml`, `PROVENANCE.md`, `SHA256SUMS` | ce qui est détenu sous `~/data`, provenance | rien sur ce qui existe ailleurs ni sur les droits |
| relations, `~/relations-donnees/instituts/etat-des-lieux.md` (hors git) | contacts nominatifs | confidentiel, jamais dans git |

Manque donc une **fiche « paysage des données » par pays** : qui produit quoi, sous quelle loi, où c'est catalogué, à
quelles conditions, ce que nous en détenons, et une partie commune sur les **organismes internationaux** (IHSN, PARIS21,
Microdata Library de la Banque mondiale, LIS, DHS, MICS, AFRISTAT, ERF…), décrits une seule fois.

## 2. Contenu d'une fiche pays (format du pilote)

**Objectif fixé par l'auteur (27/12)** : pour chaque enquête, trois choix, distincts s'il le faut :
(1) la version **la plus brute** (en amont) ; (2) la **plus accessible** : redistribuable dans l'application ouverte
si elle est accessible à tous, sinon le chemin le plus simple pour l'obtenir ; (3) la **plus complète**, pour l'analyse
la plus poussée.

**Complément de l'auteur (27/12)** : pour chaque jeu, consigner aussi **ce qu'il contient** et **son histoire** : les
données nationales sont souvent retravaillées puis reversées à des organismes tiers (harmonisations LIS, ERF, Banque
mondiale, OCDE/PARIS21…), chaque version ayant ses propres **conditions d'accès**, à relever avec soin (clause citée,
URL, date de lecture). D'où, par enquête, une `lignee` : liste des versions (brute, apurée, diffusée, harmonisée,
dérivée), chacune avec `parent`, `produit_par`, `date`, `detenteur`, `contenu` (unités, sections, effectifs, variables
clés, ce qui manque), `conditions` (classe, licence, redistribution + clause, procédure, chemin le plus simple) et
`lot_detenu` le cas échéant. D'où, par diffusion, les champs `redistribution` (clause de licence citée) et `chemin_le_plus_simple`,
et par enquête un bloc `choix: {plus_brute, plus_accessible, plus_complete}`.

`pays`, `releve_le` ; `systeme_statistique` (organisme central : statut, tutelle, texte de création, prédécesseurs ; loi
statistique et ce qu'elle dit de l'accès aux microdonnées ; autres producteurs : banque centrale, impôts, ministères) ;
`cadre_regional` ; `organismes_internationaux` (renvoi à la partie commune) ; `catalogues` (URL, hôte, état au jour du
relevé, contenu pour le pays, conditions : classe 1-4 du registre, licence, procédure) ; `enquetes` (diffusions, lots
détenus avec chemin `~/data`, manques, notes de généalogie, ids des demandes du registre) ; `conditions_utilisation`
(usage public, licence, enclave/convention, exécution à distance) ; `lacunes`. Chaque fait : source + statut
(vérifié / non vérifié) + date de relevé. **Aucun nom de personne** (rôles seulement).

## 3. Où la stocker : options

- **(A) Extension du registre de roadmap** : une fiche `paysage/<pays>.yml` à côté de `demandes-donnees.yml`, partie commune
  `paysage/organismes-internationaux.yml` ; `demandes_donnees.py` rend une page « paysage » par pays et relie demandes et
  instituts par clés. Avantages : une seule source pour tout ce qui touche à l'accès aux données ; les clés d'institut
  existent déjà ; rendu et tableau de bord en place. Inconvénients : roadmap est un dépôt de pilotage, la session roadmap
  ne fait pas de travail de fond (elle déléguera les relevés aux sessions pays).
- **(B) Dans chaque dépôt-pays** (`docs/donnees/paysage.yml`), convention et commande de rendu au socle (core), partie
  commune au socle. Avantages : la fiche vit à côté des notes de généalogie et de qui la tient ; principe « générique au
  socle, particulier au pays ». Inconvénients : vue transversale à reconstruire (agrégation) ; doublon partiel avec
  le registre roadmap (instituts, procédures).
- **(C) Nouveau dépôt « veille-données »** (tous pays, fiches + rendu web). Avantages : chantier autonome, publiable.
  Inconvénients : un dépôt de plus ; mêmes doublons qu'en B avec le registre roadmap.

**Recommandé : A**, la fiche pilote migrant de ce dépôt vers `roadmap/docs/notes/paysage/cote-divoire.yml` ; les sessions
pays restent rédactrices de leur fiche (par PR dans roadmap), roadmap tient le rendu. Ce qui ferait changer : vouloir
**publier** la veille (site public) → C ; vouloir que chaque guide l'affiche dans ses pages → B.

## 4. Routine de veille (quel que soit l'emplacement)

1. **Relevé initial** par pays (sous-agent documentaliste borné à 40 min, comme le pilote CI) à partir des notes déjà
   écrites, puis vérifications ciblées en ligne.
2. **Rafraîchissement** : `releve_le` par catalogue ; un contrôle léger (scripté) des URL des catalogues et des
   identifiants d'étude (API NADA : `api/catalog/<idno>`), signalant changement de version ou de licence. À faire au socle
   (`ppg-…`) si A ou B est retenu.
3. **Événements** à verser au fil de l'eau : dissolution/création d'organisme (ex. INS → ANStat, 2024), nouvelle loi,
   nouvelle diffusion (EHCVM 2021 v02, 19/11/2026), changement de conditions (centre de calcul ANStat sur convention).
4. **Confidentialité** : contacts et correspondance nominative chez relations (hors git), comme aujourd'hui.

## 5. Retour du pilote Côte d'Ivoire (27/12)

Fiche `paysage-donnees-ci.yml` (désormais dans roadmap, privé ; sous-agent documentaliste, relue) : 8 catalogues, 6 enquêtes (EHCVM 2018 et
2021, EPAM, ENV 2015 avec choix établis ; EDS 2021, MICS 2016 sans lot détenu). Faits clés vérifiés : Microdata Library
de la Banque mondiale, EHCVM 2018 (cat. 4292) et 2021 (cat. 6273) en « Public use data files » ; **redistribution
interdite sans accord écrit** ; clause « no upstream research into the sources of the data » (portée pour nos notes de
généalogie à examiner). ENV 2015 : aucune donnée publique (IHSN 7330). Conséquence pour l'application ouverte : aucune
microdonnée ivoirienne redistribuable aujourd'hui sans accord ; voies : accord écrit de la Banque mondiale ou de
l'ANStat, ou publication d'agrégats et de sorties seulement.
Non établi : texte de la loi n° 2013-537 modifiée par la loi n° 2020-950 (secret statistique, accès), licences PHMECV,
EPAM, MICS, DHS (redistribution), convention du centre de calcul.
Ajustements du format pour les autres pays : `redistribution` en 4 valeurs + `clause` séparée ; `choix` facultatif
(enquêtes détenues) ; `organismes_internationaux` dans un fichier commun ; correspondance des identifiants de pays
(`cote-divoire` ici, `cote-d-ivoire` dans `~/data/MANIFEST.yml`) ; `date_derniere_verification` par catalogue.
