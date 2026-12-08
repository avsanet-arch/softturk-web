import Link from "next/link";
import { Ikon } from "./ikon";

/* Referanslar › Portisoft Otel Programı sayfasının ayrıntılı vaka çalışması bölümleri */

const SAYILAR = [
  { b: "50+", m: "ekran ve rapor" },
  { b: "15", m: "ücretli ek modül" },
  { b: "Yılların", m: "otelcilik ve yazılım birikimi" },
  { b: "0,56 sn", m: "10 eş zamanlı kullanıcıda yanıt" },
];

const SORUNLAR = [
  { i: "kalkan", b: "KBS her akşam elle", m: "Misafir bildirimleri tek tek giriliyor, unutulan bildirim ceza riski doğuruyordu." },
  { i: "kasa", b: "Kasa akşam tutmuyordu", m: "Kim, hangi ödeme türüyle ne aldı belli değildi; gün sonu saatler sürüyordu." },
  { i: "telefon", b: "Telefondan çalışılamıyordu", m: "Eski program yalnız resepsiyondaki bilgisayarda açılıyordu; sezonda otel sahibi hiçbir şeyi uzaktan göremiyordu." },
  { i: "etiket", b: "Her yıl artan lisans ücreti", m: "İhtiyaca göre değişmeyen hazır bir program için her yıl daha fazla ödeniyordu." },
];

const ZAMAN = [
  { t: "01", i: "bina", b: "Otelcilikte yılların saha deneyimi", m: "Resepsiyonda, kasada, sezonun en yoğun günlerinde yaşanan her sorun not edildi. Programın her ekranı bu birikimden, gerçek bir otelin günlük işinden çıktı." },
  { t: "02", i: "kod", b: "Web ve yazılımda uzun yılların tecrübesi", m: "Yıllardır otellere, işletmelere web sitesi ve yazılım yapıyoruz. Bu tecrübe hızlı, güvenli ve telefondan rahat kullanılan bir programa dönüştü." },
  { t: "03", i: "kasa", b: "Önbüro, kasa ve raporlar", m: "Room Plan, rezervasyon, folyo, tahsilat, makbuz, gün sonu, kullanıcı yetkileri, kayıt kilidi, işlem geçmişi, iki aşamalı giriş ve gece yedeği." },
  { t: "04", i: "kalkan", b: "Resmî bildirimler", m: "Jandarma / Emniyet KBS web servisiyle otomatik kimlik bildirimi ve turizm veri bildirimi." },
  { t: "05", i: "kasik", b: "Restoran ve ek modüller", m: "QR menüden sipariş, POS, mutfak ekranı, depo ve stok; kanal e-postaları, kanal yöneticisi, rezervasyon motoru, WhatsApp / SMS, cari ve e-fatura." },
  { t: "06", i: "yildiz", b: "Portisoft markası", m: "Program Portisoft adıyla ürünleşti: turuncu kimlik, kendi sunucusu, sesli eğitim videoları ve bu web sitesi." },
];

const GALERI = [
  { r: "/ekran/room-plan.webp", a: "Room Plan: odalar ve renkli rezervasyon şeritleri" },
  { r: "/ekran/ana-ekran.webp", a: "Ana ekran: günün özeti ve günlük rutinler" },
  { r: "/ekran/rezervasyon.webp", a: "Rezervasyon formu ve hesap (folyo) paneli" },
  { r: "/ekran/kbs.webp", a: "KBS: Jandarma kimlik bildirimi ekranı" },
  { r: "/ekran/kasa.webp", a: "Kasa defteri ve tahsilatlar" },
  { r: "/ekran/rapor-doluluk.webp", a: "Oda performansı raporu" },
  { r: "/ekran/pos.webp", a: "Restoran: masalar ve adisyon" },
  { r: "/ekran/depo.webp", a: "Depo ve stok takibi" },
];

const TEKNIK = [
  { i: "bulut", b: "Web tabanlı, çok kiracılı", m: "Tek kurulumda birden çok otel; her otelin verisi ayrı. Tarayıcıdan çalışır, telefona uygulama gibi kurulur (PWA)." },
  { i: "kilit", b: "Güvenlik", m: "Şifreli bağlantı, iki aşamalı giriş, giriş denemesi sınırı, kayıt kilidi, ayrıntılı işlem geçmişi ve her gece şifreli yedek." },
  { i: "zil", b: "Anlık bildirim", m: "Yeni web rezervasyonu, QR sipariş, iptal talebi ve kritik stok ekran kapalıyken bile telefona bildirim olarak gelir." },
  { i: "sihir", b: "Yapay zekâ", m: "Kimlik kartının fotoğrafından misafir bilgilerini doldurma ve programla Türkçe konuşarak rapor alma." },
  { i: "dunya", b: "İki dil", m: "Bütün ekranlar Türkçe ve İngilizce; yabancı personel de rahatça kullanır." },
  { i: "hiz", b: "Hız", m: "Yük testinde 10 eş zamanlı kullanıcıda bile sayfalar yarım saniyede açıldı." },
];

