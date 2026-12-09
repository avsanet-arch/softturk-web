import Link from "next/link";
import { sayfaMeta } from "@/lib/site";
import { Ikon } from "@/components/ikon";
import { SayfaUst } from "@/components/bolumler";
import { Kopyala } from "@/components/kopyala";
import { ayarlariGetir } from "@/lib/veri";

export const metadata = sayfaMeta({
  baslik: "Canlı Demo Restoran | Restoran Programını Hemen Deneyin (restoran / demo)",
  aciklama: "Portisoft restoran programının canlı demo restoranına kullanıcı adı restoran, şifre demo ile girin; masa planı, adisyon, QR menü, mutfak ekranı, masa rezervasyonu ve depo ekranlarını kendiniz deneyin.",
  yol: "/demo-restoran",
});

const DENE = [
  { i: "kasa", b: "Masa planı ve adisyon", m: "Masaya dokunup adisyon açın, ürün ekleyin, hesabı nakit ya da kartla kapatın." },
  { i: "qr", b: "QR menü", m: "Masaların karekodlarını görün, misafir gözüyle menüden sipariş verin." },
  { i: "zil", b: "Mutfak ekranı", m: "Gelen siparişleri hazırlanıyor ve hazır diye işaretleyin." },
  { i: "takvim", b: "Masa rezervasyonu", m: "Bugünün ve yarının rezervasyonlarını görün, yenisini ekleyin." },
  { i: "kutu", b: "Depo ve stok", m: "Azalan ve biten ürün uyarılarına, sipariş listesine bakın." },
  { i: "telefon", b: "Telefonda", m: "Aynı bilgilerle telefonunuzdan girin; garson ve aşçı ekranları telefona göre açılır." },
];

export default async function DemoRestoran() {
  const a = await ayarlariGetir();
  const giris = `${(a.programAdresi || "https://otel.portisoft.com").replace(/\/+$/, "")}/giris`;
  return (
    <>
      <SayfaUst baslik="Canlı demo restoran" metin="Aşağıdaki bilgilerle programa girin, kısa formda adınızı ve restoranınızı yazın, tüm ekranları örnek bir DEMO restoran üzerinde kendiniz deneyin. Kayıtlar örnektir, her gece sıfırlanır." yol={[{ ad: "Canlı demo restoran", yol: "/demo-restoran" }]} />
      <section className="bolum">
        <div className="kap demo-izgara">
          <div className="demo-kart">
            <span className="demo-rozet"><span className="nokta" /> Demo restoran açık</span>
            <h2>Giriş bilgileri</h2>
            <div className="demo-bilgi">
              <div><small>Kullanıcı adı</small><code>restoran</code><Kopyala deger="restoran" etiket="Kullanıcı adını" /></div>
              <div><small>Şifre</small><code>demo</code><Kopyala deger="demo" etiket="Şifreyi" /></div>
            </div>
            <a className="btn btn-ana btn-buyuk demo-git" href={giris} target="_blank" rel="nofollow noopener">
              Demoya giriş yap <Ikon ad="ok" boyut={18} />
            </a>
            <div className="demo-uyari" role="note">
              <strong><Ikon ad="kalkan" boyut={18} /> Burası bir DEMO restoran</strong>
              <p>Tüm kayıtlar örnektir ve <b>her gece sıfırlanır</b>; dilediğiniz gibi deneyin.</p>
              <p>Şifre, kullanıcı ve işletme ayarları ile SMS, e-posta gibi dış gönderimler demoda <b>kapalıdır</b>. Lütfen gerçek müşteri bilgisi girmeyin.</p>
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
              <p>Kendi menünüz ve masalarınızla kullanmak ister misiniz? Bizi arayın, işletmenize göre kuralım.</p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link className="btn btn-ana" href="/iletisim">Teklif alın</Link>
                <Link className="btn btn-cizgi" href="/restoran-programi">Restoran programı</Link>
                <Link className="btn btn-cizgi" href="/egitim-videolari/program/restoran">Eğitim videoları</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
