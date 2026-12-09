import Link from "next/link";
import { ayarlariGetir } from "@/lib/veri";
import { sayfaMeta, sssJsonLd, SITE_URL, tam, yolJsonLd } from "@/lib/site";
import { RESTORAN_PROGRAMI_OZELLIKLER, RESTORAN_PROGRAMI_SSS } from "@/lib/urun";
import { Ikon } from "@/components/ikon";
import { JsonLd } from "@/components/json-ld";
import { CagriBandi, Dalga, OzellikSatiri, Sss } from "@/components/bolumler";

export const revalidate = 300;

const BASLIK = "Restoran Programı | Adisyon, QR Menü, Mutfak Ekranı ve Stok – Portisoft";

export const metadata = {
  ...sayfaMeta({
    baslik: BASLIK,
    aciklama: "Restoran, kafe ve barlar için web tabanlı restoran programı: masa planı ve adisyon, QR menüden masadan sipariş, mutfak ekranı, masa rezervasyonu, depo ve stok takibi, gün sonu raporları. Kurulum gerektirmez.",
    yol: "/restoran-programi",
    resim: "/ekran/pos.webp",
  }),
  title: { absolute: BASLIK },
};

export default async function RestoranProgrami() {
  const a = await ayarlariGetir();
  const urun = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Portisoft Restoran Programı",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Restoran adisyon ve QR menü programı",
    operatingSystem: "Web, Android, iOS, Windows, macOS",
    inLanguage: "tr",
    url: `${SITE_URL}/restoran-programi`,
    image: tam("/ekran/pos.webp"),
    description: "Restoran, kafe ve barlar için web tabanlı program: masa planı, adisyon, QR menü, mutfak ekranı, masa rezervasyonu, depo ve stok, gün sonu.",
    publisher: { "@id": `${SITE_URL}/#firma` },
  };
  return (
    <>
      <JsonLd veri={[urun, sssJsonLd(RESTORAN_PROGRAMI_SSS), yolJsonLd([{ ad: "Restoran programı", yol: "/restoran-programi" }])]} />
      <section className="kahraman">
        <div className="parilti p1" aria-hidden="true" />
        <div className="kap kahraman-ic">
          <div className="kahraman-yazi">
            <span className="rozet">Restoran · Kafe · Bar</span>
            <h1>Restoranınızı <em>tek programdan</em> yönetin</h1>
            <p>Masa planı, adisyon, QR menü, mutfak ekranı ve stok bir arada. Misafir masadaki karekodu okutup siparişini verir, mutfak sesli uyarıyla görür, satılan ürün depodan kendiliğinden düşer. Bilgisayarda, tablette ve telefonda çalışır; kurulum gerekmez.</p>
            <div className="kahraman-dugmeler">
              <Link href="/iletisim" className="btn btn-ana btn-buyuk">Teklif alın <Ikon ad="ok" boyut={18} /></Link>
              <Link href="/egitim-videolari/program/restoran" className="btn btn-cizgi btn-buyuk"><Ikon ad="oynat" boyut={18} /> Eğitim videolarını izleyin</Link>
            </div>
            <ul className="kahraman-maddeler">
              <li><Ikon ad="tik" boyut={16} /> Uygulama indirmeden QR menü</li>
              <li><Ikon ad="tik" boyut={16} /> Mutfak ekranı</li>
              <li><Ikon ad="tik" boyut={16} /> Stok takibi</li>
            </ul>
          </div>
          <div className="kahraman-gorsel">
            <div className="ekran-cerceve">
              <div className="cubuk"><i /><i /><i /><span>portisoft · Restoran</span></div>
              <img src="/ekran/pos.webp" alt="Restoran masa ve adisyon ekranı" width={1400} height={875} fetchPriority="high" />
            </div>
            <div className="telefon-cerceve">
              <img src="/ekran/qr-menu.webp" alt="Misafirin telefonunda QR menü" width={560} height={953} />
            </div>
          </div>
        </div>
        <Dalga renk="#ffffff" />
      </section>

      <section className="bolum bolum-beyaz" style={{ paddingTop: 40 }}>
        <div className="kap">
          {RESTORAN_PROGRAMI_OZELLIKLER.map((o, i) => <OzellikSatiri key={o.baslik} o={o} ilk={i === 0} />)}
        </div>
      </section>

      <section className="bolum">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Akış</span>
            <h2>Sipariş masadan mutfağa, hesap kasaya</h2>
          </div>
          <ol className="akis">
            {[
              { i: "qr", b: "Karekodu okutur", m: "Misafir masadaki kartı telefonuyla okutur, menü tarayıcıda açılır." },
              { i: "menu", b: "Siparişini verir", m: "Fotoğraflı menüden seçer, notunu yazar, gönderir." },
              { i: "zil", b: "Mutfak görür", m: "Sipariş onaylanınca mutfağın ekranına sesli uyarıyla düşer." },
              { i: "kasa", b: "Hesap kapanır", m: "Adisyon nakit, kart ya da havaleyle kapanır; gün sonunda rapor hazır." },
            ].map((x, j) => (
              <li key={x.b} className="kart">
                <span className="akis-no">{j + 1}</span>
                <div className="ikon-kutu"><Ikon ad={x.i} /></div>
                <h3>{x.b}</h3>
                <p>{x.m}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bolum bolum-beyaz">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Oteliniz de mi var?</span>
            <h2>Otel restoranında hesap doğrudan odaya</h2>
            <p>Aynı restoran programı Portisoft Otel Programı ile birlikte çalışır. Konaklayan misafirin adisyonu tek dokunuşla odasına yazılır, çıkışta tek hesapta ödenir.</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <Link href="/restoran-qr-menu" className="btn btn-cizgi">Otel restoranı için inceleyin <Ikon ad="ok" boyut={18} /></Link>
          </div>
        </div>
      </section>

      <section className="bolum" id="sss">
        <div className="kap">
          <div className="ust-baslik"><span className="rozet">Sık sorulan sorular</span><h2>Restoran programı hakkında</h2></div>
          <Sss liste={RESTORAN_PROGRAMI_SSS} />
        </div>
      </section>
      <CagriBandi a={a} baslik="Restoranınızı Portisoft ile yönetin" metin="Formu doldurun ya da bizi arayın; işletmenize göre kurulumu birlikte yapalım ve teklifimizi iletelim." dugme={{ ad: "Teklif alın", yol: "/iletisim" }} />
    </>
  );
}
