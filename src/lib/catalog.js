import raw from '../data/products.gen.js';
import { catBySlug } from '../data/categories.js';


/** @type {any[]} */
export const allProducts = raw;
export const products = allProducts.filter((p) => !p.hidden);
export const byId = Object.fromEntries(products.map((p) => [p.id, p]));
export const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));

export const hasPrice = (p) => Number.isInteger(p.price) && p.price > 0;
export const discountPct = (p) =>
  hasPrice(p) && Number.isInteger(p.oldPrice) && p.oldPrice > p.price
    ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
export const catName = (p) => catBySlug[p.cat]?.name ?? '';
export const catVerified = (p) => !!catBySlug[p.cat]?.verified;

/** Sản phẩm liên quan: cùng danh mục trước, sau đó cùng nhóm. */
export function related(p, n = 4) {
  const group = catBySlug[p.cat]?.group;
  const same = products.filter((x) => x.id !== p.id && x.cat === p.cat);
  const near = products.filter((x) => x.id !== p.id && x.cat !== p.cat && catBySlug[x.cat]?.group === group);
  return [...same, ...near].slice(0, n);
}
