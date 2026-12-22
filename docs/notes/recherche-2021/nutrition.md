# Supplément nutritionnel 2021 (s15, ligne 4) — passe documentaire

Passe du 2026-12-22 (budget 30 min). Lecture seule ; aucune pièce versée au corpus.

## Verdict : **indécidable** (aucune source ne donne bénéficiaires ET valeur 2021)

Une absence de chiffre ne prouve pas l'absence du programme. La valeur nulle signalée (point 9 de la note CEQ) reste le repli ; elle ne doit pas se lire « aucun supplément distribué ».

**Question sans objet pour l'imputation (lu le 2026-12-22 sur les microdonnées)** : l'item est le code 5 de
`s15q01`, « Supplément alimentaire pour les enfants malnutrits » (questionnaire ménage vague 2, section 15,
`~/data/cote_d_ivoire/ehcvm/2021/documentation/civ_ehcvm2_qnr_men_excel_vague2.pdf` ; libellés de
`s15_me_civ2021.dta` et DDI microdata 6273). Il a été posé aux 12 965 ménages : 137 en ont entendu parler,
2 ont fait une demande, **aucun n'en a bénéficié** (`s15q05` = 1 : 0 ménage). Il n'y a donc personne à qui
imputer une valeur, quelle qu'elle soit. Le module ne relève d'ailleurs aucun montant (questions 15.01 à
15.13 : connaissance, demande, bénéfice, membres, fréquence, durée, date, difficultés). Les pistes
ci-dessous ne servent plus l'imputation ; elles ne serviraient qu'à documenter le dispositif dans le guide.

## Faits

| Fait | Source / page | Statut |
|---|---|---|
| LNS : 0 t prévue, **7 t distribuées** ; « Ready To Use Supplementary Food » 29 t prévues, 0 distribuée. Tableau des denrées rangé sous le résultat stratégique 02 (chocs) ; aucun bénéficiaire rattaché | PAM, *Côte d'Ivoire Annual Country Report 2021* (CI02), tableau « Annual Food Transfer », https://docs.wfp.org/api/documents/WFP-0000137855/download/ | vérifié sur pièce |
| 149 399 bénéficiaires en tout (prévu 217 500) ; programmes scolaires 119 343 (prévu 125 000, 95 %) ; transferts non conditionnels 29 758 (prévu 82 500) ; 12 554 bénéficiaires en espèces (prévu 90 000) | idem, p. 3-4 | vérifié |
| 119 300 écoliers, 613 écoles, repas chauds 95 jours | idem, résumé et résultat 01 | vérifié (à recouper avec cantines du RAP : non fait) |
| Dépenses 2021 en USD : résultat 01 4 708 650 ; **résultat 03 (nutrition) 100 247** (ressources disponibles 138 197) ; résultat 02 944 417. Pas de ventilation LNS | idem, p. 11 « Annual CSP Financial Overview » | vérifié ; coût de tout le résultat 03, pas du LNS |
| Aucun tableau de bénéficiaires par activité nutritionnelle (activité 02) ; seuls des indicateurs transversaux | idem | vérifié |
| 900 004 femmes et enfants ayant reçu des services de nutrition de base (cumul du projet, pas 2021) ; pas de valeur unitaire ; pas de ligne RUTF/suppléments dans le rapport (grep « RUTF », « supplement », « vitamin » : néant hors « Corporate Supplement ») | Banque mondiale, ICR00190 (P161770), https://documents1.worldbank.org/curated/en/099121724122513150/pdf/BOSIB-43c0d246-893f-4743-880f-cc25150b70e7.pdf | vérifié |

Dépenses PAM : le dollar n'est pas converti ici ; 100 247 USD pour le résultat 03 est de toute façon un plafond sans bénéficiaires.

## Pistes

1. **Intitulé s15 du questionnaire** : fait (2026-12-22), voir le verdict : code 5, aucun bénéficiaire déclaré.
2. **UNICEF 2021** : rapport pays (COAR) non obtenu. https://open.unicef.org/download-pdf?country-name=Cote+D%27Ivoire&year=2021 : HTTP 403. Une URL unicef.org/media/121436/… a renvoyé une image, pas le rapport. Non vérifié.
3. **PNN 2021** : non cherché.
4. **ISR P161770 2021-2022** : seul l'ICR (clôture) lu ; ISR non ouverts. Pages utiles : https://projects.worldbank.org/en/projects-operations/project-detail/P161770 ; restructuration https://documents.worldbank.org/en/publication/documents-reports/documentdetail/404211606815782097 (non lue).
5. **PAM** : fait (ci-dessus).

## Reports et lacunes

- Intitulé de l'item s15 : fait (code 5, aucun bénéficiaire).
- Codes 12, 13 et 14 de `s15q01` : présents dans les données (163, 141 et 59 ménages bénéficiaires non
  pondérés), **sans libellé** ni dans le fichier, ni dans la DDI, ni dans le questionnaire papier (qui
  s'arrête au code 11). À éclaircir auprès de l'INS ou du microdata Banque mondiale avant toute imputation.
- UNICEF COAR 2021 CI et Supply Division (prix unitaire RUTF, quantités commandées pour la Côte d'Ivoire) : accès manuel ; chercher aussi UNICEF Supply Catalogue / base « procurement » pays.
- PNN : rapport annuel 2021, annuaire statistique sanitaire 2021 (nombre d'enfants admis en prise en charge de la malnutrition aiguë sévère, ATPE).
- ISR P161770 de 2021-2022 (documents.worldbank.org).
- Recoupement cantines du RAP 2021 avec les 613 écoles du PAM : non fait.
- Hypothèse bornable, si l'utilisateur veut dépasser la valeur nulle : 7 t de LNS × prix unitaire UNICEF (source-cible : catalogue Supply Division) ; non calculée, faute de prix vérifié et de bénéficiaires.
