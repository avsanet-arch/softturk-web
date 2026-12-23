/** Paneldeki yazılara kodla gelenleri ekler; aynı kimlik ya da adres panelde varsa paneldeki kalır. */
export function yazilariBirlestir<T extends { id: string; slug: string }>(panel: T[], kod: T[]): T[] {
  const kimlik = new Set(panel.map((x) => x.id));
  const adres = new Set(panel.map((x) => x.slug));
  return [...panel, ...kod.filter((x) => !kimlik.has(x.id) && !adres.has(x.slug))];
}
