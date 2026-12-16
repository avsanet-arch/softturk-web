import Link from "next/link";
import { sayfaMeta, sssJsonLd } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Ikon } from "@/components/ikon";
import { SayfaUst, Sss } from "@/components/bolumler";
import { Kopyala } from "@/components/kopyala";
import { ayarlariGetir } from "@/lib/veri";
import { TalepFormu } from "@/components/talep-formu";

export const metadata = sayfaMeta({
  baslik: "Otel Programı Canlı Demo | Otel Yazılımını Hemen Deneyin",
  aciklama: "Portisoft otel programını (otel yazılımı / PMS) canlı demo otelde ücretsiz deneyin: kullanıcı adı demo, şifre demo. Oda planı, rezervasyon, otomatik KBS, kasa, raporlar ve restoran.",
  yol: "/demo-otel",
});

// Reklam kalite puanı: sayfa, aranan kelimeleri (otel programı, otel yazılımı, otel otomasyonu, pansiyon programı, KBS) açıkça içersin
const NEDEN = [
  { i: "kalkan", b: "Otomatik KBS bildirimi", m: "Misafir girişi yapıldığında Jandarma / Emniyet KBS bildirimi kendiliğinden gider." },
  { i: "takvim", b: "Kolay otel otomasyonu", m: "Oda planı, rezervasyon, giriş-çıkış ve housekeeping tek ekranda; eğitim gerektirmez." },
  { i: "kasa", b: "Kasa, cari ve raporlar", m: "Gün sonu, doluluk, gelir ve kasa raporları; misafir ve acenta cari hesapları." },
  { i: "telefon", b: "Bulut tabanlı otel yazılımı", m: "Kurulum yok; bilgisayar, tablet ve telefondan her yerden çalışır, verileriniz yedeklenir." },
  { i: "kasik", b: "Restoran ve QR menü dahil", m: "Adisyon, odaya hesap atma, mutfak ekranı ve karekodlu menü aynı programda." },
  { i: "kimlik", b: "Otel, motel, pansiyon, apart", m: "Küçük pansiyondan butik otele; oda sayınıza göre paket, sınırsız kullanıcı." },
];

// Aranan kelimelerle (otel programı, otel yazılımı, otel otomasyonu, pansiyon programı, KBS, PMS, fiyat) sorular
const SORULAR = [
  { s: "Otel programı nedir, ne işe yarar?", c: "Otel programı (otel yazılımı, otel otomasyonu ya da PMS) rezervasyon, oda planı, misafir giriş-çıkışı, KBS bildirimi, kasa ve raporları tek yerden yönetmenizi sağlar. Portisoft bunları web tabanlı, kurulum gerektirmeyen tek bir programda toplar." },
  { s: "Demo otelde neleri deneyebilirim?", c: "Kullanıcı adı demo, şifre demo ile girip oda planı, rezervasyon, giriş-çıkış, hesap ve kasa, raporlar, restoran ve QR menü ekranlarını kendiniz kullanabilirsiniz. Kayıtlar örnektir ve her gece sıfırlanır." },
  { s: "KBS bildirimi otomatik mi gidiyor?", c: "Evet. Misafir girişi yapıldığında Jandarma ve Emniyet KBS bildirimi program tarafından otomatik gönderilir. Demoda dış gönderimler kapalıdır, gerçek hesabınızda açılır." },
  { s: "Pansiyon, motel ve apart için uygun mu?", c: "Evet. Portisoft küçük pansiyon ve motellerden butik otellere kadar her konaklama tesisi için tasarlandı. Oda sayınıza göre paket seçersiniz, kullanıcı sayısı sınırsızdır." },
  { s: "Eski programımdaki kayıtlar ne olacak?", c: "Eski otel programınızdaki misafir kayıtları, ileri tarihli rezervasyonlar, oda ve fiyat tanımları ile cari bakiyeleriniz Portisoft'a ücretsiz aktarılır. Aktarımı ekibimiz yapar; Excel / CSV dosyası ya da eski programın yedeği yeterlidir. Hiçbir kaydınız kaybolmaz, sıfırdan başlamazsınız." },
  { s: "Bilgisayara kurulum gerekiyor mu?", c: "Hayır. Bulut tabanlı otel programıdır; bilgisayar, tablet ve telefondan internet tarayıcısıyla çalışır. Kurulum ve eğitim desteği bizden." },
  { s: "Otel programı fiyatları nasıl belirleniyor?", c: "Fiyat, tesisinizin oda sayısına göre seçilen pakete göre belirlenir. Paketleri Fiyatlar sayfasında görebilir ya da formu doldurup size özel teklif isteyebilirsiniz." },
];

const DENE = [
  { i: "takvim", b: "Oda planı", m: "Sürükle-bırak ile rezervasyon taşıyın, oda değiştirin, boş odaları görün." },
  { i: "kimlik", b: "Rezervasyon ve giriş", m: "Yeni rezervasyon açın, misafir bilgilerini girin, giriş-çıkış yapın." },
  { i: "kasa", b: "Hesap ve kasa", m: "Ödeme alın, ekstra ekleyin, makbuz yazdırın, gün sonuna bakın." },
  { i: "grafik", b: "Raporlar", m: "Doluluk, gelir ve kasa raporlarını örnek verilerle inceleyin." },
  { i: "kasik", b: "Restoran ve QR menü", m: "Adisyon açın, odaya hesap atın, mutfak ekranını görün." },
  { i: "telefon", b: "Telefonda", m: "Aynı bilgilerle telefonunuzdan girin; program telefona göre açılır." },
];

