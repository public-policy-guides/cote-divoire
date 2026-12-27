# Public Policy Guide — Côte d’Ivoire

**Site: <https://public-policy-guides.github.io/cote-divoire/>** · part of [Public Policy Guides](https://public-policy-guides.github.io/)

An open, sourced guide to the tax and social benefit legislation of Côte d’Ivoire: what the law says, how it has changed, and where each rule comes from, with references to the official texts.

- **Status**: draft.
- **Read**: [Français](https://public-policy-guides.github.io/cote-divoire/fr/).
- **Feedback**: corrections and comments are welcome as [issues](https://github.com/public-policy-guides/cote-divoire/issues).

## Français

Guide ouvert et sourcé de la législation fiscale et sociale de la Côte d’Ivoire : ce que dit le droit, comment il a évolué, d’où vient chaque règle, avec renvoi aux textes officiels. État : ébauche. Site : <https://public-policy-guides.github.io/cote-divoire/>. Corrections et remarques bienvenues dans les *issues*.

## License

- **Code** (scripts, simulators, models): [GNU AGPL v3 or later](LICENSE). If you run a modified version as a service, you must offer its source code to its users.
- **Content** (texts, tables, series compiled for the guide): [Creative Commons Attribution-ShareAlike 4.0](LICENSE-content.txt) (CC BY-SA 4.0).
- Official texts quoted or reproduced remain subject to their own terms. To cite the guide, see [CITATION.cff](CITATION.cff).

Licence : code sous AGPL v3 ou ultérieure, contenu sous CC BY-SA 4.0.

## For maintainers (notes in French)

Guide des politiques publiques — dépôt de la **Côte d'Ivoire** : registre des sources, fiscalité (impôt sur le
revenu), Journal officiel. Bâti sur le cœur réutilisable
`ppg-core` (dépôt `public-policy-guides/core`, ex-socle-socio-fiscal) — ce dépôt ne contient que le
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
uv sync            # tire le cœur ppg-core (zone UEMOA comprise : ppg_core.regions.uemoa)
```

### Build du site

```bash
uv run ppg-render --root . --site site
```

### Modèle OpenFisca

Le modèle [`openfisca-cote-d-ivoire`](https://github.com/openfisca/openfisca-cote-d-ivoire) (dépôt voisin
`../../openfisca-cote-d-ivoire`) porte les paramètres sourcés (ITS 2024 et barèmes antérieurs, cotisations,
accises, enregistrement, SMIG…). Le guide ne l'importe pas : les valeurs des chemins déclarés dans
`dispositifs/*.yml` sont capturées dans `data/instantanes.yml` et lues au rendu **sans le modèle** (recette
de capture : docstring de `socle.instantanes`). Les dispositifs absents du modèle sont saisis d'après les
**textes de loi**.

### Tests

```bash
uv run --extra dev pytest -q
```
