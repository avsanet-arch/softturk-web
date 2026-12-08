import Link from "next/link";
import { ayarlariGetir, referanslar, videolar, yazilar } from "@/lib/veri";
import { sayfaMeta, sssJsonLd, SITE_URL, tam } from "@/lib/site";
import { ANA_OZELLIKLER, SSS } from "@/lib/urun";
import { ISO_PARA, paraBirimi, sayiOku } from "@/lib/fiyat";
import { Ikon } from "@/components/ikon";
import { JsonLd } from "@/components/json-ld";
import { Sekmeler } from "@/components/sekmeler";
import { Baglantilar, Baslangic, BirGun, Karsilastirma, OzellikBandi } from "@/components/ana-bolumler";
import { CagriBandi, Dalga, Kullananlar, Paketler, ReferansKart, Sss, VideoKart, YaziKart } from "@/components/bolumler";

export const revalidate = 300;

const BASLIK = "Portisoft Otel Programı | Pansiyon ve Otel Programı – Otomatik KBS, Oda Planı, Kasa";

export const metadata = {
  ...sayfaMeta({
    baslik: BASLIK,
    aciklama: "Portisoft (PORTİS): otel, motel ve pansiyonlar için web tabanlı otel programı. Sürükle bırak oda planı, rezervasyon, otomatik KBS bildirimi, kasa, raporlar, restoran ve QR menü. 15 gün ücretsiz deneyin.",
    yol: "/otel-programi",
  }),
  title: { absolute: BASLIK },
};

