import { ayarlariGetir, videolar } from "@/lib/veri";
import { sayfaMeta, tam, yolJsonLd } from "@/lib/site";
import { videoYolu } from "@/lib/video";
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
  const yapisal = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portisoft yardım videoları",
    itemListElement: l.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: tam(videoYolu(v)), name: v.baslik })),
  };
  return (
    <>
      <JsonLd veri={[yapisal, yolJsonLd([{ ad: "Videolar", yol: "/videolar" }])]} />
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
