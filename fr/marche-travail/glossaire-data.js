// ppg-optimize v1 : glossaire des infobulles, externalisé (un téléchargement, mis en cache).
// Le JSON entre les bornes est identique, octet pour octet, au bloc inline retiré des pages.
// >>> glossaire-json
const SOCLE_GLOSSAIRE =
{
  "impot-capitation": {
    "terme": "Impôt de capitation",
    "definition": "Impôt direct forfaitaire par tête de l'époque coloniale. En Côte d'Ivoire, un arrêté du 14 mai 1901 le fixe à 2 francs 50 par an pour chaque habitant indigène de plus de dix ans ; les comptes du budget local le désignent comme « impôt personnel »."
  },
  "droits-constates": {
    "terme": "Droits constatés",
    "definition": "Dans les comptes définitifs du budget local, montant des droits que la colonie a acquis au cours de l'exercice, qu'ils aient été encaissés ou non. Les droits constatés, diminués des recouvrements effectués, donnent les titres restant à recouvrer."
  },
  "budget-local": {
    "terme": "Budget local",
    "definition": "Budget propre d'une colonie de l'Afrique occidentale française, distinct du budget général de la fédération. Celui de la Côte d'Ivoire reçoit notamment les impôts perçus sur rôles : impôt personnel, impôt foncier, patentes et, à partir de 1933, impôt sur le revenu."
  },
  "its": {
    "terme": "Impôt sur les traitements, salaires, pensions et rentes viagères",
    "definition": "Impôt unique et progressif frappant les revenus salariaux en Côte d'Ivoire depuis 2024. Il résulte de la fusion de trois anciens impôts cédulaires (impôt sur salaire, contribution nationale et impôt général sur le revenu). Son barème mensuel comporte six tranches, de 0 % à 32 %."
  },
  "impot-cedulaire": {
    "terme": "Impôt cédulaire",
    "definition": "Impôt frappant séparément chaque catégorie (cédule) de revenu. Hérité du modèle français (lois de 1914-1917), ce système précède l'impôt synthétique sur le revenu global. Jusqu'en 2023, les salaires ivoiriens supportaient trois cédules distinctes, fusionnées depuis dans l'ITS."
  },
  "igr": {
    "terme": "Impôt général sur le revenu",
    "definition": "Ancien impôt progressif coiffant les impôts cédulaires sur les salaires, calculé sur un système de parts (quotient familial). Supprimé sur les salaires par la réforme de 2024, qui l'a fondu dans l'ITS et a remplacé son quotient familial par une réduction d'impôt pour charges de famille."
  },
  "quotient-familial": {
    "terme": "Quotient familial",
    "definition": "Mécanisme de parts modulant l'impôt selon la composition du foyer (conjoint, enfants à charge). Il régissait l'ancien IGR ivoirien ; la réforme de 2024 l'a remplacé, pour les salaires, par une réduction d'impôt forfaitaire selon la situation de famille."
  },
  "ricf": {
    "terme": "Réduction d'impôt pour charges de famille",
    "definition": "Réduction imputée sur l'impôt brut selon la situation de famille du salarié, instaurée par la réforme de 2024. Elle remplace le quotient familial de l'ancien IGR : l'allègement familial n'agit plus sur la base imposable mais directement sur le montant de l'impôt."
  },
  "tva": {
    "terme": "Taxe sur la valeur ajoutée",
    "definition": "Impôt général sur la consommation, assis sur la valeur ajoutée à chaque stade et supporté in fine par le consommateur. En Côte d'Ivoire : taux normal de 18 % et taux réduit de 9 %, codifiés au Code général des impôts ; seules les entreprises au régime réel (chiffre d'affaires supérieur à 200 M FCFA) la facturent."
  },
  "taux-reduit": {
    "terme": "Taux réduit (TVA)",
    "definition": "Taux de TVA inférieur au taux normal, appliqué à certains biens limitativement énumérés par l'article 359 du Code général des impôts ; en Côte d'Ivoire, 9 % pour le lait, les pâtes de blé dur à 100 %, les produits pétroliers, la viande et le riz de luxe."
  },
  "tarif-exterieur-commun": {
    "terme": "Tarif extérieur commun",
    "definition": "Droit de douane uniforme appliqué par les États d'une union douanière aux importations hors zone. Le TEC de la CEDEAO, appliqué en Côte d'Ivoire depuis 2015, comporte cinq bandes : 0 %, 5 %, 10 %, 20 % et 35 %."
  },
  "annee-de-base": {
    "terme": "Année de base",
    "definition": "Année de référence des comptes nationaux : les prix de cette année servent à mesurer le PIB en volume et la structure de l'économie y est figée. Elle est périodiquement actualisée. En Côte d'Ivoire, la base est passée de 1996 à 2015."
  },
  "rebasing": {
    "terme": "Changement de base",
    "definition": "Rénovation des comptes nationaux qui actualise l'année de base (et parfois le système comptable). En Côte d'Ivoire, le passage à la base 2015 (SCN 2008), annoncé en mars 2020, a relevé le PIB d'environ +38,2 %. Un changement de base crée une rupture dans les séries."
  },
  "scn": {
    "terme": "Système de comptabilité nationale",
    "definition": "Cadre international normalisant la mesure du PIB et des agrégats. La Côte d'Ivoire est passée du SCN 1993 (base 1996) au SCN 2008 (base 2015)."
  },
  "prelevements-communautaires": {
    "terme": "Prélèvements communautaires",
    "definition": "Prélèvements additionnels aux droits de douane finançant les institutions régionales. En Côte d'Ivoire : redevance statistique (1 %), prélèvement communautaire de la CEDEAO (0,5 %), prélèvement communautaire de solidarité de l'UEMOA (0,8 %) et prélèvement de l'Union africaine (0,2 %)."
  },
  "tofe": {
    "terme": "Tableau des opérations financières de l'État",
    "definition": "Présentation synthétique des recettes, des dépenses et du financement de l'État selon les normes des finances publiques. En Côte d'Ivoire, il est diffusé par la BCEAO (base EDEN) et sert de cadre comptable pour situer chaque impôt dans les recettes publiques."
  },
  "prelevements-obligatoires": {
    "terme": "Prélèvements obligatoires",
    "definition": "Ensemble des impôts, taxes et cotisations sociales effectivement versés aux administrations publiques, sans contrepartie directe. Dans le plan comptes nationaux, ils réunissent les catégories « recette fiscale » et « cotisation »."
  },
  "pression-fiscale": {
    "terme": "Pression fiscale",
    "definition": "Rapport entre les recettes fiscales (ou les prélèvements obligatoires) et le produit intérieur brut, exprimé en pourcentage. Il mesure le poids du prélèvement public dans l'économie ; un ratio incluant les dons en constitue un majorant."
  },
  "droits-enregistrement": {
    "terme": "Droits d'enregistrement",
    "definition": "Impôt perçu par l'administration de l'Enregistrement lorsqu'un acte ou une opération est présenté à la formalité de l'enregistrement : ventes et échanges d'immeubles, baux, cessions de fonds de commerce, actes de sociétés, successions et donations. Il est proportionnel, progressif ou fixe selon la nature de l'acte (Code général des impôts, Livre des droits d'enregistrement)."
  },
  "droit-mutation": {
    "terme": "Droit de mutation",
    "definition": "Droit d'enregistrement dû sur le transfert de propriété, ou d'un élément du droit de propriété, d'un bien. La mutation est à titre onéreux quand elle se fait moyennant un prix (vente, échange, bail) ; à titre gratuit quand elle se fait sans contrepartie (succession, donation)."
  },
  "droit-fixe": {
    "terme": "Droit fixe d'enregistrement",
    "definition": "Droit d'enregistrement d'un montant forfaitaire, indépendant de la valeur de l'acte, par opposition au droit proportionnel, qui est un pourcentage d'une base (prix, valeur, loyers). Il frappe notamment les ventes et les baux de meubles et les actes que la loi ne tarife pas autrement ; il est de 25 000 francs CFA depuis 2024."
  },
  "credit-bail": {
    "terme": "Crédit-bail immobilier",
    "definition": "Financement par lequel un établissement (le crédit-bailleur) acquiert un immeuble et le loue à une entreprise (le preneur), qui peut en devenir propriétaire en levant une option d'achat au terme du contrat. Depuis 2012, ses trois opérations (acquisition par le crédit-bailleur, loyers, levée d'option) ont des droits d'enregistrement réduits."
  }
}
;
// <<< glossaire-json
(function () {
  if (document.getElementById("glossaire-infobulles")) return;
  const bloc = document.createElement("script");
  bloc.type = "application/json";
  bloc.id = "glossaire-infobulles";
  bloc.textContent = JSON.stringify(SOCLE_GLOSSAIRE);
  document.head.appendChild(bloc);
})();
