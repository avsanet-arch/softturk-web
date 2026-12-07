import type { Referans } from "./veri";

export function grupBul(r: Pick<Referans, "sektor" | "etiketler">) {
  const s = `${r.sektor} ${r.etiketler.join(" ")}`.toLocaleLowerCase("tr");
  if (/yazılım|program|uygulama|saas/.test(s)) return "Yazılım";
  if (/otel|konaklama|pansiyon|motel/.test(s) && !/rehber|portal/.test(s)) return "Otel ve konaklama";
  if (/rehber|portal|bilgi|içerik/.test(s)) return "Portal ve rehber";
  if (/turizm|transfer|tur/.test(s)) return "Turizm";
  return "Kurumsal";
}
