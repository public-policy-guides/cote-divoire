# Consignes généralisables : « il y a toujours quelque chose à faire »

Tirées de la passe de contrôles du 26/12/2026 (backlog-ci.md, § « Contrôles de cohérence du 26/12 ») et de la règle de
l'auteur sur les données d'enquêtes. Proposées au socle (convention) et à roadmap (autres pays).

## 1. Ne jamais déclarer « rien à faire »

Quand toutes les tâches attendent une décision, passer la **liste de contrôles** du § 2 avant de rendre la main ; ne
déclarer l'arrêt qu'avec son bilan (ce qui a été contrôlé, trouvé, corrigé, reporté). Chaque constat devient une
correction ou un point daté du backlog.

## 2. Liste de contrôles (à chaque point d'arrêt, du moins coûteux au plus coûteux)

| # | Contrôle | Ce qu'il a trouvé ici le 26/12 |
|---|---|---|
| 1 | `ppg-verify-all --no-render` et ses avertissements, pas seulement le bilan « OK » | 3 volumes à bibliographie vide, signalés depuis des jours sans suite |
| 2 | Catalogue ↔ caches ↔ plan : séries orphelines, séries en cache non tracées (chacune doit être dite « contrôle » ou « série longue ») | cohérent |
| 3 | **Recoupements chiffrés** entre séries de même grandeur (contrôle contre série tracée, sources concurrentes), avec tolérance | rupture de base de WDI en 1996, non documentée (1990-1995 = ancienne base du FMI) |
| 4 | Sources dans le texte : chaque volume a des clés `[@…]`, chaque phrase chiffrée ou datée a une source | 11 chapitres sans aucune clé ; une phrase sans source |
| 5 | Liens des catalogues et registres (code HTTP ; distinguer 403 de filtrage et 404 réel) | point d'accès WEO en 404 |
| 6 | Intégrité des données (`sha256sum -c SHA256SUMS`, `ppg-doctor --data`) | OK |
| 7 | Backlog : renvois par titre de section, jamais par numéro de ligne ; index à jour ; aucune date future | index périmé (« ajouter 19 ») |
| 8 | Dépôt : branches fusionnées supprimées, relais (`reprise.md`) cohérent avec `git log` | 35 branches fusionnées |
| 9 | Statuts des dispositifs : « annonce » et « à reconstituer » relus pour voir si un texte ou une donnée est apparue | 16 « annonce », 17 « à reconstituer » (à relire, veille) |

## 3. Vérifier les vérifications

- Tout résultat d'un sous-agent est **recalculé indépendamment** sur un point clé avant d'être repris.
- **Un contrôle discordant se résout avant d'être consigné.** Le 26/12, mon recontrôle d'un comptage sur un lot d'enquête contredisait
  l'agent ; la cause était une conversion de flottants dans mon calcul. Consigner « à confirmer », jamais « faux », tant que
  la discordance n'est pas expliquée ; puis refaire le calcul avec des clés en entiers.
- Clés d'identifiants : toujours les reconstruire en entiers et vérifier la règle de construction sur un fichier où elle est
  observable (ex. `hhid = grappe × 100 + menage`, vérifié à 100 % sur `ehcvm_welfare`).

## 4. Remonter à l'amont (règle de l'auteur, 26/12)

- **Données d'enquêtes** : avant tout choix de lot, établir la généalogie (producteur, diffuseurs, versions, retraitements,
  liste officielle des fichiers contre fichiers détenus, horodatages internes, programmes) ; partir du lot le plus en amont et
  dire ce qui manque (notes privées : `roadmap/docs/notes/donnees/cote-divoire/`).
- **Séries compilées** (WDI, WEO, OCDE, DBnomics) : les rapprocher des documents d'origine pour dater leurs bases et leurs
  raccords (WDI 1990-1995 = ancienne base du FMI) ; ne jamais raccorder deux bases sans le dire.

## 5. Tâches du même genre

À faire ici :
- bibliographies des volumes éducation, protection sociale et santé (en cours, 26/12) ;
- relire les 16 dispositifs « annonce » et 17 « à reconstituer » (veille des textes) ;
- corriger le point d'accès WEO au prochain rafraîchissement ;
- EHCVM : comparer revenus et emplois des sections remplacées aux fichiers `ehcvm_*` (facultatif, lecture lourde).

À proposer au socle (scripter, règle « socle d'abord ») :
- une commande unique de contrôles (`ppg-sanity` ?) qui enchaîne les points 2 à 8 et écrit un CSV de constats ;
- dans `catalog.yml`, un champ `controle_de: <id>` + `tolerance:` pour que les recoupements chiffrés (point 3) tournent dans
  `ppg-verify-all` ;
- un contrôle de backlog : renvois « l. N » interdits, dates futures signalées ;
- un contrôle de citations : volume sans clé `[@…]` = erreur (aujourd'hui simple avertissement).

À proposer à roadmap (autres pays) : passer la même liste dans chaque dépôt-pays ; généalogie de chaque lot d'enquête.
