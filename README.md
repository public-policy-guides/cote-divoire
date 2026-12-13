# Côte d’Ivoire — tax and benefit guide

**Site: <https://public-policy-guides.github.io/cote-divoire/>** · part of [Public Policy Guides](https://public-policy-guides.github.io/)

An open, sourced guide to the tax and social benefit legislation of Côte d’Ivoire: what the law says, how it has changed, and where each rule comes from, with references to the official texts.

- **Status**: draft.
- **Read**: [Français](https://public-policy-guides.github.io/cote-divoire/fr/).
- **Feedback**: corrections and comments are welcome as [issues](https://github.com/public-policy-guides/cote-divoire/issues).

## Français

Guide ouvert et sourcé de la législation fiscale et sociale de la Côte d’Ivoire : ce que dit le droit, comment il a évolué, d’où vient chaque règle, avec renvoi aux textes officiels. État : ébauche. Site : <https://public-policy-guides.github.io/cote-divoire/>. Corrections et remarques bienvenues dans les *issues*.

## For maintainers (notes in French)

Repères socio-fiscaux de la **Côte d'Ivoire** : registre des sources, fiscalité (impôt sur le
revenu), Journal officiel. Bâti sur le cœur réutilisable
`socle-socio-fiscal` (shared core, private) — ce dépôt ne contient que le
spécifique ivoirien.

Ce dépôt est né pour **éprouver le socle sur un pays neuf** : il importe le cœur générique sans le
modifier et monte une première page (l'impôt sur le revenu).

### Contenu

| Élément | Rôle |
|---|---|
| `dispositifs/impot-revenu.yml` | lignée datée de l'IR/ITS, validée par `socle.dispositif` |
| `glossaire.yml` | notions FR, validées et rendues par `socle.glossaire` |
| `site/` | volume Quarto (page IR, glossaire, « comment constitué ») |

### Installation

```bash
uv sync            # tire le cœur socle-socio-fiscal (dépôt privé, via git SSH)
```

### Build du site

```bash
uv run socle-rendre --racine . --site site
```

### Modèle OpenFisca

Aucun modèle OpenFisca de la Côte d'Ivoire n'est disponible comme dépôt voisin à ce jour. Le barème
de l'impôt est donc tracé à partir des **textes de loi** (annexes fiscales), pas d'un modèle. Quand
un modèle existera, l'ajouter en dépendance de l'extra `site` (cf. `pyproject.toml`).

### Tests

```bash
uv run --extra dev pytest -q
```
