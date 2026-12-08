import Link from "next/link";
import { Ikon } from "./ikon";

/* Ana sayfanın tanıtım bölümleri: özellik bandı, bir gün akışı, karşılaştırma, bağlantılar, başlama adımları */

const BANT = [
  ["takvim", "Room Plan"], ["kalkan", "Otomatik KBS"], ["kasa", "Kasa ve gün sonu"], ["etiket", "Hızlı fiyat"], ["grafik", "Doluluk ve ADR"],
  ["qr", "QR menü"], ["kasik", "Restoran ve POS"], ["kutu", "Depo ve stok"], ["supurge", "Kat hizmetleri"], ["kimlik", "Kimlik okutma"],
  ["mesaj", "WhatsApp / SMS"], ["dunya", "Kanal yöneticisi"], ["web", "Rezervasyon motoru"], ["fatura", "Fatura ve cari"], ["hediye", "Doğum günü mesajı"],
  ["wifi", "Misafir Wi‑Fi"], ["sihir", "Yapay zekâ asistanı"], ["kilit", "İki aşamalı giriş"],
] as const;

export function OzellikBandi() {
  const l = [...BANT, ...BANT];
  return (
    <div className="bant" aria-label="Portisoft özellikleri">
      <div className="bant-ic">
        {l.map(([i, ad], k) => (
          <span key={k} className="bant-oge" aria-hidden={k >= BANT.length}>
            <Ikon ad={i} boyut={17} /> {ad}
          </span>
        ))}
      </div>
    </div>
  );
}

const GUN = [
  { saat: "08:30", baslik: "Güne özetle başlayın", metin: "Ana ekran bugün kimin gireceğini, kimin çıkacağını, kaç oda boş kaldığını ve aranması gereken misafirleri tek sayfada gösterir.", resim: "/ekran/ana-ekran.webp", tel: false, ikon: "zil" },
  { saat: "10:00", baslik: "Kat görevlisi telefondan çalışır", metin: "Çıkış yapan oda kendiliğinden kirliye düşer. Görevli temizlediği odayı telefonundan tek dokunuşla temiz yapar; resepsiyon anında görür.", resim: "/ekran/tel-kat-hizmetleri.webp", tel: true, ikon: "supurge" },
  { saat: "11:15", baslik: "Telefon çaldı: rezervasyon bir dakikada", metin: "Tarihleri seçin, program tarih aralığına en uygun boş odayı önersin, fiyat tablodan gelsin. Kaporayı alın, onay formunu WhatsApp'tan gönderin.", resim: "/ekran/rezervasyon.webp", tel: false, ikon: "takvim" },
  { saat: "14:00", baslik: "Misafir geldi, KBS kendiliğinden gitti", metin: "Kimliği okutun, girişi yapın. Bildirim Jandarma'ya ya da Emniyet'e otomatik gider; eksik bilgi kalırsa program uyarır.", resim: "/ekran/kbs.webp", tel: false, ikon: "kalkan" },
  { saat: "20:30", baslik: "Restoranda sipariş, hesap odaya", metin: "Misafir masadaki karekodu okutur, siparişi telefondan verir. Mutfak ekranı öter, adisyon tek dokunuşla odanın hesabına yazılır.", resim: "/ekran/qr-menu.webp", tel: true, ikon: "qr" },
  { saat: "23:45", baslik: "Gün sonu ve patron ekranı", metin: "Kasa kuruşu kuruşuna kapanır, gün sonu alınır. Siz de evden işletme özetine bakarsınız: ciro, nakit, kart, doluluk.", resim: "/ekran/isletme-ozeti.webp", tel: true, ikon: "grafik" },
];

