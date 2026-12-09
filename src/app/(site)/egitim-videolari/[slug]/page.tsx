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
import { programBul, programKodu, programYolu } from "@/lib/egitim";

export const revalidate = 300;
export const generateStaticParams = async () => (await videolar()).map((v) => ({ slug: videoAdresi(v) }));

type Anlatim = { baslik: string; kisa: string; bolumler: string[]; anlatim: string[]; yer?: string };

function ozetUret(baslik: string, aciklama: string, an?: Anlatim) {
  if (!an) return "";
  const t = `${baslik}: ${an.kisa.replace(/\s*\(ek modül\)\s*/i, "")}. ${an.bolumler.join(", ")}. Portisoft sesli eğitim videosu.`;
  return t.length > 160 ? t.slice(0, 157).replace(/[ ,.]+\S*$/, "") + "…" : t;
}

/** Elle yazılmış sayfa metni olmayan videolar için anlatımdan kısa bir tanıtım metni üretir */
function otomatikMetin(baslik: string, bolum: string, an?: Anlatim) {
  if (!an) return "";
  const ek = /ek modül/i.test(an.kisa) || /ek modül/i.test(bolum);
  const p: string[] = [];
  p.push(`**${baslik}** videosu, Portisoft otel programında bu işin nasıl yapıldığını gerçek ekranlar üzerinde adım adım gösterir. ${an.kisa.replace(/\s*\(ek modül\)\s*/i, "")}.`);
  if (an.yer) p.push(`## Programdaki yeri\n${an.yer.replace(/›/g, "›")}`);
  if (an.bolumler.length) p.push(`## Videoda anlatılanlar\n${an.bolumler.map((b) => `- ${b}`).join("\n")}`);
  if (ek) p.push("## Ek modül\nBu özellik Portisoft'un ücretli ek modüllerinden biridir; ihtiyacınız olduğunda otelinize açtırabilirsiniz. Ayrıntılar için [ek modüller sayfasına](/ek-moduller) göz atın.");
  p.push("Videodaki isimler ve kayıtlar örnektir, gerçek misafir bilgisi değildir. Programı kendi otelinizde denemek için [ücretsiz deneme isteyin](/demo).");
  return p.join("\n\n");
}
const anlatimBul = (adres: string) => (ANLATIM as Record<string, Anlatim>)[adres];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const v = await videoSayfa((await params).slug);
  if (!v) return {};
  const adres = videoAdresi(v);
  const h = VIDEO_METINLERI[adres];
  return sayfaMeta({
    baslik: h?.seoBaslik || `${v.baslik} | Portisoft Eğitim Videosu`,
    aciklama: h?.ozet || ozetUret(v.baslik, v.aciklama, anlatimBul(adres)) || duzMetin(v.aciklama || v.metin || v.baslik),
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
  const prog = programBul(programKodu(v)) ?? { kod: "otel", ad: "Otel programı" };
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
    description: h?.ozet || ozetUret(v.baslik, v.aciklama, an) || v.aciklama || v.baslik,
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
      <JsonLd veri={[videoLd, yolJsonLd([{ ad: "Eğitim videoları", yol: "/egitim-videolari" }, { ad: prog.ad, yol: programYolu(prog.kod) }, { ad: v.baslik, yol }]), ...(sss.length ? [sssJsonLd(sss)] : [])]} />
      <SayfaUst baslik={v.baslik} metin={an?.kisa && !v.aciklama.toLocaleLowerCase("tr").startsWith(an.kisa.toLocaleLowerCase("tr").slice(0, 20)) ? `${an.kisa}. ${v.aciklama}` : v.aciklama || an?.kisa} yol={[{ ad: "Eğitim videoları", yol: "/egitim-videolari" }, { ad: prog.ad, yol: programYolu(prog.kod) }, { ad: v.baslik, yol }]} />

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
              {v.metin ? <Metin metin={v.metin} /> : h ? <Metin metin={h.metin} /> : an ? <Metin metin={otomatikMetin(v.baslik, v.bolum, an)} /> : v.aciklama ? <p>{v.aciklama}</p> : null}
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
              <Link href={programYolu(prog.kod)} className="yan-hepsi">{prog.ad}: tüm eğitim videoları <Ikon ad="ok" boyut={14} /></Link>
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
