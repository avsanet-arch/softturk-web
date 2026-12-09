import Link from "next/link";
import { ayarlariGetir, videolar } from "@/lib/veri";
import { sayfaMeta, tam, yolJsonLd } from "@/lib/site";
import { videoYolu } from "@/lib/video";
import { PROGRAMLAR, programKodu, programYolu, toplamSure } from "@/lib/egitim";
import { JsonLd } from "@/components/json-ld";
import { Ikon } from "@/components/ikon";
import { CagriBandi } from "@/components/bolumler";
import { EgitimListesi } from "@/components/egitim-listesi";
import { dersOgesi } from "./veri";

export const revalidate = 300;

export const metadata = sayfaMeta({
  baslik: "Eğitim Videoları | Otel, Restoran ve Yurt Programı Nasıl Kullanılır?",
  aciklama: "Portisoft eğitim merkezi: otel, restoran ve yurt programlarının her ekranı için sesli anlatımlı eğitim videoları. Kurulum, rezervasyon, KBS, kasa, adisyon, raporlar.",
  yol: "/egitim-videolari",
});

export default async function EgitimVideolari() {
  const [a, l] = await Promise.all([ayarlariGetir(), videolar()]);
  const dersler = l.map(dersOgesi);
  const baslangic = l.filter((v) => v.oneCikan).slice(0, 3);
  const yapisal = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portisoft eğitim videoları",
    itemListElement: l.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: tam(videoYolu(v)), name: v.baslik })),
  };
  return (
    <>
      <JsonLd veri={[yapisal, yolJsonLd([{ ad: "Eğitim videoları", yol: "/egitim-videolari" }])]} />
      <section className="egitim-kahraman">
        <div className="kap">
          <nav className="yol" aria-label="Sayfa yolu"><Link href="/">Ana sayfa</Link> / Eğitim videoları</nav>
          <span className="rozet rozet-koyu"><Ikon ad="oynat" boyut={14} /> Portisoft eğitim merkezi</span>
          <h1>Eğitim videoları</h1>
          <p>Programlarımızın her ekranı adım adım, Türkçe sesli anlatım ve altyazıyla. Personelinize izletin, aklınıza takılanı tek tıkla bulun.</p>
          <div className="egitim-sayilar">
            <div><b>{l.length}</b><span>eğitim videosu</span></div>
            <div><b>{toplamSure(l)}</b><span>toplam anlatım</span></div>
            <div><b>{PROGRAMLAR.length}</b><span>program</span></div>
            <div><b>7/24</b><span>telefonda da izlenir</span></div>
          </div>
        </div>
      </section>

      <section className="bolum" style={{ paddingTop: 0 }}>
        <div className="kap">
          <div className="program-kartlari">
            {PROGRAMLAR.map((p) => {
              const pl = l.filter((v) => programKodu(v) === p.kod);
              const ic = (
                <>
                  <span className="program-ikon"><Ikon ad={p.ikon} boyut={26} /></span>
                  <span className="program-kisa">{p.kisa}</span>
                  <h2>{p.ad}</h2>
                  <p>{p.aciklama}</p>
                  <span className="program-alt">
                    {pl.length ? <><b>{pl.length} video</b> · {toplamSure(pl)}</> : <b className="yakinda">Yakında</b>}
                    {pl.length > 0 ? <span className="program-git">Eğitime başla <Ikon ad="ok" boyut={16} /></span> : p.sayfa ? <span className="program-git">Programı tanıyın <Ikon ad="ok" boyut={16} /></span> : null}
                  </span>
                </>
              );
              return pl.length ? (
                <Link key={p.kod} href={programYolu(p.kod)} className={`program-kart program-${p.kod}`}>{ic}</Link>
              ) : p.sayfa ? (
                <Link key={p.kod} href={p.sayfa} className={`program-kart program-${p.kod}`}>{ic}</Link>
              ) : (
                <div key={p.kod} className={`program-kart program-${p.kod} pasif`}>{ic}</div>
              );
            })}
          </div>

          {baslangic.length > 0 && (
            <div className="egitim-baslangic">
              <div><span className="rozet">Yeni başlayanlar için</span><h2>Buradan başlayın</h2><p>Programı yeni aldıysanız önce bu videoları izleyin.</p></div>
              <ol>
                {baslangic.map((v, i) => (
                  <li key={v.id}><Link href={videoYolu(v)}><span className="sira">{i + 1}</span><span><b>{v.baslik}</b><small>{v.sure}</small></span><Ikon ad="ok" boyut={16} /></Link></li>
                ))}
              </ol>
            </div>
          )}

          <EgitimListesi dersler={dersler} programlar={PROGRAMLAR.map((p) => ({ kod: p.kod, ad: p.ad, yakinda: p.yakinda }))} />
        </div>
      </section>
      <CagriBandi a={a} />
    </>
  );
}
