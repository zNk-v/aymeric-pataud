/**
 * TREK'ADVENTUR, la gamme outdoor de Marie de Livinhac.
 * Faits donnés par Aymeric les 16 et 17 décembre 2026 : trente recettes, sa
 * photo au recto et au verso de chaque emballage, aucune huile essentielle,
 * plats en vente, entrées et desserts début 2027.
 *
 * Étiquettes des plats reçues le 18 décembre 2026 (WeTransfer « Plats ») :
 * seize plats, tous en vente. Le même jour, Aymeric a demandé de retirer les
 * visuels des entrées et des desserts tant qu'ils ne sont pas sortis. Le texte
 * annonce toujours leur arrivée début 2027.
 * À leur sortie, les ajouter à TREK_LABELS avec leur propre `kind`.
 */
export const TREK = {
  name: "TREK'ADVENTUR",
  partner: "Marie de Livinhac",
  recipes: 30,
  shop: "https://www.mariedelivinhac.com/nos-produits?usage=outdoor",
  status:
    "Les seize plats sont en vente. Les entrées et les desserts arrivent début 2027.",
};

type TrekLabel = { name: string; kind: string; image: string };

const plat = (name: string, file: string): TrekLabel => ({
  name,
  kind: "Plat",
  image: `/images/trek/${file}.webp`,
});

/** Ordre : l'aligot d'abord (il ouvre le bloc de l'accueil), puis le terroir. */
export const TREK_LABELS: TrekLabel[] = [
  plat("Aligot d'Aveyron", "aligot"),
  plat("Estofinade aveyronnaise", "estofinade"),
  plat("Truffade auvergnate", "truffade"),
  plat("Tartiflette savoyarde", "tartiflette"),
  plat("Bœuf bourguignon et ses pâtes", "boeuf-bourguignon"),
  plat("Axoa de bœuf et son riz", "axoa-boeuf"),
  plat("Hachis parmentier", "hachis-parmentier"),
  plat("Lentilles au jambon", "lentilles-jambon"),
  plat("Risotto de poulet aux champignons et Cantal", "risotto-cantal"),
  plat("Risotto de poulet façon tikka masala", "risotto-tikka"),
  plat("Couscous poulet aux légumes", "couscous-poulet"),
  plat("Couscous aux légumes du soleil", "couscous-legumes"),
  plat("Chili con carne et son riz", "chili-con-carne"),
  plat("Chili sin carne et son riz", "chili-sin-carne"),
  plat("Dahl de lentilles au lait de coco et curry", "dahl-lentilles"),
  plat("Pâtes à la bolognaise", "pates-bolognaise"),
];
