import type { MetadataRoute } from "next";
import { referanslar, videolar, yazilar } from "@/lib/veri";
import { videoAdresi, videoKapak, videoYolu, youtubeKimlik } from "@/lib/video";
import { VIDEO_METINLERI } from "@/lib/video-metinleri";
import { COZUMLER } from "@/lib/urun";
import { tam } from "@/lib/site";
import { PROGRAMLAR, programYolu } from "@/lib/egitim";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [r, y, vid] = await Promise.all([referanslar(), yazilar(), videolar()]);
  const sabit: [string, number][] = [
    ["/", 1], ["/otel-programi", 1], ["/ozellikler", 0.9], ["/fiyatlar", 0.9], ["/restoran-qr-menu", 0.8], ["/restoran-programi", 0.9], ["/yurt-programi", 0.9], ["/ek-moduller", 0.8], ["/egitim-videolari", 0.8], ...PROGRAMLAR.filter((p) => !p.yakinda).map((p) => [programYolu(p.kod), 0.7] as [string, number]), ["/web-tasarim", 0.7], ["/referanslar", 0.7], ["/demo", 0.8], ["/demo-otel", 0.8], ["/demo-restoran", 0.7], ["/blog", 0.6], ["/iletisim", 0.6], ["/hakkimizda", 0.6], ["/kvkk", 0.2], ["/cerez-politikasi", 0.2],
  ];
  return [
    ...sabit.map(([yol, priority]) => ({ url: tam(yol), priority })),
    ...COZUMLER.map((c) => ({ url: tam(`/cozumler/${c.slug}`), priority: 0.8 })),
    ...r.map((x) => ({ url: tam(`/referanslar/${x.slug}`), lastModified: x.olusturma, priority: 0.5, ...(x.resim ? { images: [tam(x.resim)] } : {}) })),
    ...vid.map((v) => {
      const yt = youtubeKimlik(v.youtube);
      return {
        url: tam(videoYolu(v)),
        priority: 0.6,
        videos: [{
          title: v.baslik,
          thumbnail_loc: tam(videoKapak(v) || "/og.jpg"),
          description: VIDEO_METINLERI[videoAdresi(v)]?.ozet || v.aciklama || v.baslik,
          ...(yt ? { player_loc: `https://www.youtube.com/embed/${yt}` } : { content_loc: tam(v.mp4) }),
        }],
      };
    }),
    ...y.map((x) => ({ url: tam(`/blog/${x.slug}`), lastModified: x.guncelleme, priority: 0.6, ...(x.resim ? { images: [tam(x.resim)] } : {}) })),
  ];
}