export function PortisoftVaka() {
  return (
    <>
      <section className="bolum vaka-sayilar-bolum">
        <div className="kap">
          <div className="vaka-sayilar">
            {SAYILAR.map((x) => <div key={x.m} className="belir"><b>{x.b}</b><span>{x.m}</span></div>)}
          </div>
        </div>
      </section>

      <section className="bolum bolum-beyaz">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Başlangıç noktası</span>
            <h2>Bir motelin her gün yaşadığı dört sorun</h2>
            <p>Proje, Avşa Adası'nda 30 odalı bir motelin resepsiyonunda başladı. İlk iş, sezon boyunca en çok zaman kaybettiren işleri yazmaktı.</p>
          </div>
          <div className="izgara izgara-4">
            {SORUNLAR.map((x) => (
              <div key={x.b} className="kart belir">
                <span className="ikon-kutu"><Ikon ad={x.i} /></span>
                <h3 style={{ fontSize: "1.1rem", marginTop: 14 }}>{x.b}</h3>
                <p style={{ color: "var(--soluk)", margin: 0 }}>{x.m}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum birikim">
        <div className="kap birikim-kap">
          <div className="birikim-sol belir">
            <span className="rozet">Nasıl yaptık?</span>
            <h2>Yılların bilgi birikimi, tek bir programda</h2>
            <p>Portisoft bir anda ortaya çıkmadı. Otelcilikte ve yazılımda uzun yıllar boyunca biriken tecrübe, her gün canlı kullanılan bir programa dönüştü.</p>
            <blockquote className="birikim-soz">
              “Otel sahibi bir sabah istediğini çoğu zaman aynı akşam programda gördü.”
            </blockquote>
            <ul className="tik-liste">
              <li><Ikon ad="tik" /> Gerçek bir otelde, sezon içinde denendi</li>
              <li><Ikon ad="tik" /> Her ekran otelcinin diliyle yazıldı</li>
              <li><Ikon ad="tik" /> Bugün de her gün geliştiriliyor</li>
            </ul>
          </div>
          <ol className="birikim-izgara">
            {ZAMAN.map((x) => (
              <li key={x.t} className="birikim-kart belir">
                <div className="birikim-ust">
                  <span className="birikim-ikon"><Ikon ad={x.i} /></span>
                  <span className="birikim-no">{x.t}</span>
                </div>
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
            <span className="rozet">Ekranlar</span>
            <h2>Programdan görüntüler</h2>
            <p>Görüntülerdeki bütün isimler ve kayıtlar örnektir.</p>
          </div>
          <div className="vaka-galeri">
            {GALERI.map((x) => (
              <a key={x.r} href={x.r} target="_blank" rel="noopener" className="vaka-resim belir">
                <img src={x.r} alt={x.a} loading="lazy" decoding="async" width={1400} height={875} />
                <span>{x.a}</span>
              </a>
            ))}
          </div>
          <div className="vaka-telefonlar">
            {[["/ekran/isletme-ozeti.webp", "İşletme özeti"], ["/ekran/tel-room-plan.webp", "Telefonda Room Plan"], ["/ekran/tel-kat-hizmetleri.webp", "Kat hizmetleri"], ["/ekran/qr-menu.webp", "QR menü"], ["/ekran/mutfak.webp", "Mutfak ekranı"]].map(([r, a]) => (
              <figure key={r} className="belir"><img src={r} alt={a} loading="lazy" decoding="async" width={560} height={953} /><figcaption>{a}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum bolum-koyu">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Teknik taraf</span>
            <h2>Sağlam bir altyapı, sade bir ekran</h2>
            <p>Otelcinin görmediği tarafta da işler doğru kuruldu: güvenlik, yedek, hız ve bakım.</p>
          </div>
          <div className="izgara izgara-3">
            {TEKNIK.map((x) => (
              <div key={x.b} className="kart belir">
                <span className="ikon-kutu"><Ikon ad={x.i} /></span>
                <h3 style={{ fontSize: "1.1rem", marginTop: 14 }}>{x.b}</h3>
                <p style={{ margin: 0 }}>{x.m}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum bolum-beyaz">
        <div className="kap vaka-sonuc">
          <div>
            <span className="rozet">Sonuç</span>
            <h2>Bugün başka otellerde de çalışıyor</h2>
            <p>Bir otelin içinden çıkan program, bugün Portisoft adıyla otel, motel ve pansiyonlara sunuluyor. Her yeni otelin isteği, programı bütün kullanıcılar için biraz daha iyi yapıyor.</p>
            <ul className="tik-liste">
              <li><Ikon ad="tik" boyut={18} /> KBS bildirimi artık kendiliğinden gidiyor</li>
              <li><Ikon ad="tik" boyut={18} /> Kasa her akşam dakikalar içinde kapanıyor</li>
              <li><Ikon ad="tik" boyut={18} /> Otel sahibi işletmesini telefonundan izliyor</li>
              <li><Ikon ad="tik" boyut={18} /> Restoran ve oda hesabı aynı programda</li>
            </ul>
            <div className="kahraman-dugmeler" style={{ marginTop: 26 }}>
              <Link href="/ozellikler" className="btn btn-ana">Bütün özellikler <Ikon ad="ok" boyut={18} /></Link>
              <Link href="/egitim-videolari" className="btn btn-ince"><Ikon ad="oynat" boyut={18} /> Eğitim videoları</Link>
            </div>
          </div>
          <div className="vaka-sonuc-gorsel">
            <img src="/ekran/room-plan.webp" alt="Portisoft Room Plan" loading="lazy" width={1400} height={875} />
            <img className="tel" src="/ekran/isletme-ozeti.webp" alt="Portisoft işletme özeti" loading="lazy" width={560} height={953} />
          </div>
        </div>
      </section>
    </>
  );
}
