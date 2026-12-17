/**
 * TREK'ADVENTUR, la gamme outdoor de Marie de Livinhac.
 * Faits donnés par Aymeric les 16 et 17 décembre 2026 : trente recettes, sa
 * photo au recto et au verso de chaque emballage, aucune huile essentielle,
 * plats en vente, entrées et desserts début 2027.
 *
 * Étiquettes reçues le 17 décembre 2026 : entrées, petits-déjeuners et
 * desserts seulement. Aucune étiquette de plat. Les visuels ci-dessous
 * annoncent donc toujours une sortie à venir, jamais un produit en rayon.
 * Au lancement, mettre à jour TREK.status et TREK_LABELS.
 */
export const TREK = {
  name: "TREK'ADVENTUR",
  partner: "Marie de Livinhac",
  recipes: 30,
  shop: "https://www.mariedelivinhac.com/nos-produits?usage=outdoor",
  status:
    "Les plats sont en vente. Les entrées et les desserts arrivent début 2027.",
};

export const TREK_LABELS = [
  {
    name: "Soupe aux lentilles",
    kind: "Entrée",
    status: "Début 2027",
    image: "/images/trek/soupe-lentilles.webp",
  },
  {
    name: "Taboulé",
    kind: "Entrée",
    status: "Début 2027",
    image: "/images/trek/taboule.webp",
  },
  {
    name: "Tiramisu spéculoos café",
    kind: "Dessert",
    status: "Début 2027",
    image: "/images/trek/tiramisu-speculoos.webp",
  },
  {
    name: "Crème aux fruits exotiques",
    kind: "Dessert",
    status: "Début 2027",
    image: "/images/trek/creme-fruits-exotiques.webp",
  },
];
