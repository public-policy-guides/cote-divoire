# Inventaire des sources coloniales propres à la Côte d'Ivoire (JO de la colonie, budgets locaux, textes fiscaux)

Sondage du 2026-12-22, sans dépouillement de montants. Statuts : **verifie** = page ouverte (OCR ALTO lu via
`gallica_openapi.py`) ; **annonce** = cité par un tiers ou lu seulement dans un résultat de recherche ;
**introuvable** = cherché, non trouvé. Plan : `periode-coloniale-plan.md` (étape 4).

**Mutualisation.** Tout ce qui est fédéral (JO de l'AOF, budget général AOF cb412724736, Comité monétaire, annuaires
AOF, méthode d'accès Gallica, OldNews) est dans `senegal/docs/notes/inventaire-budgets-coloniaux.md` et
`textes-fiscaux-coloniaux.md` : **non recopié ici**. Cette note ne porte que le propre à la colonie de Côte d'Ivoire.
Méthode d'accès : celle de la note sénégalaise (`gallica_openapi.py`). Ajout : la page de sélection Gallica « Presse de
l'ex-AOF » renvoie aujourd'hui un défi Cloudflare ; les notices `cb…` se trouvent par **catalogue.bnf.fr**
(`rechercher.do?motRecherche=…`, lisible en curl, les liens `ark:/12148/cb…` sont dans le HTML ; la notice dit
« Consulter en ligne » quand il y a un exemplaire Gallica).

## Q1. Journal officiel de la Côte d'Ivoire (JOCI) : numérisé en partie (verifie)

| Série | Notice (cb) | Gallica | Statut |
|---|---|---|---|
| Journal officiel de la ["puis" de la République de] Côte-d'Ivoire, Grand-Bassam puis Abidjan, 1895 – 29 nov. 1958 ; 6 déc. 1958 → | **cb32802066f** | **1899-1920** (service Issues : fascicules de 1899 à 1920, bimensuels « 1er et 15 »). Notice : cote numérique NUMP-29228 ; papier Tolbiac FOL-LC12-347 (lacunes : jusqu'à 1927, puis 1930-1958 ; 1895-1941 incomplet) | **verifie** (années par `fascicules`, texte lu : voir Q3) |
| Journal officiel de la Côte d'Ivoire… (1895-…) | cb338841273 | non | notice sans exemplaire Gallica |
| Feuille d'avis, supplément au JO de la CI (1946) | cb32774483w | non (Issues 404) | indice |
| JO de la République de Côte d'Ivoire (après 1960) | cb344679241 ; édition complémentaire 1981 : cb34467925c | non | hors période |

- **Années Gallica : 1899-1920** ; 1895-1898 et **1921-1958 non numérisés** sur Gallica (Issues : seulement 1899-1920).
  Le n° 1 du 1er janvier 1899 porte « Cinquième Année » : le JOCI a bien commencé en 1895 (vue 5 de `bd6t5360798b`).
  Exemples d'arks de fascicules : 1899 `bd6t5360798b` (1er janv.) ; 1901 `bd6t5360859n` (15 juil.) ; 1905 `bd6t53586590` ;
  1920 `bd6t5358584t`. Liste complète : `uv run --script …/gallica_openapi.py fascicules cb32802066f <année>`.
  Les fascicules sont courts (6 à 12 vues) ; le **sommaire est en vue 1**.
- **1921-1958** : exemplaire papier ANOM BIB AOM 50111 (« JO de la Côte d'Ivoire, 1895-1985 », contient les actes de la
  Haute-Volta 1948-1953) ; BnF Tolbiac FOL-LC12-347. Aussi à ANOM : **Bulletin officiel de la Côte d'Ivoire 1900-1908**
  (BIB AOM 50111). Source : page ANOM « Afrique : monographies, presse et publications officielles » (lue). HathiTrust
  (notice 101730208) et Google Books (id Uq8IUh1AwfoC, année 1937, NYPL) indexent des volumes : **non ouverts** (annonce).
- Le JO sous abonnement (SGG) ne couvre pas la période coloniale (`corpus-jo-sgg.md`).
- Constat : le JOCI colonial 1899-1920 est **libre et lisible à l'OCR**, contrairement au JO du Sénégal (non numérisé).
  Le balayage par plein texte du JOCI n'existe pas (`chercher` ne marche que sur des volumes `bpt6k…`, il a répondu
  vide sur les fascicules `bd6t…`) : retrouver un texte demande de lire les sommaires (vue 1) fascicule par fascicule
  (~8 s par fascicule ; 7 sommaires lus de 1902 avant arrêt du balayage).

