import Link from "next/link";
import { notFound } from "next/navigation";
import { ayarlariGetir, videolar } from "@/lib/veri";
import { sayfaMeta, tam, yolJsonLd } from "@/lib/site";
import { videoYolu } from "@/lib/video";
import { PROGRAMLAR, programBul, programKodu, programYolu, toplamSure } from "@/lib/egitim";
import { JsonLd } from "@/components/json-ld";
import { Ikon } from "@/components/ikon";
import { CagriBandi } from "@/components/bolumler";
import { EgitimListesi } from "@/components/egitim-listesi";
import { dersOgesi } from "../../veri";

export const revalidate = 300;
export const generateStaticParams = async () => PROGRAMLAR.map((p) => ({ kod: p.kod }));

export async function generateMetadata({ params }: { params: Promise<{ kod: string }> }) {
  const p = programBul((await params).kod);
  if (!p) return {};
  return sayfaMeta({
    baslik: `${p.ad} Eğitim Videoları | Portisoft`,
    aciklama: `Portisoft ${p.ad.toLocaleLowerCase("tr")} eğitim videoları: ${p.aciklama}`,
    yol: programYolu(p.kod),
  });
}

export default async function ProgramEgitim({ params }: { params: Promise<{ kod: string }> }) {
  const p = programBul((await params).kod);
  if (!p) notFound();
  const [a, tum] = await Promise.all([ayarlariGetir(), videolar()]);
  const l = tum.filter((v) => programKodu(v) === p.kod);
  const bolumler = [...new Set(l.map((v) => v.bolum || "Diğer"))];
  const yol = programYolu(p.kod);
  const yapisal = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Portisoft ${p.ad} eğitim videoları`,
    itemListElement: l.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: tam(videoYolu(v)), name: v.baslik })),
  };
  return (
    <>
      <JsonLd veri={[yapisal, yolJsonLd([{ ad: "Eğitim videoları", yol: "/egitim-videolari" }, { ad: p.ad, yol }])]} />
      <section className={`egitim-kahraman program-${p.kod}`}>
        <div className="kap">
          <nav className="yol" aria-label="Sayfa yolu"><Link href="/">Ana sayfa</Link> / <Link href="/egitim-videolari">Eğitim videoları</Link> / {p.ad}</nav>
          <span className="rozet rozet-koyu"><Ikon ad={p.ikon} boyut={14} /> {p.kisa}</span>
          <h1>{p.ad} eğitim videoları</h1>
          <p>{p.aciklama}</p>
          {l.length > 0 && (
            <div className="egitim-sayilar">
              <div><b>{l.length}</b><span>video</span></div>
              <div><b>{bolumler.length}</b><span>bölüm</span></div>
              <div><b>{toplamSure(l)}</b><span>toplam anlatım</span></div>
            </div>
          )}
          <div className="egitim-kahraman-dugme">
            {l[0] && <Link href={videoYolu(l[0])} className="btn btn-ana btn-buyuk"><Ikon ad="oynat" boyut={18} /> İlk videodan başla</Link>}
            {p.sayfa && <Link href={p.sayfa} className="btn btn-cizgi btn-buyuk">{p.ad}nı tanıyın</Link>}
          </div>
        </div>
      </section>

      <section className="bolum" style={{ paddingTop: 36 }}>
        <div className="kap">
          {l.length === 0 ? (
            <div className="bos-kutu">{p.ad} eğitim videoları hazırlanıyor. Bu sırada sorularınız için bize WhatsApp'tan yazabilirsiniz.</div>
          ) : (
            <>
              <nav className="egitim-mufredat" aria-label="Bölümler">
                {bolumler.map((b, i) => {
                  const bl = l.filter((v) => (v.bolum || "Diğer") === b);
                  return (
                    <a key={b} href={`#${`${p.kod}-${b}`.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i").replace(/[^a-z0-9]+/g, "-")}`}>
                      <span className="sira">{i + 1}</span><span><b>{b}</b><small>{bl.length} video · {toplamSure(bl)}</small></span>
                    </a>
                  );
                })}
              </nav>
              <EgitimListesi dersler={l.map(dersOgesi)} programlar={[{ kod: p.kod, ad: p.ad }]} baslangicProgram={p.kod} />
            </>
          )}
          <p style={{ marginTop: 40 }}><Link href="/egitim-videolari" className="btn btn-ince"><Ikon ad="ok" boyut={16} /> Bütün eğitim videoları</Link></p>
        </div>
      </section>
      <CagriBandi a={a} />
    </>
  );
}
