import Link from "next/link";
import { ayarlariGetir } from "@/lib/veri";
import { sayfaMeta, sssJsonLd, yolJsonLd } from "@/lib/site";
import { RESTORAN_OZELLIKLER, RESTORAN_SSS } from "@/lib/urun";
import { Ikon } from "@/components/ikon";
import { JsonLd } from "@/components/json-ld";
import { CagriBandi, Dalga, OzellikSatiri, Sss } from "@/components/bolumler";

export const revalidate = 300;

export const metadata = sayfaMeta({
  baslik: "Otel Restoranı için QR Menü, Adisyon ve Stok Programı",
  aciklama: "Portisoft restoran modülü: QR menüden masadan ve odadan sipariş, adisyon, hesabı odaya aktarma, mutfak ekranı, tükendi bildirimi, depo ve stok takibi. Otel programıyla tek sistemde.",
  yol: "/restoran-qr-menu",
  resim: "/ekran/pos.webp",
});

export default async function Restoran() {
  const a = await ayarlariGetir();
  return (
    <>
      <JsonLd veri={[sssJsonLd(RESTORAN_SSS), yolJsonLd([{ ad: "Restoran ve QR menü", yol: "/restoran-qr-menu" }])]} />
      <section className="kahraman">
        <div className="parilti p1" aria-hidden="true" />
        <div className="kap kahraman-ic">
          <div className="kahraman-yazi">
            <span className="rozet">Restoran · Bar · Oda servisi</span>
            <h1>QR menüden sipariş, <em>hesap doğrudan odaya</em></h1>
            <p>Otelinizin restoranı, barı ve oda servisi Portisoft'un içinde. Misafir karekodu okutur, siparişini verir; mutfak sesli uyarıyla görür, hesap odasına yazılır, stok kendiliğinden düşer.</p>
            <div className="kahraman-dugmeler">
              <Link href="/demo" className="btn btn-ana btn-buyuk">Ücretsiz deneyin <Ikon ad="ok" boyut={18} /></Link>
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
          {RESTORAN_OZELLIKLER.map((o, i) => <OzellikSatiri key={o.baslik} o={o} ilk={i === 0} />)}
        </div>
      </section>

      <section className="bolum">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Akış</span>
            <h2>Sipariş masadan mutfağa, hesap odaya</h2>
          </div>
          <ol className="akis">
            {[
              { i: "qr", b: "Karekodu okutur", m: "Misafir masadaki ya da odadaki kartı telefonuyla okutur." },
              { i: "menu", b: "Siparişini verir", m: "Fotoğraflı menüden seçer, notunu yazar, gönderir." },
              { i: "zil", b: "Mutfak görür", m: "Sipariş mutfağın telefonuna sesli uyarıyla düşer." },
              { i: "kasa", b: "Hesap odaya", m: "Adisyon odaya aktarılır, çıkışta tek hesapta ödenir." },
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

      <section className="bolum bolum-beyaz" id="sss">
        <div className="kap">
          <div className="ust-baslik"><span className="rozet">Sık sorulan sorular</span><h2>Restoran modülü hakkında</h2></div>
          <Sss liste={RESTORAN_SSS} />
        </div>
      </section>
      <CagriBandi a={a} baslik="Restoranınızı da tek programdan yönetin" />
    </>
  );
}
