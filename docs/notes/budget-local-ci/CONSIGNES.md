# Consignes communes aux dépouillements du budget local (sous-agents, 2026-12-22)

Contexte : dépôt `~/projets/public-policy-guides/cote-divoire` (guide « repères socio-fiscaux » de la Côte d'Ivoire),
chantier « période coloniale ». Lire d'abord `docs/notes/inventaire-sources-coloniales-ci.md` (arks des volumes, vues
repérées) et `docs/notes/periode-coloniale-plan.md`. L'AOF (fédération) est traitée par une autre session (Sénégal) : ne
travailler que sur ce qui est PROPRE à la colonie de Côte d'Ivoire ; ne jamais toucher à `~/projets/public-policy-guides/core-uemoa` ni au
dépôt `senegal`.

## Outil Gallica
Le site renvoie 403 ; passer par l'API :
`cd ~/data/policy-guides-sources/west-africa && uv run --script scripts/gallica_openapi.py {vues|texte|image|chercher|fascicules} ...`
(voir `--help`). Cache `~/.cache/gallica`. D'autres agents l'utilisent en parallèle : une requête à la fois, `sleep 2`
entre deux requêtes ; en cas de 429 ou d'erreur, attendre 30 s et réessayer 3 fois au plus.

## Règles de lecture
- L'OCR des montants est inutilisable : tout montant se LIT À L'IMAGE (commande `image`, puis lecture du JPEG avec
  l'outil Read ; zoomer par région si besoin).
- Valeurs lues, jamais calculées. Si un total imprimé existe, le relever aussi et faire le contrôle somme = total
  (écart signalé, pas corrigé).
- Chaque ligne cite ark, n° de vue, page imprimée. Statut par ligne : `lu` (image) / `ocr` (non confirmé) / `incertain`.

## Interdits
- git (aucun add/commit) ; modifier un fichier existant du dépôt ; écrire hors des fichiers de sortie indiqués (créer
  seulement tes fichiers dans `docs/notes/budget-local-ci/`).

## Budget et arrêt
- 40 minutes de travail effectif, puis rends ce que tu as (fichier partiel accepté, marqué « partiel »).
- Ne chercher que ce qui sert la question ; si une pièce est introuvable en ligne, l'écrire (« indécidable en ligne »,
  avec ce qui a été sondé) et s'arrêter.

## Compte rendu final (≤ 250 mots)
Fichiers produits ; ce qui est établi (avec ark/vue) ; reports et lacunes (ce qui n'a pas pu être fait, pistes non
suivies), à verser au backlog.

## Format des saisies de recettes
CSV (séparateur `;`), colonnes :
`exercice;section;chapitre;article;libelle;montant_recouvre_F;montant_prevu_F;ark;vue;page_imprimee;statut;note`.
`montant_recouvre` = recettes effectuées / constatées définitives selon l'intitulé de la colonne (recopier l'intitulé
exact dans la note de la première ligne). Libellés tels qu'imprimés. Lignes de total imprimées en fin (libellé commençant
par « TOTAL »). Accompagner d'un court `.md` homonyme : structure du tableau, intitulés des colonnes, contrôles
somme = total, doutes.
