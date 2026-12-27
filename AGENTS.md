# Consignes pour les agents — repères socio-fiscaux (Côte d'Ivoire)

Renvois seulement : le contenu vit dans le README, les notes et le socle.

- **Démarrer une session** : `uv run ppg-session start .`
  (git du dépôt et de ses voisins, relais récents, taille de session ; réglages : `[session]` de
  `socle.toml`).
- **Backlog** : `docs/notes/backlog-ci.md`. Tout report y va, jamais seulement dans la conversation.
- **Présentation, installation, usage** : `README.md`.
- Sources et corpus de la sous-région : `${POLICY_GUIDES_SOURCES}/west-africa` (registre, notes) ; droit
  communautaire : `../core/regions/uemoa` (agents de zone) et `ppg_core.regions.uemoa` (code), dans core depuis SOC-22.
- **Agents** : génériques du socle + propres au dépôt (`.pi/agents/herites/`), câblés par `socle.toml`
  (`ppg-agents --configure .`) ; ne jamais éditer les fichiers générés (`.pi/agents/*.md` hors
  `herites/`, `.claude/agents/`, `opencode.json`). Convention :
  `../core/docs/conventions/socle-et-surcharges.md`.

- **Données d'enquête** : aucune analyse de lot dans ce dépôt public ; notes et fiche « données » du pays dans le dépôt
  privé roadmap, `docs/notes/donnees/cote-divoire/` (décisions 3 b et Q134 a du 27/12), par PR que roadmap fusionne.

## Particularités du dépôt

- Python : toujours `uv run` ; tests en local par `uv run python -m pytest` (`uv run pytest` prend le pytest global).
- Règles générales (sources, rendre compte, autonomie, commits, décisions à l'auteur) : `~/.pi/agent/AGENTS.md` et
  `../core/docs/conventions/rendre-compte.md`, sans copie ici.
- **Nouvelle version du modèle OpenFisca publiée** : prévenir `deploy` par intercom (avec réveil), en plus de roadmap (règle de roadmap du 27/12).
