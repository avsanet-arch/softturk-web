import Link from "next/link";
import { notFound } from "next/navigation";
import { ayarlariGetir, videoSayfa, videolar } from "@/lib/veri";
import { sayfaMeta, sssJsonLd, tam, telefonLink, whatsappLink, yolJsonLd, SITE_URL } from "@/lib/site";
import { videoAdresi, videoKapak, videoYolu, youtubeKimlik } from "@/lib/video";
import { VIDEO_METINLERI, isoSure } from "@/lib/video-metinleri";
import ANLATIM from "@/lib/video-anlatim.json";
import { JsonLd } from "@/components/json-ld";
import { Metin, duzMetin } from "@/components/metin";
import { Ikon, WhatsappIkon } from "@/components/ikon";
import { VideoOynatici } from "@/components/video";
import { CagriBandi, SayfaUst, Sss, VideoKart } from "@/components/bolumler";

export const revalidate = 300;
export const generateStaticParams = async () => (await videolar()).map((v) => ({ slug: videoAdresi(v) }));

type Anlatim = { baslik: string; kisa: string; bolumler: string[]; anlatim: string[] };
const anlatimBul = (adres: string) => (ANLATIM as Record<string, Anlatim>)[adres];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const v = await videoSayfa((await params).slug);
  if (!v) return {};
  const adres = videoAdresi(v);
  const h = VIDEO_METINLERI[adres];
  return sayfaMeta({
    baslik: h?.seoBaslik || `${v.baslik} | Yardım videosu`,
    aciklama: h?.ozet || duzMetin(v.aciklama || v.metin || v.baslik),
    yol: videoYolu(v),
    resim: videoKapak(v) || undefined,
    tur: "article",
  });
}