## Q2. Budget local de la colonie et comptes définitifs

**Particularité ivoirienne : un seul budget local** (pas la double structure « Service local / Pays de protectorat » du
Sénégal avant 1920) ; le titre porte « Côte d'Ivoire, Service local » en 1912. Pas de budget annexe de territoire à
inclure pour les impôts (annexes : Port d'Abidjan, chemin de fer).

### Notices (verifie : notices lues sur catalogue.bnf.fr)

| Série | Notice (cb) | Exemplaires BnF | Années Gallica (date = 1er exercice du volume) |
|---|---|---|---|
| **Compte définitif des recettes et des dépenses du budget local de la Côte d'Ivoire**, Bingerville puis Abidjan, Impr. du gouvernement, 1904-1954 | **cb41280719z** | NUMP-20470 et Tolbiac FOL-LK19-404 : **1901-1904 ; 1906-1915 ; 1917-1921 ; 1923-1924 ; 1928-1940 ; 1942-1943 ; 1945-1954** | **1901, 1903, 1904, 1909, 1912, 1915, 1917, 1923, 1924, 1928, 1929, 1933, 1937, 1942, 1945, 1950** |
| Exercice 1949, compte définitif du budget local (Abidjan, 1952) | **cb33884125d** | Tolbiac FOL-LK19-404 (1949) seulement | **non numérisé** (Issues 404) |
| Budget annexe du Port d'Abidjan, compte définitif | cb41275838h | Tolbiac 8-LK19-960 (1951-1956) | non |
| Chemin de fer de la Côte d'Ivoire, budget unique d'exploitation (1912-1933) | cb327831982 | — | non sondé |

Arks par volume (service Issues, verifie) : 1901 `bpt6k14220981` ; 1903 `bpt6k1422099f` ; 1904 `bpt6k1422100n` ;
1909 `bpt6k14221012` ; 1912 `bpt6k1422102g` ; 1915 `bpt6k1422103w` ; 1917 `bpt6k14221049` ; 1923 `bpt6k1422105q` ;
1924 `bpt6k14221064` ; 1928 `bpt6k1422107j` ; 1929 `bpt6k1422108z` ; 1933 `bpt6k1422109c` ; 1937 `bpt6k1189428v` ;
1942 `bpt6k11894298` ; 1945 `bpt6k1189430x` ; 1950 `bpt6k1189431b`.

**Trous du BnF lui-même** (la notice ne signale pas ces exercices : pas de volume, ni papier ni numérique) : **1916,
1922, 1925-1927, 1941, 1944**, puis **tout après 1954**. Ces exercices sont à chercher hors BnF (ANOM, Archives
nationales de Côte d'Ivoire, CAEF).

### Table année × source (années de référence du plan sénégalais)

« Vue » = numéro de vue de l'API. Les volumes regroupent plusieurs exercices (le volume 1937 contient 1937-1940 ;
le volume 1950 contient 1950-1954) : la date Gallica est une borne inférieure.

| Année | Compte définitif local (Gallica) | Récap. des recettes par article (verifie, non dépouillé) | Remarque |
|---|---|---|---|
| **1913** | **Non trouvé comme exercice.** Volume 1912 `bpt6k1422102g` (315 vues) : titre « Exercice 1912 » (vue 11) ; `chercher` « exercice 1913 / 1914 » ne ramène que 1912. Le volume suivant est 1915 `bpt6k1422103w`. | Pour 1912 : recettes par article vues 21-26 (droits d'enregistrement, droits de place, etc.) | 1913 et 1914 pourraient manquer en ligne bien que la notice les couvre : à confirmer en ouvrant les volumes 1912 et 1915. Proxy : 1912 (recette totale 7.265.258,71 F, vue 13). |
| **1925** | **Absent** (BnF : 1923-24 puis 1928). Volume 1924 `bpt6k14221064` (103 vues) : compte 1924, avec comparaison 1922-1924 | 1924 : « Impôts perçus sur rôles, art. 1 Impôt personnel » vue 17 ; récap. vue 15-18 | Proxy : 1924 ; trou 1925-1927 à documenter, pas à combler. |
| **1937** | `bpt6k1189428v` (675 vues) ; exercice 1937 vues 11-~250 ; 1938 à partir de la vue ~250 ; 1940 vue ~579 | **1937 : « IMPOTS PERÇUS SUR ROLES », vues 27-29 (p. 15 s.)** ; 1938 : détail des recettes vue 257 ; 1940 : vue 579 | IR local : présent dès le compte 1933 (Q3). |
| **1949** | **Compte 1949 non numérisé** (cb33884125d, Tolbiac seulement). Volume 1945 `bpt6k1189430x` (469 vues) contient **1945 puis 1949** (vue 384 : « Compte définitif 1949 », détail des recettes) | 1945 : vue 21 (taxes assimilées aux impôts directs) ; 1949 : vues 384-385 | **Correction à vérifier** : la recherche « exercice 1949 » dans ce volume n'est tombée que sur 1945 ; mais le plein texte « impôt cédulaire » renvoie la vue 384 titrée 1949 : le volume 1945 contient donc bien 1949. Ouvrir avant saisie. |
| **1955** | **Absent** : la notice s'arrête à 1954. Volume 1950 `bpt6k1189431b` (545 vues) : 1950-1954 (restes à recouvrer 1954 vues 512-522 ; « impôts perçus sur rôles » 1954 total 189.853.158 F, vue 526, à relire) | vue 526 | Proxy : 1954. Budget du Territoire 1955 : Archives de Côte d'Ivoire / ANOM / JO (non numérisés). |
| **1959** | **Absent** | — | Seuls les rapports du Comité monétaire (cf. note sénégalaise, § 3) donnent un total ; la CI n'a pas été lue ici. |

### ANOM (non numérisé, annonce)

- Série **CIV IX** : budgets de la colonie, p. ex. CIV IX 18 « Budget 1895 » (cité par `periode-coloniale-plan.md`,
  non revérifié ici). Le fonds Côte d'Ivoire (FRANOM_00080, PDF d'inventaire) a été **inaccessible** (le serveur
  anom.archivesnationales.culture.gouv.fr a rendu un fichier vide à l'essai) : ne pas affirmer le contenu de CIV IX
  sans ouvrir l'inventaire (à la salle de lecture ou via la recherche par fonds sur le site des ANOM).
- Le JO de la Côte d'Ivoire papier 1921-1958 et le Bulletin officiel 1900-1908 : BIB AOM 50111.

## Q3. Textes fiscaux propres à la colonie

### Capitation (impôt de capitation sur les indigènes) : **texte fondateur verifie**

| Texte | Référence | Où lu | Statut |
|---|---|---|---|
| **Arrêté « établissant un impôt de capitation sur les indigènes à la Côte d'Ivoire »**, Bingerville, **14 mai 1901** (signé Clozel, gouverneur p. i.) | JO de la Côte d'Ivoire, 7e année, **n° 13, 15 juillet 1901**, p. 1-2 (publié **deux mois après sa signature**) | Gallica, fascicule `bd6t5360859n`, **vues 1-2** | **verifie** (lu sur pièce) |
| Délibération du Conseil d'administration, **13 mai 1901** | visée par l'arrêté | idem | verifie (visa) ; texte propre non trouvé |
| Arrêté « établissant un droit de colportage », Bingerville, 22 mai 1901 | même fascicule, vues 2-3 (patente des colporteurs : droit fixe de 2 F) | idem | verifie |
| Décret du 5 décembre 1899 abrogeant les décrets du 11 août 1897 (droits de douane et de consommation à la CI), promulgué à Bingerville le 29 juin 1901 | même fascicule, vue 1 (rapport Decrais cite la convention franco-britannique du 14 juin 1898, loi du 5 juin 1899) | idem | verifie (fédéral/colonial : contexte douane) |

Contenu lu de l'arrêté du 14 mai 1901 : art. 1 : « impôt de capitation sur les indigènes », dû par « chaque habitant
indigène, homme, femme, enfant âgé de plus de dix ans », **2 F 50 par an** ; art. 2 : rôles préparés par les
administrateurs de cercle, approuvés par le Gouverneur en Conseil d'administration ; art. 3 : perçu par les chefs de canton
ou de village ; art. 4 : paiement en monnaie ayant cours légal, mais or, ivoire, caoutchouc et produits du cru acceptés selon
une mercuriale ; art. 6 : remise aux chefs jusqu'à **25 %** des sommes recouvrées. Visas : ordonnance du 7 septembre 1840
(rendue applicable à la CI par décret du 10 mars 1893) ; décret du 30 janvier 1867. Notes : (a) la date « 14 mai » est
confirmée par la signature ; l'OCR de la date donne « 1001 », lecture « 1901 » certaine par le contexte ; (b) deux sources
secondaires donnent des dates erronées ou voisines (« 21 mai 1901 » : cours d'histoire en ligne ; « 14 mai 1901 » : revue
*Locus*, JOCI cité) : **retenir le 14 mai 1901**. Le décret du 30 janvier 1867 n'est pas décrit ici (hors sujet : à vérifier,
probablement le régime financier des colonies).
Contexte (annonce) : loi de finances du 13 avril 1900 (autonomie financière des colonies, création de l'impôt
de capitation) — résumé d'AfricaBib de l'article « L'impôt de capitation en Côte d'Ivoire de 1901 à 1908 », non lu en entier.
Le terme « impôt personnel » apparaît dans les comptes (art. 1 des « impôts perçus sur rôles », 1924, 1937) :
**même impôt, nom budgétaire** (cf. note sénégalaise).

### Modifications et textes ultérieurs de la capitation : **annonce**

- **Relèvement des taux** : le compte 1937 (vue 27, p. 15) l'attribue à « la dévaluation du franc » ; et
  (vue 363, p. 17, exercice 1939) « un recensement plus exact et un réaménagement des taux de l'impôt de capitation
  indigène dans plusieurs circonscriptions » ; la date « au 1er janvier 1939 » porte sur l'émission complète des rôles
  numériques de capitation, **pas** sur le réaménagement (relu le 2026-12-22) : **verifie** pour la phrase, textes d'application **introuvables** (non cherchés dans le
  JOCI 1921-1958, non numérisé).