export default async function DemoOtel() {
  const a = await ayarlariGetir();
  const giris = `${(a.programAdresi || "https://otel.portisoft.com").replace(/\/+$/, "")}/giris`;
  return (
    <>
      <JsonLd veri={sssJsonLd(SORULAR)} />
      <SayfaUst baslik="Otel programı canlı demo" metin="Portisoft otel yazılımını kayıt beklemeden deneyin: aşağıdaki bilgilerle girin, kısa formda adınızı ve otelinizi yazın; oda planı, rezervasyon, KBS, kasa ve raporları örnek bir DEMO otel üzerinde kendiniz kullanın. Beğenirseniz eski programınızdaki kayıtlarınızı ücretsiz aktarıyoruz." yol={[{ ad: "Canlı demo", yol: "/demo-otel" }]} />
      <section className="bolum">
        <div className="kap">
          <div className="aktarim-bant" role="note">
            <div className="aktarim-ikon"><Ikon ad="bulut" boyut={34} /></div>
            <div>
              <span className="aktarim-rozet">Ücretsiz veri aktarımı</span>
              <h2>Eski programınızdaki kayıtlarınız ücretsiz aktarılır</h2>
              <p>Yeni programa geçerken sıfırdan başlamazsınız. Misafirleriniz, rezervasyonlarınız ve hesaplarınız Portisoft&apos;a taşınır; aktarımı ekibimiz yapar, hiçbir kaydınız kaybolmaz.</p>
              <ul>
                <li><Ikon ad="tik" boyut={16} /> Misafir kayıtları</li>
                <li><Ikon ad="tik" boyut={16} /> İleri tarihli rezervasyonlar</li>
                <li><Ikon ad="tik" boyut={16} /> Oda ve fiyat tanımları</li>
                <li><Ikon ad="tik" boyut={16} /> Cari ve acenta bakiyeleri</li>
              </ul>
            </div>
            <a href="#form" className="btn btn-buyuk">Aktarımı konuşalım <Ikon ad="ok" boyut={18} /></a>
          </div>
        </div>
        <div className="kap demo-izgara">
          <div className="demo-kart">
            <span className="demo-rozet"><span className="nokta" /> Demo otel açık</span>
            <h2>Giriş bilgileri</h2>
            <div className="demo-bilgi">
              <div><small>Kullanıcı adı</small><code>demo</code><Kopyala deger="demo" etiket="Kullanıcı adını" /></div>
              <div><small>Şifre</small><code>demo</code><Kopyala deger="demo" etiket="Şifreyi" /></div>
            </div>
            <a className="btn btn-ana btn-buyuk demo-git" href={giris} target="_blank" rel="nofollow noopener" data-donusum="demo">
              Demoya giriş yap <Ikon ad="ok" boyut={18} />
            </a>
            <div className="demo-aktarim-not"><b>Geçişte endişeniz olmasın:</b> eski programınızdaki kayıtlar ücretsiz aktarılır.</div>
            <div className="demo-uyari" role="note">
              <strong><Ikon ad="kalkan" boyut={18} /> Burası bir DEMO otel</strong>
              <p>Tüm kayıtlar örnektir ve <b>her gece sıfırlanır</b>; dilediğiniz gibi deneyin.</p>
              <p>Şifre, kullanıcı ve otel ayarları ile KBS, SMS, e-posta gibi dış gönderimler demoda <b>kapalıdır</b>. Lütfen gerçek kişi bilgisi girmeyin.</p>
            </div>
          </div>
          <div>
            <h2>Neleri deneyebilirsiniz?</h2>
            <div className="izgara izgara-2" style={{ gap: 16, marginTop: 18 }}>
              {DENE.map((x) => (
                <div key={x.b} className="mini">
                  <div className="ikon-kutu"><Ikon ad={x.i} boyut={20} /></div>
                  <div><h3>{x.b}</h3><p>{x.m}</p></div>
                </div>
              ))}
            </div>
            <div className="demo-alt">
              <p>Kendi odalarınızla denemek ister misiniz? Sizin için ayrı ve ücretsiz bir deneme hesabı açalım.</p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link className="btn btn-ana" href="/demo">Ücretsiz deneme hesabı</Link>
                <Link className="btn btn-cizgi" href="/egitim-videolari">Eğitim videoları</Link>
                <Link className="btn btn-cizgi" href="/demo-restoran">Demo restoranı deneyin</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bolum bolum-beyaz">
        <div className="kap">
          <div className="ust-baslik">
            <h2>Neden Portisoft otel programı?</h2>
            <p>Otel, motel ve pansiyonlar için kullanımı kolay, KBS&apos;si otomatik otel otomasyonu.</p>
          </div>
          <div className="izgara izgara-3" style={{ gap: 16 }}>
            {NEDEN.map((x) => (
              <div key={x.b} className="mini">
                <div className="ikon-kutu"><Ikon ad={x.i} boyut={20} /></div>
                <div><h3>{x.b}</h3><p>{x.m}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bolum">
        <div className="kap" style={{ maxWidth: 860 }}>
          <div className="ust-baslik"><h2>Otel programı hakkında sık sorulan sorular</h2></div>
          <Sss liste={SORULAR} />
        </div>
      </section>
      <section className="bolum bolum-beyaz" id="form">
        <div className="kap" style={{ maxWidth: 560 }}>
          <TalepFormu tur="demo" baslik="Demoyu size gösterelim" aciklama="Programı kendi otelinize göre anlatalım, eski kayıtlarınızın ücretsiz aktarımını planlayalım. Bilgilerinizi bırakın, aynı gün sizi arayalım." />
        </div>
      </section>
    </>
  );
}
