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