- Arrêtés de 1902-1920 (taux, tarifs par cercle, mercuriales, Angoulvant 1908-1916) : **introuvables en plein texte** ;
  sommaires 1902 seulement partiellement balayés (7 fascicules, aucune capitation). Piste : l'article « L'impôt de
  capitation en Côte d'Ivoire de 1901 à 1908 » (AfricaBib RID 189081937, 187573050) et *Révoltes fiscales…* (periodicos.ufjf.br,
  cite le JOCI) donnent les références à ouvrir dans `cb32802066f`.
- Après 1920 : pas de source libre (JOCI 1921-1958 non numérisé).

### Autres contributions propres à la colonie

| Contribution | Indice | Statut |
|---|---|---|
| **Patentes** (colporteurs, 22 mai 1901) | JOCI 15 juil. 1901 (verifie) ; arrêté « patente… à la Côte d'Ivoire, art. 3 ‘La patente est personnelle…’ » dans le JOCI du 31 janv. 1902 (`bd6t5360943b`, vue 3-4 environ) | verifie pour la lecture d'un extrait, non analysé |
| **Impôt sur le revenu** local | Compte définitif 1937 : « Article 1er. IMPOTS PERSONNELS : Impôt personnel ; **Impôt sur le revenu** » dans le détail des recettes de **1938** (vue 257, p. 86) et **1940** (vue 579, p. 82), avec « Taxe additionnelle à l'impôt personnel » et « Prestations rachetées en argent » ; **taxe sur le chiffre d'affaires** (vue 580, 1940) | **verifie** pour l'existence de la ligne budgétaire en 1938-1940 ; **CORRIGÉ le 2026-12-22, lu à l'image : la ligne existe dès 1933.** Compte 1932 (`bpt6k1422108z`, vue 567, p. 66) : art. 1 « Impôt personnel » = impôt personnel sur les indigènes, sur les européens, prestations — **ni IR ni contribution personnelle mobilière**. Compte 1933 (`bpt6k1422109c`, vue 78, p. 72) : § 4 « Contribution personnelle mobilière » (prévu 200 000, recouvré 100 342,85) et § 5 « **Impôt sur le revenu** » (prévu 500 000 ; droits 403 819,15 ; recouvré 327 873,62). Présente ensuite en 1934 (vue 222, p. 72 ; exposé du compte 1934, vue 167, p. 11 : « légères plus-values… au titre de la contribution personnelle mobilière et de l'impôt sur le revenu »), 1936 (vue 522, p. 76), 1937 (`bpt6k1189428v`, vue 87, p. 82 : prévu 450 000, droits 905 902,25, recouvré 622 248,61), 1938, 1940. L'exposé 1937 (vue 27, p. 15) ne la cite pas : il ne fallait pas en conclure qu'elle manquait ; compte 1940, exposé (vue 522, p. 17) : restes à recouvrer « en très grande partie au titre de l'impôt sur le revenu », dus au retard d'émission des rôles (pénurie de personnel des Contributions directes, ménagements pour les mobilisés) ; **impôt sur le revenu des valeurs mobilières institué en 1940** (vue 524, p. 19, lu à l'image : l'OCR donne « 1910 ») ; texte instituant **introuvable** (JOCI 1921-1958 non numérisé) ; première année au budget : **1933** (absente du compte 1932, présente au compte 1933). Montants lus à l'image ci-dessus (1933, 1937). |
| Impôt foncier / propriété non bâtie ; taxe sur propriétés non mises en valeur | compte 1937-38 (vues 28, 257) | verifie (titres) |
| Prestations / taxe représentative des prestations | idem | verifie (titres) |
| Cédulaire / « taxes assimilées aux impôts directs » | compte 1945 (vue 21), 1949 (vue 384-385) | verifie (titres) ; texte non cherché |

Équivalent de la **délibération sénégalaise du 15 déc. 1932** : **aucun texte équivalent établi**. La différence
institutionnelle est vérifiée : le Sénégal avait un Conseil colonial **élu** (décret du 4 déc. 1920) ; la Côte d'Ivoire
avait un **Conseil d'administration**, organe **nommé et purement consultatif**, présidé par le gouverneur (l'arrêté de 1901
vise sa délibération du 13 mai 1901 ; un « Rapport en Conseil d'administration, séance du 30 août 1941 » ouvre un compte :
`bpt6k1189428v`, vue 512). Décret du 4 déc. 1920 (réorganisation des conseils d'administration, notamment de la CI) et
**décret du 30 mars 1925** (collèges électoraux indigènes ; réorganisation des conseils d'administration, trois membres
indigènes désignés pour la CI) : **annonce**, d'après mjp.univ-perp.fr/constit/aof.htm (JORF 9 déc. 1920 p. 20242 ; JORF
5 avr. 1925 p. 3461), non ouverts. Assemblée élue après 1945 (conseil général 1946, assemblée territoriale 1952) : **non vérifié ici**.
Hypothèse non prouvée : l'impôt sur le revenu local, présent au budget **dès 1933** (corrigé le 2026-12-22), aurait été
établi par **arrêté du gouverneur** (Conseil d'administration consulté), fin 1932 ou en 1933, comme l'IR du Sénégal
(délibération du 15 décembre 1932). À chercher : arrêtés locaux 1932-1933 (JOCI non numérisé ; exposés des motifs des
budgets primitifs 1933, non sondés).

## Reports et lacunes

- Ouvrir les volumes 1912 et 1915 (exercice 1913 ?) et le volume 1945 (exercice 1949 ?) pour fixer les exercices contenus.
- Lire l'art. 1 « impôts personnels » 1937-1940 (vues 27-29, 257, 579) : savoir si l'impôt sur le revenu est mentionné en 1937.
- Balayage des sommaires du JOCI 1902-1920 pour les arrêtés de la capitation (script de balayage ~8 s/fascicule ;
  ≈ 450 fascicules). **Fiche rejouable proposée** : id `ci-capitation-arretes-1902-1920`, objet : arrêtés modifiant l'arrêté
  du 14 mai 1901 ; où : Gallica `cb32802066f` ; requêtes lancées : `fascicules` 1901-1903 + sommaires de 1902 (jan.-avr.),
  lecture de 7 fascicules (1901-juil., 1902-janv.-avril) ; couverture : 1901 (n° 9-14) et début 1902 ; passe du 2026-12-22.
- Inventaire ANOM FRANOM_00080 (CIV IX) : non ouvert (PDF vide). À reprendre à la main.
- Exercices absents du BnF : 1916, 1922, 1925-27, 1941, 1944, et 1955-1959 : Archives nationales de Côte d'Ivoire (Abidjan),
  ANOM, CAEF. Budget local 1955-1959 : peut-être publié au JO de la Côte d'Ivoire (non numérisé) et dans les rapports
  parlementaires sur le budget de la France d'outre-mer (non sondés).
- Pistes non suivies : HathiTrust 101730208 / Google Books (JOCI 1937) ; Archives de la Côte d'Ivoire ; articles de
  l'AfricaBib (capitation 1901-1908) ; Bulletin officiel de la CI 1900-1908 (ANOM) ; Annuaire de la CI ; thèse KOBI (UFHB) ;
  « Aux origines de la nation ivoirienne » (L'Harmattan, impôt de capitation 1901, cité d'après ANCI) ; `Guide du commerce et
  de la colonisation à la Côte d'Ivoire` (1910, Gallica `bpt6k5784464f`, arrêtés de la colonie reproduits : à lire pour les
  tarifs fiscaux).

## À verser au registre commun (sources-afrique-ouest/sources/registre.yml)

Entrées **proposées**, non écrites, section `cote_d_ivoire`, accès par `gallica_openapi.py` (403 sur le site) :

1. `gallica_joci_cb32802066f` : Journal officiel de la Côte d'Ivoire, notice BnF cb32802066f ; Gallica **1899-1920** ;
   statut `verifie` (texte lu, 15 juil. 1901) ; 1895-1898 et 1921-1958 non numérisés ; papier ANOM BIB AOM 50111,
   Tolbiac FOL-LC12-347.
2. `gallica_budget_local_ci_cb41280719z` : Compte définitif du budget local de la Côte d'Ivoire ; Gallica 16 volumes (1901…
   1950, exercices 1901-1904 ; 1906-1915 ; 1917-21 ; 1923-24 ; 1928-40 ; 1942-43 ; 1945-54 selon la notice) ; statut
   `verifie` (volumes 1912, 1924, 1937, 1945, 1950 ouverts) ; trous BnF : 1916, 1922, 1925-27, 1941, 1944, ≥ 1955.
