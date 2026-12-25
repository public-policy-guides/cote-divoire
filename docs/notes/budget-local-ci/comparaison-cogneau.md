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
| 1949 | 20 413,8 | 1 968,1 | 9,6 % (lecture CFA/CFA retenue ; 19,3 % si l'AOF était en francs métropolitains) |
| 1954/55 | 52 588,4 (1955) | 5 844,3 (1954) | 11,1 % (22,2 % idem) |

## Lecture et réserves
- 1913 et 1937 : mêmes francs (métropolitains) des deux côtés ; 13,5 % puis 19,6 % : ordre de grandeur **non vérifié** (aucune source du poids de la CI dans l'AOF ici).
- 1949 et 1954 : **unité lue dans l'annexe** (HAL hal-03105552, section « Prices », p. 26 du pdf imprimé ; texte extrait lignes 3740-3800) : les montants sont exprimés en « 1937 local currency » (déflatés par les indices de prix locaux après 1938, Banque mondiale 2017 après la guerre) ; le franc CFA (créé en décembre 1945) vaut 1,7 franc métropolitain, puis **2 francs métropolitains à partir de 1948**. Lecture retenue : AOF en **francs CFA** après 1945, donc comparable sans conversion au budget local ivoirien (en F CFA) : **9,6 % en 1949, 11,1 % en 1954/55**. La lecture « francs métropolitains » (19,3 % / 22,2 %) est écartée mais pas exclue : l'annexe note que les sources budgétaires sont « usually given in French francs » ; la conversion exacte appliquée à l'AOF après 1945 n'y est pas détaillée (non vérifié sur le classeur). La baisse 19,6 % → 9,6 % reste à expliquer (poids de la fédération, subventions de la métropole au budget général : AOF 1949, 29 F/hab de subventions de la France contre 0,9 en 1937).
- Périmètre : AOF « brut non consolidé » compte les subventions et transferts du budget général aux budgets locaux (double compte) ; le budget local ivoirien inclut la subvention du Gouvernement général (1913 : 1,9 M) et, en 1954, 489,5 M d'avances du Trésor et 422 M de virement interne (voir `recettes-1954.md`). Rapport donc **majoré**.
- Rien n'est écrit dans le guide : aucune série CI de Cogneau, et l'AOF relève de `socle-uemoa` (session Sénégal).

## Reports
- Confirmer l'unité (F CFA) de la série AOF 1946-1958 sur le classeur ou l'annexe « List of sources » avant d'utiliser 1949/1955.
- Recouper avec les PSE 2021-62 (CI 1949-2018, estimés 1949-59) si l'accord de diffusion est obtenu (relance prévue vers le 28/12).
