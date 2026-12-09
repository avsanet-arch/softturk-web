import Link from "next/link";
import { ayarlariGetir, referanslar } from "@/lib/veri";
import { sayfaMeta, yolJsonLd, tam } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { CagriBandi } from "@/components/bolumler";
import { Ikon } from "@/components/ikon";
import { ReferansGaleri } from "@/components/referans-galeri";
import { grupBul } from "@/lib/referans-grup";

export const revalidate = 300;

export const metadata = sayfaMeta({
  baslik: "Referanslar | Yaptığımız Web Siteleri, Yazılımlar ve Projeler",
  aciklama: "Portisoft'un tasarladığı otel ve kurumsal web siteleri, konaklama portalları, şehir rehberleri ve geliştirdiği yazılımlar. Tüm referanslarımız ve proje ayrıntıları.",
  yol: "/referanslar",
});

// Otel programının yanındaki kendi ürünlerimiz. Ürün sayfaları sitede sabit olduğu için burada da sabit tutuluyor.
const DIGER_URUNLER = [
  {
    yol: "/restoran-programi",
    baslik: "Portisoft Restoran Programı",
    ozet: "Otel gerektirmeyen restoran, kafe ve bar programı: adisyon, QR menüden sipariş, paket servis ve platform siparişleri, mutfak ekranı, stok ve gün sonu.",
    resim: "/ekran/restoran/pos.webp",
  },
  {
    yol: "/yurt-programi",
    baslik: "Portisoft Yurt Yönetim Programı",
    ozet: "Öğrenci yurtları için yatak planı, sözleşme, tahsilat, kasa, yemekhane ve QR, öğrenci ve veli portalı.",
    resim: "/ekran/yurt/ozet.webp",
  },
];

export default async function Referanslar() {
  const [a, l] = await Promise.all([ayarlariGetir(), referanslar()]);
  const urun = l.find((r) => r.id === "portisoft-otel");
  const isler = l.filter((r) => r.id !== "portisoft-otel");
  const bolgeler = new Set(isler.map((r) => r.musteri).filter(Boolean));
  const turler = new Set(isler.map(grupBul));
  const liste = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: l.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: tam(`/referanslar/${r.slug}`), name: r.baslik })),
  };
  return (
    <>
      <JsonLd veri={[liste, yolJsonLd([{ ad: "Referanslar", yol: "/referanslar" }])]} />
      <section className="k-kahraman rg-kahraman">
        <div className="k-izgara-desen" aria-hidden="true" />
        <div className="k-isik k-isik1" aria-hidden="true" />
        <div className="kap">
          <nav className="rg-yol" aria-label="Sayfa yolu"><Link href="/">Ana sayfa</Link> / <span>Referanslar</span></nav>
          <span className="k-rozet">Yaptığımız işler</span>
          <h1>Hayata geçirdiğimiz <span className="k-vurgu">projeler</span></h1>
          <p>Otel sitelerinden konaklama portallarına, şehir rehberlerinden kendi otel, restoran ve yurt programlarımıza kadar yayında olan işlerimiz. Her birinin arkasında, işini büyütmek isteyen bir işletme var.</p>
          <div className="k-mini-sayilar">
            <div><b>{isler.length}+</b><span>web projesi</span></div>
            <div><b>{bolgeler.size}</b><span>farklı bölge</span></div>
            <div><b>{turler.size}</b><span>proje türü</span></div>
            <div><b>{DIGER_URUNLER.length + (urun ? 1 : 0)}</b><span>kendi yazılımımız</span></div>
          </div>
        </div>
      </section>

      <section className="bolum bolum-beyaz rg-urun-bolum">
        <div className="kap">
          {urun && (
            <Link href={`/referanslar/${urun.slug}`} className="rg-urun">
              <div className="rg-urun-yazi">
                <span className="rozet">Kendi ürünümüz</span>
                <h2>{urun.baslik}</h2>
                <p>{urun.ozet}</p>
                <span className="btn btn-ana">Vaka çalışmasını okuyun <Ikon ad="ok" boyut={18} /></span>
              </div>
              <div className="rg-urun-resim">
                <img src={urun.resim || "/ekran/room-plan.webp"} alt={`${urun.baslik} ekranı`} width={1400} height={875} loading="lazy" />
              </div>
            </Link>
          )}
          <div className="rg-urun-izgara">
            {DIGER_URUNLER.map((u) => (
              <Link key={u.yol} href={u.yol} className="rg-urun rg-urun-kucuk">
                <div className="rg-urun-resim">
                  <img src={u.resim} alt={`${u.baslik} ekranı`} width={1400} height={875} loading="lazy" />
                </div>
                <div className="rg-urun-yazi">
                  <span className="rozet">Kendi ürünümüz</span>
                  <h3>{u.baslik}</h3>
                  <p>{u.ozet}</p>
                  <span className="btn btn-ana">Ürünü inceleyin <Ikon ad="ok" boyut={18} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Web projeleri</span>
            <h2>Tasarladığımız siteler</h2>
            <p>Türüne göre süzün, ayrıntılarını okuyun ya da siteyi doğrudan açıp inceleyin.</p>
          </div>
          {isler.length ? <ReferansGaleri liste={isler} /> : <div className="bos-kutu">Referanslarımız çok yakında burada.</div>}
        </div>
      </section>

      <CagriBandi a={a} baslik="Sıradaki proje sizinki olsun" metin="Otel siteniz, işletmenize özel bir yazılım ya da Google'da öne çıkmak: anlatın, ücretsiz teklif hazırlayalım." dugme={{ ad: "Teklif alın", yol: "/iletisim" }} />
    </>
  );
}
