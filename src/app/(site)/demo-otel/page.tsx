import Link from "next/link";
import { sayfaMeta } from "@/lib/site";
import { Ikon } from "@/components/ikon";
import { SayfaUst } from "@/components/bolumler";
import { Kopyala } from "@/components/kopyala";
import { ayarlariGetir } from "@/lib/veri";

export const metadata = sayfaMeta({
  baslik: "Canlı Demo | Otel Programını Hemen Deneyin (demo / demo)",
  aciklama: "Portisoft otel programının canlı demo oteline kullanıcı adı demo, şifre demo ile girin; oda planı, rezervasyon, giriş-çıkış, kasa ve restoran ekranlarını kendiniz deneyin.",
  yol: "/demo-otel",
});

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
      <SayfaUst baslik="Canlı demo otel" metin="Aşağıdaki bilgilerle programa girin, kısa formda adınızı ve otelinizi yazın, tüm ekranları örnek bir DEMO otel üzerinde kendiniz deneyin. Kayıtlar örnektir, her gece sıfırlanır." yol={[{ ad: "Canlı demo", yol: "/demo-otel" }]} />
      <section className="bolum">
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
    </>
  );
}
