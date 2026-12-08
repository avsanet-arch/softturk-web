import { slugYap } from "./slug";

/** YouTube bağlantısından video kimliği (youtu.be, watch?v=, embed, shorts) */
export function youtubeKimlik(url: string) {
  const m = url.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : "";
}

/** Kartta gösterilecek kapak resmi */
export function videoKapak(v: { resim: string; youtube: string }) {
  if (v.resim) return v.resim;
  const k = youtubeKimlik(v.youtube);
  return k ? `https://i.ytimg.com/vi/${k}/hqdefault.jpg` : "";
}

/** Video sayfasının adresi: elle verilmişse o, yoksa dosya adından (numara öneki atılır), o da yoksa başlıktan */
export function videoAdresi(v: { slug?: string; mp4: string; baslik: string; id: string }) {
  if (v.slug) return v.slug;
  const dosya = v.mp4.split("/").pop()?.replace(/\.[a-z0-9]+$/i, "") || "";
  return dosya.replace(/^[a-z]?\d+[-_]/i, "") || slugYap(v.baslik) || v.id;
}
export const videoYolu = (v: Parameters<typeof videoAdresi>[0]) => `/egitim-videolari/${videoAdresi(v)}`;