3. `bnf_compte_1949_ci_cb33884125d` : exercice 1949, papier seulement (Tolbiac FOL-LK19-404), `annonce`.
4. `bnf_budget_annexe_port_abidjan_cb41275838h` et `bnf_chemin_fer_ci_cb327831982` : budgets annexes, `annonce`.
5. `anom_joci_bib_aom_50111` : JOCI 1895-1985 et Bulletin officiel de la CI 1900-1908 (papier) ; ANOM série CIV IX
   (budgets) : `annonce`, inventaire FRANOM_00080 inaccessible à l'essai.
6. **Méthode** : catalogue.bnf.fr `rechercher.do?motRecherche=` en curl donne les notices cb… et les arks (page « presse de
   l'ex-AOF » de Gallica bloquée le 2026-12-22) ; le service Issues répond 404 pour les années absentes (boucler sur les
   années listées dans la notice) ; `chercher` inopérant sur les fascicules `bd6t…`.

## Références candidates

```json
[
  {
    "id": "ci-arrete-capitation-1901",
    "type": "legislation",
    "title": "Arrêté du 14 mai 1901 établissant un impôt de capitation sur les indigènes à la Côte d'Ivoire",
    "container-title": "Journal officiel de la Côte d'Ivoire",
    "issue": "13",
    "page": "1-2",
    "issued": {"date-parts": [[1901, 7, 15]]},
    "jurisdiction": "Colonie de la Côte d'Ivoire",
    "URL": "https://gallica.bnf.fr/ark:/12148/bd6t5360859n"
  },
  {
    "id": "ci-compte-definitif-1929-1932",
    "type": "report",
    "title": "Compte définitif des recettes et des dépenses du budget local de la Côte d'Ivoire, exercices 1929 à 1932",
    "publisher": "Imprimerie du gouvernement",
    "URL": "https://gallica.bnf.fr/ark:/12148/bpt6k1422108z"
  },
  {
    "id": "ci-compte-definitif-1933-1936",
    "type": "report",
    "title": "Compte définitif des recettes et des dépenses du budget local de la Côte d'Ivoire, exercices 1933 à 1936",
    "publisher": "Imprimerie du gouvernement",
    "URL": "https://gallica.bnf.fr/ark:/12148/bpt6k1422109c"
  },
  {
    "id": "ci-compte-definitif-1937-1940",
    "type": "report",
    "title": "Compte définitif des recettes et des dépenses du budget local de la Côte d'Ivoire, exercices 1937 à 1940",
    "publisher": "Imprimerie du gouvernement",
    "URL": "https://gallica.bnf.fr/ark:/12148/bpt6k1189428v"
  }
]
```
