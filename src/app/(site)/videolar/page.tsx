import { ayarlariGetir, videolar } from "@/lib/veri";
import { sayfaMeta, tam, yolJsonLd } from "@/lib/site";
import { videoKapak, youtubeKimlik } from "@/lib/video";
import { JsonLd } from "@/components/json-ld";
import { CagriBandi, SayfaUst, VideoKart } from "@/components/bolumler";

export const revalidate = 300;

export const metadata = sayfaMeta({
  baslik: "Yardım Videoları | Otel Programı Nasıl Kullanılır?",
  aciklama: "Portisoft otel programının her ekranı için sesli anlatımlı yardım videoları: kurulum, rezervasyon, Room Plan, giriş-çıkış, kasa, gün sonu, raporlar ve KBS.",
  yol: "/videolar",
});

export default async function Videolar() {
  const [a, l] = await Promise.all([ayarlariGetir(), videolar()]);
  const bolumler = [...new Set(l.map((v) => v.bolum || "Diğer"))];
  const yapisal = l.map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.baslik,
    description: v.aciklama || v.baslik,
    thumbnailUrl: tam(videoKapak(v) || "/og.jpg"),
    uploadDate: "2026-12-07",
    ...(youtubeKimlik(v.youtube) ? { embedUrl: `https://www.youtube.com/embed/${youtubeKimlik(v.youtube)}` } : { contentUrl: tam(v.mp4) }),
  }));
  return (
    <>
      <JsonLd veri={[...yapisal, yolJsonLd([{ ad: "Videolar", yol: "/videolar" }])]} />
      <SayfaUst baslik="Yardım videoları" metin="Programın her ekranı adım adım, sesli anlatımla. Videolardaki bütün isimler ve kayıtlar örnektir." yol={[{ ad: "Videolar", yol: "/videolar" }]} />
      {bolumler.length > 1 && (
        <nav className="bolum-sec kap" aria-label="Video bölümleri">
          {bolumler.map((b) => <a key={b} href={`#${encodeURIComponent(b)}`}>{b}</a>)}
        </nav>
      )}
      <section className="bolum" style={{ paddingTop: 40 }}>
        <div className="kap">
          {l.length === 0 && <div className="bos-kutu">Videolar çok yakında burada.</div>}
          {bolumler.map((b) => (
            <div key={b} id={encodeURIComponent(b)} className="video-bolumu">
              <h2>{b}</h2>
              <div className="izgara izgara-3">{l.filter((v) => (v.bolum || "Diğer") === b).map((v) => <VideoKart key={v.id} v={v} />)}</div>
            </div>
          ))}
        </div>
      </section>
      <CagriBandi a={a} />
    </>
  );
}