export default async function OtelProgrami() {
  const [a, vid, son, tumRef] = await Promise.all([ayarlariGetir(), videolar(), yazilar(), referanslar()]);
  const isler = tumRef.filter((r) => r.id !== "portisoft-otel").sort((x, y) => Number(y.oneCikan) - Number(x.oneCikan)).slice(0, 6);
  const oneVideo = [...vid.filter((v) => v.oneCikan), ...vid.filter((v) => !v.oneCikan)].slice(0, 3);
  const fiyatli = a.paketler.filter((p) => sayiOku(p.aylik));
  const urun = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Portisoft Otel Programı",
    alternateName: "PORTİS – Pansiyon Otel Rezervasyon Takip İşletme Sistemi",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Otel yönetim programı (PMS)",
    operatingSystem: "Web, Android, iOS, Windows, macOS",
    inLanguage: ["tr", "en"],
    url: `${SITE_URL}/otel-programi`,
    image: tam("/ekran/room-plan.webp"),
    description: "Otel, motel ve pansiyonlar için web tabanlı otel programı: oda planı, rezervasyon, otomatik KBS, kasa, raporlar, restoran ve QR menü.",
    publisher: { "@id": `${SITE_URL}/#firma` },
    ...(fiyatli.length
      ? { offers: { "@type": "AggregateOffer", lowPrice: Math.min(...fiyatli.map((p) => sayiOku(p.aylik)!)), highPrice: Math.max(...fiyatli.map((p) => sayiOku(p.aylik)!)), priceCurrency: ISO_PARA[paraBirimi(fiyatli[0].aylik)] ?? "TRY", offerCount: fiyatli.length, url: `${SITE_URL}/fiyatlar` } }
      : {}),
  };
  const sekmeler = [
    ...ANA_OZELLIKLER.slice(0, 4).map((o, i) => ({ ad: ["Oda planı", "KBS", "Kasa", "Fiyatlar"][i], baslik: o.baslik, metin: o.metin, maddeler: o.maddeler, resim: o.resim, alt: o.alt, tel: o.tel })),
    { ad: "Rezervasyon", baslik: "Rezervasyon bir dakikada", metin: "Telefonla gelen rezervasyonu girin; fiyat kendiliğinden gelsin, kapora alın, onay mesajını WhatsApp'tan gönderin.", maddeler: ["Boş oda bul ve en uygun odayı öner", "Opsiyon ve kapora takibi", "Tekrar gelen misafiri tanıma", "Online ön kayıt bağlantısı"], resim: "/ekran/rezervasyon.webp", alt: "Rezervasyon ekranı" },
    { ad: "Raporlar", baslik: ANA_OZELLIKLER[6].baslik, metin: ANA_OZELLIKLER[6].metin, maddeler: ANA_OZELLIKLER[6].maddeler, resim: ANA_OZELLIKLER[6].resim, alt: ANA_OZELLIKLER[6].alt },
  ];
  return (
    <>
      <JsonLd veri={[urun, sssJsonLd(SSS)]} />
      <section className="kahraman kahraman-ana">
        <div className="parilti p1" aria-hidden="true" />
        <div className="parilti p2" aria-hidden="true" />
        <div className="kap kahraman-ic">
          <div className="kahraman-yazi">
            <span className="rozet"><b>PORTİS</b> · Pansiyon Otel Rezervasyon Takip İşletme Sistemi</span>
            <h1>
              Otelinizi <em>tek ekrandan</em>, cebinizden yönetin
            </h1>
            <p>
              Oda planı, rezervasyon, otomatik KBS, kasa, raporlar, restoran ve QR menü tek programda. Bilgisayarda, tablette ve telefonda aynı anda çalışır; hiçbir şey kurmazsınız.
            </p>
            <div className="kahraman-dugmeler">
              <Link href="/demo" className="btn btn-ana btn-buyuk">{a.denemeGun ? `${a.denemeGun} gün ücretsiz deneyin` : "Ücretsiz deneyin"} <Ikon ad="ok" boyut={18} /></Link>
              <Link href="/demo-otel" className="btn btn-cizgi btn-buyuk"><span className="canli-nokta" /> Programı hemen deneyin</Link>
              <Link href="/egitim-videolari/program/otel" className="btn btn-cizgi btn-buyuk"><Ikon ad="oynat" boyut={18} /> Nasıl çalıştığını izleyin</Link>
            </div>
            <ul className="kahraman-maddeler">
              <li><Ikon ad="tik" boyut={16} /> Otomatik KBS</li>
              <li><Ikon ad="tik" boyut={16} /> Sınırsız kullanıcı</li>
              <li><Ikon ad="tik" boyut={16} /> Kurulum ve eğitim bizden</li>
            </ul>
          </div>
          <div className="kahraman-gorsel">
            <div className="ekran-cerceve">
              <div className="cubuk"><i /><i /><i /><span>portisoft · Room Plan</span></div>
              <img src="/ekran/room-plan.webp" alt="Portisoft oda planı (Room Plan) ekranı: odalar ve renkli rezervasyon şeritleri" width={1400} height={875} fetchPriority="high" />
            </div>
            <div className="telefon-cerceve">
              <img src="/ekran/isletme-ozeti.webp" alt="Telefonda işletme özeti: ciro, kasa ve doluluk" width={560} height={953} />
            </div>
            <div className="yuzen-kart k1" aria-hidden="true"><span className="nokta yesil" /> KBS bildirimi gönderildi</div>
            <div className="yuzen-kart k2" aria-hidden="true"><Ikon ad="kasa" boyut={16} /> Bugün tahsilat <b>48.750 ₺</b></div>
          </div>
        </div>
        <Dalga renk="#ffffff" />
      </section>

      <section className="guven-serit">
        <div className="kap guven-ic">
          {[
            { i: "kalkan", b: "Otomatik KBS", m: "Jandarma ve Emniyet" },
            { i: "telefon", b: "Her cihazda", m: "Telefon, tablet, bilgisayar" },
            { i: "kilit", b: "Güvenli", m: "Yedek, kayıt kilidi, 2 aşamalı giriş" },
            { i: "mesaj", b: "Türkçe destek", m: "Programı yazan ekipten" },
          ].map((x) => (
            <div key={x.b} className="guven">
              <span className="ikon-kutu"><Ikon ad={x.i} boyut={20} /></span>
              <div><b>{x.b}</b><small>{x.m}</small></div>
            </div>
          ))}
        </div>
      </section>

      <OzellikBandi />

      <section className="bolum bolum-beyaz" id="ekranlar">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Program ekranları</span>
            <h2>Resepsiyonun bütün işi, daha kısa yoldan</h2>
            <p>Her ekran gerçek bir otelin her gün yaşadığı ihtiyaçla tasarlandı. En sık yapılan işler en önde, gereksiz menü yok.</p>
          </div>
          <Sekmeler liste={sekmeler} />
          <p style={{ textAlign: "center", marginTop: 36 }}>
            <Link href="/ozellikler" className="btn btn-ince">Bütün özellikler <Ikon ad="ok" boyut={18} /></Link>
          </p>
        </div>
      </section>

      <BirGun />

      <section className="bolum bolum-koyu bolum-telefon">
        <div className="kap telefon-izgara">
          <div>
            <span className="rozet">Telefondan yönetim</span>
            <h2>Otel cebinizde, siz sahilde</h2>
            <p className="acik">Portisoft telefona uygulama gibi kurulur. Rezervasyon girin, oda planına bakın, kasayı kontrol edin. İşletme özeti ekranı bugünün cirosunu, nakdi ve doluluğu tek bakışta gösterir; her akşam özet bildirimi gelir.</p>
            <ul className="maddeler acik">
              <li><Ikon ad="tik" boyut={18} /> Ana ekrana kurulur, bildirim gönderir</li>
              <li><Ikon ad="tik" boyut={18} /> Kat görevlisi için ayrı, sade ekran</li>
              <li><Ikon ad="tik" boyut={18} /> Gece modu ve Türkçe / İngilizce</li>
            </ul>
            <Link href="/demo" className="btn btn-ana btn-buyuk" style={{ marginTop: 18 }}>Telefonunuzda deneyin <Ikon ad="ok" boyut={18} /></Link>
          </div>
          <div className="uc-telefon" aria-label="Telefon ekranları">
            <div className="telefon-tek"><img src="/ekran/tel-room-plan.webp" alt="Telefonda oda planı" width={560} height={953} loading="lazy" /></div>
            <div className="telefon-tek orta"><img src="/ekran/isletme-ozeti.webp" alt="Telefonda işletme özeti" width={560} height={953} loading="lazy" /></div>
            <div className="telefon-tek"><img src="/ekran/tel-kat-hizmetleri.webp" alt="Telefonda kat hizmetleri" width={560} height={953} loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="bolum">
        <div className="kap restoran-tanitim">
          <div className="restoran-gorsel">
            <div className="ekran-cerceve">
              <div className="cubuk"><i /><i /><i /></div>
              <img src="/ekran/pos.webp" alt="Restoran adisyon ve masa ekranı" width={1400} height={875} loading="lazy" />
            </div>
            <div className="telefon-cerceve kucuk"><img src="/ekran/qr-menu.webp" alt="QR menü" width={560} height={953} loading="lazy" /></div>
          </div>
          <div>
            <span className="rozet">Restoran ve QR menü</span>
            <h2>Restoranınız da aynı programda</h2>
            <p className="soluk">Misafir masadaki ya da odasındaki karekodu okutur, siparişini telefonundan verir. Sipariş mutfağın telefonuna sesli düşer, hesap tek dokunuşla odaya yazılır, stok kendiliğinden düşer.</p>
            <ul className="maddeler">
              <li><Ikon ad="tik" boyut={18} /> QR menü, adisyon, hesabı odaya aktarma</li>
              <li><Ikon ad="tik" boyut={18} /> Mutfak ekranı ve tükendi bildirimi</li>
              <li><Ikon ad="tik" boyut={18} /> Depo, stok ve sipariş listesi</li>
              <li><Ikon ad="tik" boyut={18} /> Masa rezervasyonu ve restoran raporu</li>
            </ul>
            <Link href="/restoran-qr-menu" className="btn btn-mavi">Restoran özellikleri <Ikon ad="ok" boyut={18} /></Link>
          </div>
        </div>
      </section>

      <section className="bolum bolum-beyaz">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Ek modüller</span>
            <h2>İhtiyacınız kadar büyüyün</h2>
            <p>Temel program her şeyi yapar. İsterseniz kanal yöneticisinden yapay zekâ asistanına kadar ek modülleri tek tıkla açtırın.</p>
          </div>
          <div className="modul-izgara">
            {a.ekModuller.slice(0, 8).map((m) => (
              <div key={m.ad} className="modul-kutu">
                <span className="ikon-kutu"><Ikon ad={m.ikon || "yildiz"} boyut={20} /></span>
                <b>{m.ad}</b>
                <small>{m.aciklama}</small>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 32 }}>
            <Link href="/ek-moduller" className="btn btn-ince">Bütün ek modüller ({a.ekModuller.length}) <Ikon ad="ok" boyut={18} /></Link>
          </p>
        </div>
      </section>

      <Baglantilar />

      {oneVideo.length > 0 && (
        <section className="bolum">
          <div className="kap">
            <div className="ust-baslik">
              <span className="rozet">Eğitim videoları</span>
              <h2>Satın almadan önce izleyin</h2>
              <p>Programın her ekranı için sesli anlatımlı kısa videolar. Personelinize program öğretmek bir saati geçmez.</p>
            </div>
            <div className="izgara izgara-3">{oneVideo.map((v) => <VideoKart key={v.id} v={v} />)}</div>
            <p style={{ textAlign: "center", marginTop: 32 }}>
              <Link href="/egitim-videolari" className="btn btn-ince">Bütün eğitim videoları ({vid.length}) <Ikon ad="ok" boyut={18} /></Link>
            </p>
          </div>
        </section>
      )}

      <Karsilastirma />

      <section className="bolum bolum-koyu">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Neden Portisoft?</span>
            <h2>Masa başında değil, bir otelin içinde doğdu</h2>
            <p>Portisoft, Avşa Adası'nda 30 odalı bir motelin her gün yaşadığı ihtiyaçlardan doğdu ve orada her gün kullanılarak gelişiyor.</p>
          </div>
          <div className="izgara izgara-3">
            {[
              { i: "hiz", b: "Hızlı ve sade", m: "En sık yapılan işler iki tıklık. Personelinize öğretmek bir saati geçmez." },
              { i: "bulut", b: "Kurulum yok, güncelleme bedava", m: "Web tabanlıdır. Yeni özellikler ek ücret olmadan, kendiliğinden gelir." },
              { i: "kalkan", b: "Verileriniz güvende", m: "Şifreli bağlantı, her gece yedek, kayıt kilidi ve işlem geçmişi." },
            ].map((x) => (
              <div key={x.b} className="kart">
                <div className="ikon-kutu"><Ikon ad={x.i} /></div>
                <h3>{x.b}</h3>
                <p>{x.m}</p>
              </div>
            ))}
          </div>
          <div className="sayilar">
            <div className="sayi"><b>50+</b><span>ekran ve rapor</span></div>
            <div className="sayi"><b>{a.ekModuller.length}</b><span>ek modül</span></div>
            <div className="sayi"><b>7/24</b><span>her cihazdan erişim</span></div>
            <div className="sayi"><b>2</b><span>dil: Türkçe, İngilizce</span></div>
          </div>
          {a.kullananlar.length > 0 && <div style={{ marginTop: 56 }}><Kullananlar a={a} /></div>}
        </div>
      </section>

      {isler.length > 0 && (
        <section className="bolum" id="yaptigimiz-isler">
          <div className="kap">
            <div className="ust-baslik">
              <span className="rozet">Yaptığımız işler</span>
              <h2>Otel programının yanında web siteleri de yapıyoruz</h2>
              <p>Tasarladığımız web siteleri, geliştirdiğimiz yazılımlar ve yapım aşamasındaki yeni projeler.</p>
            </div>
            <div className="izgara izgara-3">{isler.map((r) => <ReferansKart key={r.id} r={r} />)}</div>
            <p style={{ textAlign: "center", marginTop: 18 }}>
              <Link href="/referanslar" className="btn btn-ince">Tüm işlerimiz <Ikon ad="ok" boyut={16} /></Link>{" "}
              <Link href="/web-tasarim" className="btn btn-ince">Web sitesi yaptırın <Ikon ad="ok" boyut={16} /></Link>
            </p>
          </div>
        </section>
      )}

      <Baslangic />

      <section className="bolum" id="paketler">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">{a.kampanyaAcik ? a.kampanyaBaslik : "Paketler"}</span>
            <h2>Oda sayınıza göre öde, bütün özellikleri kullan</h2>
            <p>{a.kampanyaAcik ? a.kampanyaMetni : "Bütün temel özellikler her pakette var."}</p>
          </div>
          <Paketler a={a} />
          <p style={{ textAlign: "center", marginTop: 18 }}><Link href="/fiyatlar" className="btn btn-ince">Fiyat ayrıntıları ve ek modüller <Ikon ad="ok" boyut={16} /></Link></p>
        </div>
      </section>

      <section className="bolum bolum-beyaz" id="sss">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Sık sorulan sorular</span>
            <h2>Aklınıza takılanlar</h2>
          </div>
          <Sss />
        </div>
      </section>

      {son.length > 0 && (
        <section className="bolum">
          <div className="kap">
            <div className="ust-baslik">
              <span className="rozet">Blog</span>
              <h2>Otelciler için rehberler</h2>
            </div>
            <div className="izgara izgara-3">{son.slice(0, 3).map((y) => <YaziKart key={y.id} y={y} />)}</div>
          </div>
        </section>
      )}

      <CagriBandi a={a} />
    </>
  );
}
