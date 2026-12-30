import { pageMeta } from "../seo";
import copy from "./copy.json";
export { copy };
export function meta(page: keyof typeof copy) {
  const { title, description } = copy[page];
  return pageMeta(page === "home" ? "/" : "/" + page + "/", title, description);
}
export const shop = [
  [
    "shop/a-prince-tailors-shop-front",
    "A. Prince Tailors storefront in Naranpura",
  ],
  ["shop/shop-interior-cutting-table", "Cutting table inside the shop"],
  ["formal-wear/trousers-on-rail", "Trousers hanging on the shop rail"],
];
export const covers = [
  "suit-navy",
  "jodhpuri-suit-beige",
  "koti-wine-with-kurta",
  "kurta-olive",
  "formal-shirt-sky-blue",
];
export const preview = [
  "suit-grey-tweed-3-piece",
  "kurta-mustard",
  "jodhpuri-suit-black",
  "koti-navy-with-kurta",
];
export const fabric = [
  "fabrics/fabric-collection-01",
  "Selection of tailoring fabrics",
];
export const steps = ["Fabric", "Measurement", "Trial", "Delivery"];