export function BirGun() {
  return (
    <section className="bolum bir-gun" id="bir-gun">
      <div className="kap">
        <div className="ust-baslik">
          <span className="rozet">Portisoft ile bir gün</span>
          <h2>Sabahtan gece yarısına, otelinizin her saati</h2>
          <p>Bir sezon gününü baştan sona Portisoft ile yaşayın. Her adım, gerçek bir otelin gerçek ihtiyacından doğdu.</p>
        </div>
        <ol className="gun-akis">
          {GUN.map((g, i) => (
            <li key={g.saat} className={`gun-adim belir${i % 2 ? " ters" : ""}`}>
              <div className="gun-yazi">
                <span className="gun-saat"><Ikon ad={g.ikon} boyut={16} /> {g.saat}</span>
                <h3>{g.baslik}</h3>
                <p>{g.metin}</p>
              </div>
              <div className={`gun-resim${g.tel ? " tel" : ""}`}>
                <img src={g.resim} alt={g.baslik} loading="lazy" decoding="async" width={g.tel ? 560 : 1400} height={g.tel ? 953 : 875} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const KARSI: [string, string, string, string][] = [
  // özellik, defter / Excel, klasik masaüstü program, Portisoft
  ["Telefondan kullanım", "hayir", "kismen", "evet"],
  ["Kurulum ve sunucu derdi", "yok", "var", "yok"],
  ["Otomatik KBS bildirimi", "hayir", "kismen", "evet"],
  ["Sürükle bırak oda planı", "hayir", "evet", "evet"],
  ["Aynı kaydı iki kişi bozamaz (kayıt kilidi)", "hayir", "kismen", "evet"],
  ["Kullanıcı ve ödeme türüne göre kasa", "hayir", "evet", "evet"],
  ["Restoran, QR menü, stok aynı programda", "hayir", "kismen", "evet"],
  ["Yeni özellikler ücretsiz ve kendiliğinden", "hayir", "hayir", "evet"],
  ["Otel sahibi için telefon özet ekranı", "hayir", "hayir", "evet"],
];
const ISARET: Record<string, { t: string; c: string }> = {
  evet: { t: "Var", c: "evet" }, hayir: { t: "Yok", c: "hayir" }, kismen: { t: "Kısmen", c: "kismen" },
  yok: { t: "Yok", c: "evet" }, var: { t: "Var", c: "hayir" },
};

export function Karsilastirma() {
  return (
    <section className="bolum bolum-beyaz" id="karsilastirma">
      <div className="kap">
        <div className="ust-baslik">
          <span className="rozet">Neden geçmeli?</span>
          <h2>Defterden, Excel'den ve eski programdan farkı</h2>
          <p>Çoğu tesis ya defter ve Excel ile ya da yıllar önce kurulmuş bir masaüstü programla çalışıyor. Farkı tek tabloda görün.</p>
        </div>
        <div className="karsi-kap belir">
          <table className="karsi">
            <thead>
              <tr><th scope="col">Özellik</th><th scope="col">Defter / Excel</th><th scope="col">Klasik masaüstü program</th><th scope="col" className="biz">Portisoft</th></tr>
            </thead>
            <tbody>
              {KARSI.map(([ad, ...d]) => (
                <tr key={ad}>
                  <th scope="row">{ad}</th>
                  {d.map((x, i) => (
                    <td key={i} className={i === 2 ? "biz" : ""}>
                      <span className={`isaret ${ISARET[x].c}`}>{ISARET[x].c === "evet" ? <Ikon ad="tik" boyut={14} /> : ISARET[x].c === "hayir" ? "✕" : "~"} <span className="isaret-yazi">{ISARET[x].t}</span></span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const BAGLANTI = [
  { i: "kalkan", b: "KBS", m: "Jandarma ve Emniyet kimlik bildirimi" },
  { i: "grafik", b: "Turizm veri bildirimi", m: "Aylık konaklama istatistiği" },
  { i: "fatura", b: "E-fatura", m: "Gelen faturadan stok girişi" },
  { i: "mesaj", b: "WhatsApp ve SMS", m: "Onay, ön kayıt, yorum isteği" },
  { i: "dunya", b: "Kanal yöneticisi", m: "Online kanallara müsaitlik ve fiyat" },
  { i: "posta", b: "Kanal e-postaları", m: "Rezervasyon e-postasından kayıt" },
  { i: "web", b: "Online ödeme", m: "Rezervasyon motorunda kartla ödeme" },
  { i: "wifi", b: "Misafir Wi‑Fi", m: "Karekodla internet bağlantısı" },
];

export function Baglantilar() {
  return (
    <section className="bolum bolum-koyu baglanti-bolum">
      <div className="kap">
        <div className="ust-baslik">
          <span className="rozet">Bağlantılar</span>
          <h2>Resmî bildirimlerden online satışa, her şey bağlı</h2>
          <p>Elle yaptığınız tekrar eden işleri program yapar. Bağlantılar otelinize göre açılır, kurulumunu biz yaparız.</p>
        </div>
        <div className="baglanti-izgara">
          {BAGLANTI.map((x) => (
            <div key={x.b} className="baglanti belir">
              <span className="ikon-kutu"><Ikon ad={x.i} boyut={20} /></span>
              <div><b>{x.b}</b><small>{x.m}</small></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Baslangic() {
  const adimlar = [
    { i: "mesaj", b: "Formu doldurun ya da arayın", m: "Oda sayınızı ve nasıl çalıştığınızı konuşalım. Size uygun paketi birlikte seçelim." },
    { i: "anahtar", b: "Kurulumu biz yapalım", m: "Odalarınızı, fiyatlarınızı ve kullanıcılarınızı tanımlıyoruz. Eski kayıtlarınızı da aktarabiliriz." },
    { i: "oynat", b: "Ekibinize eğitim", m: "Uzaktan bağlanıp personelinize gösteriyoruz. Her ekranın sesli eğitim videosu da hazır." },
    { i: "hiz", b: "Aynı gün kullanmaya başlayın", m: "Program internetten çalışır. Bilgisayar, tablet ya da telefon; hiçbir şey kurmazsınız." },
  ];
  return (
    <section className="bolum bolum-beyaz" id="nasil-baslarim">
      <div className="kap">
        <div className="ust-baslik">
          <span className="rozet">Nasıl başlarım?</span>
          <h2>Dört adımda programınız hazır</h2>
          <p>Teknik bilgi gerekmez. Bütün kurulum ve eğitim fiyata dahildir.</p>
        </div>
        <ol className="baslangic">
          {adimlar.map((x, k) => (
            <li key={x.b} className="kart belir">
              <span className="baslangic-no">{k + 1}</span>
              <span className="ikon-kutu"><Ikon ad={x.i} boyut={22} /></span>
              <h3>{x.b}</h3>
              <p>{x.m}</p>
            </li>
          ))}
        </ol>
        <p style={{ textAlign: "center", marginTop: 32 }}>
          <Link href="/demo" className="btn btn-ana btn-buyuk">Ücretsiz deneyin <Ikon ad="ok" boyut={18} /></Link>
        </p>
      </div>
    </section>
  );
}
