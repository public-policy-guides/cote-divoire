# Budget local de la Côte d'Ivoire et série AOF de Cogneau et al. : recoupement de niveau (2026-12-25)

**Statut : calcul de contrôle, non publiable.** Diffusion des données Cogneau non tranchée (voir `west-africa/docs/notes/cogneau-finances-coloniales.md`) : ni CSV versionné ni figure déployée ; cette note ne reproduit que quatre rapports.

## Méthode
- Cogneau, Dupraz, Mesplé-Somps (JEH 2021), classeur `FrEmpirePubFin` (`corpus/cogneau/cogneau-series.csv`), territoire « West Africa » (= AOF) : variable « Total revenue, gross, non-consolidated, 1937 PPP F » (total, non par tête). Retour au nominal selon l'annexe : valeur ÷ déflateur ÷ coefficient PPA (1,0989 pour l'AOF).
- Il n'existe **aucune série Côte d'Ivoire** dans cette base (voir `periode-coloniale-plan.md`). On ne peut donc comparer que la **part du budget local ivoirien dans le total AOF** (budget général + budgets locaux des colonies, non consolidé).
- Années communes : 1913, 1937, 1949 ; 1954 (CI) rapproché de 1955 (AOF), faute d'année identique.

## Résultat
| Année | AOF, recettes brutes nominales (M) | CI, budget local, recouvrements (M) | Part CI |
|---|---|---|---|
| 1913 | 66,1 | 8,9 (total général) | 13,5 % |
| 1937 | 629,6 | 123,6 (ordinaires 104,7 + extraordinaires 18,9) | 19,6 % |
| 1949 | 20 413,8 | 1 968,1 | 9,6 % (19,3 % si l'AOF est en francs métropolitains et la CI en francs CFA, 1 F CFA = 2 FF) |
| 1954/55 | 52 588,4 (1955) | 5 844,3 (1954) | 11,1 % (22,2 % idem) |

## Lecture et réserves
- 1913 et 1937 : mêmes francs (métropolitains) des deux côtés ; 13,5 % puis 19,6 % : ordre de grandeur **non vérifié** (aucune source du poids de la CI dans l'AOF ici).
- 1949 et 1954 : **unité à établir** (le franc CFA est créé le 26/12/1945 ; la base ne dit pas si l'AOF est en FF ou en F CFA). Les deux lectures sont données ; la rupture 1937 → 1949 (19,6 % → 9,6 % ou 19,3 %) ne se lit pas sans trancher. Le taux de change FF/F CFA (2 FF pour 1 F CFA retenu ci-dessus) est à sourcer avant toute conclusion ; d'où l'absence de conclusion.
- Périmètre : AOF « brut non consolidé » compte les subventions et transferts du budget général aux budgets locaux (double compte) ; le budget local ivoirien inclut la subvention du Gouvernement général (1913 : 1,9 M) et, en 1954, 489,5 M d'avances du Trésor et 422 M de virement interne (voir `recettes-1954.md`). Rapport donc **majoré**.
- Rien n'est écrit dans le guide : aucune série CI de Cogneau, et l'AOF relève de `socle-uemoa` (session Sénégal).

## Reports
- Établir l'unité (FF ou F CFA) de la série AOF 1946-1958 dans l'annexe du document de travail (HAL hal-03105552) avant d'utiliser 1949/1955.
- Recouper avec les PSE 2021-62 (CI 1949-2018, estimés 1949-59) si l'accord de diffusion est obtenu (relance prévue vers le 28/12).