export default async function VideoSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const v = await videoSayfa((await params).slug);
  if (!v) notFound();
  const [a, tum] = await Promise.all([ayarlariGetir(), videolar()]);
  const adres = videoAdresi(v);
  const h = VIDEO_METINLERI[adres];
  const an = anlatimBul(adres);
  const yol = videoYolu(v);
  const sira = tum.findIndex((x) => x.id === v.id);
  const onceki = sira > 0 ? tum[sira - 1] : null;
  const sonraki = sira >= 0 && sira < tum.length - 1 ? tum[sira + 1] : null;
  const ayniBolum = tum.filter((x) => x.id !== v.id && x.bolum === v.bolum).slice(0, 3);
  const digerleri = ayniBolum.length >= 3 ? ayniBolum : [...ayniBolum, ...tum.filter((x) => x.id !== v.id && x.bolum !== v.bolum)].slice(0, 3);
  const yt = youtubeKimlik(v.youtube);
  const kapak = videoKapak(v);
  const wa = whatsappLink(a.whatsapp, `Merhaba, "${v.baslik}" videosunu izledim, bilgi almak istiyorum.`);
  const tel = telefonLink(a.telefon);

  const videoLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.baslik,
    description: h?.ozet || v.aciklama || v.baslik,
    thumbnailUrl: [tam(kapak || "/og.jpg")],
    uploadDate: "2026-12-07T12:00:00+03:00",
    ...(isoSure(v.sure) ? { duration: isoSure(v.sure) } : {}),
    ...(yt ? { embedUrl: `https://www.youtube.com/embed/${yt}` } : { contentUrl: tam(v.mp4) }),
    ...(an?.anlatim.length ? { transcript: an.anlatim.join(" ") } : {}),
    inLanguage: "tr-TR",
    publisher: { "@id": `${SITE_URL}/#firma` },
    url: tam(yol),
    ...(h?.anahtar ? { keywords: h.anahtar.join(", ") } : {}),
  };
  const sss = h?.sss ?? [];

  return (
    <>
      <JsonLd veri={[videoLd, yolJsonLd([{ ad: "Videolar", yol: "/videolar" }, { ad: v.baslik, yol }]), ...(sss.length ? [sssJsonLd(sss)] : [])]} />
      <SayfaUst baslik={v.baslik} metin={an?.kisa ? `${an.kisa}. ${v.aciklama}` : v.aciklama} yol={[{ ad: "Videolar", yol: "/videolar" }, { ad: v.baslik, yol }]} />

      <section className="bolum video-sayfa" style={{ paddingTop: 0 }}>
        <div className="kap video-duzen">
          <div className="video-ana">
            <div className="video-buyuk">
              <VideoOynatici v={v} />
            </div>
            <div className="video-etiketler">
              {v.bolum && <span className="video-bolum">{v.bolum}</span>}
              {v.sure && <span><Ikon ad="saat" boyut={16} /> {v.sure}</span>}
              <span><Ikon ad="mesaj" boyut={16} /> Türkçe sesli anlatım ve altyazı</span>
              <span><Ikon ad="kalkan" boyut={16} /> Örnek kayıtlar, gerçek misafir bilgisi değildir</span>
            </div>

            {an?.bolumler.length ? (
              <div className="kart video-icerik">
                <h2>Bu videoda</h2>
                <ol className="adim-listesi">{an.bolumler.map((b) => <li key={b}>{b}</li>)}</ol>
              </div>
            ) : null}

            <article className="makale video-metin">
              {v.metin ? <Metin metin={v.metin} /> : h ? <Metin metin={h.metin} /> : v.aciklama ? <p>{v.aciklama}</p> : null}
            </article>

            {an?.anlatim.length ? (
              <details className="kart video-anlatim" open>
                <summary><h2>Videonun anlatımı</h2><span>Videodaki seslendirme ve altyazının tam metni</span></summary>
                <ol>{an.anlatim.map((c, i) => <li key={i}>{c}</li>)}</ol>
              </details>
            ) : null}

            {sss.length > 0 && (
              <div className="video-sss">
                <h2>Sık sorulan sorular</h2>
                <Sss liste={sss} />
              </div>
            )}

            <nav className="video-gezinti" aria-label="Önceki ve sonraki video">
              {onceki ? <Link href={videoYolu(onceki)} className="kart"><small>← Önceki video</small><b>{onceki.baslik}</b></Link> : <span />}
              {sonraki ? <Link href={videoYolu(sonraki)} className="kart sag"><small>Sonraki video →</small><b>{sonraki.baslik}</b></Link> : <span />}
            </nav>
          </div>

          <aside className="video-yan">
            <div className="kart yan-kart yan-cta">
              <h3>Kendi otelinizde deneyin</h3>
              <p>Videoda gördüğünüz ekranları kendi odalarınız ve fiyatlarınızla ücretsiz deneyin. Kurulum ve eğitim bizden.</p>
              <Link href="/demo" className="btn btn-ana btn-genis">Ücretsiz deneyin</Link>
              {wa && <a href={wa} className="btn btn-wa btn-genis" target="_blank" rel="noopener"><WhatsappIkon boyut={18} /> WhatsApp ile sorun</a>}
              {tel && <a href={tel} className="yan-tel"><Ikon ad="telefon" boyut={16} /> {a.telefon}</a>}
            </div>
            {h?.ilgili?.length ? (
              <div className="kart yan-kart">
                <h3>İlgili sayfalar</h3>
                <ul className="yan-liste">{h.ilgili.map((x) => <li key={x.yol}><Link href={x.yol}>{x.ad}</Link></li>)}</ul>
              </div>
            ) : null}
            <div className="kart yan-kart">
              <h3>{v.bolum || "Diğer"} videoları</h3>
              <ul className="yan-liste">
                {tum.filter((x) => x.bolum === v.bolum).map((x) => (
                  <li key={x.id} className={x.id === v.id ? "aktif" : ""}>
                    {x.id === v.id ? <span>{x.baslik}</span> : <Link href={videoYolu(x)}>{x.baslik}</Link>}
                    {x.sure && <small>{x.sure}</small>}
                  </li>
                ))}
              </ul>
              <Link href="/videolar" className="yan-hepsi">Tüm videolar <Ikon ad="ok" boyut={14} /></Link>
            </div>
          </aside>
        </div>
      </section>

      {digerleri.length > 0 && (
        <section className="bolum bolum-beyaz">
          <div className="kap">
            <div className="ust-baslik"><span className="rozet">Sıradaki videolar</span><h2>Bunları da izleyin</h2></div>
            <div className="izgara izgara-3">{digerleri.map((x) => <VideoKart key={x.id} v={x} />)}</div>
          </div>
        </section>
      )}
      <CagriBandi a={a} />
    </>
  );
}
