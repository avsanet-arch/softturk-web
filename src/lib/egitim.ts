// Eğitim videoları: hangi programa ait olduğu ve süre hesapları
import type { Video } from "./veri";

export type Program = {
  kod: string;
  ad: string;
  kisa: string;
  aciklama: string;
  ikon: string;
  sayfa?: string; // ürün tanıtım sayfası
  yakinda?: boolean;
};

export const PROGRAMLAR: Program[] = [
  { kod: "otel", ad: "Otel programı", kisa: "Otel, pansiyon, motel", ikon: "bina", sayfa: "/otel-programi", aciklama: "Kurulumdan gün sonuna, KBS'den raporlara kadar otel programının her ekranı." },
  { kod: "restoran", ad: "Restoran programı", kisa: "Restoran, kafe, QR menü", ikon: "kasik", sayfa: "/restoran-qr-menu", aciklama: "Adisyon, masa ve oda servisi, QR menü, mutfak ekranı, depo ve gün sonu." },
  { kod: "yurt", ad: "Yurt programı", kisa: "Öğrenci yurtları", ikon: "kimlik", sayfa: "/yurt-programi", yakinda: true, aciklama: "Öğrenci kayıt, oda-yatak yerleşimi, aidat ve veli bilgilendirme. Eğitim videoları hazırlanıyor." },
];

export const programKodu = (v: Pick<Video, "program" | "bolum">) => v.program || (/^restoran/i.test(v.bolum) ? "restoran" : "otel");
export const programBul = (kod: string) => PROGRAMLAR.find((p) => p.kod === kod);
export const programYolu = (kod: string) => `/egitim-videolari/program/${kod}`;

export function saniye(sure: string) {
  const p = sure.split(":").map(Number);
  if (p.some(isNaN)) return 0;
  return p.reduce((t, x) => t * 60 + x, 0);
}
export function toplamSure(l: { sure: string }[]) {
  const s = l.reduce((t, v) => t + saniye(v.sure || ""), 0);
  const dk = Math.round(s / 60);
  return dk >= 60 ? `${Math.floor(dk / 60)} sa ${dk % 60} dk` : `${dk} dk`;
}
