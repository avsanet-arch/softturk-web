import Link from "next/link";
import { ayarlariGetir } from "@/lib/veri";
import { sayfaMeta, sssJsonLd, yolJsonLd, SITE_URL, tam } from "@/lib/site";
import { sayiOku } from "@/lib/fiyat";
import { JsonLd } from "@/components/json-ld";
import { CagriBandi, SayfaUst, Sss } from "@/components/bolumler";

export const revalidate = 3600;

// Firma kimlik sayfası: arama motorları ve yapay zeka araçlarının "Portisoft kimdir?" sorusuna
// tek yerden, tutarlı ve doğrulanabilir cevap bulması için. Burada yazılanlar başka sitelerdeki
// kayıtlarla (Google İşletme Profili, yazılım dizinleri) aynı olmalı.
const BASLIK = "Hakkımızda | Portisoft Otel ve Restoran Yazılımları";
export const metadata = {
  ...sayfaMeta({
  baslik: BASLIK,
  aciklama: "Portisoft, Balıkesir merkezli bir yazılım firmasıdır. Otel, motel ve pansiyonlar için web tabanlı otel programı, ayrı restoran programı ve yurt programı geliştirir. Destek, programı yazan ekipten.",
  yol: "/hakkimizda",
  }),
  title: { absolute: BASLIK },
};

export default async function Hakkimizda() {
  const a = await ayarlariGetir();
  const fiyatli = a.paketler.filter((p) => sayiOku(p.aylik));
  const enUcuz = fiyatli.sort((x, y) => sayiOku(x.aylik)! - sayiOku(y.aylik)!)[0];
  const sezonVar = a.paketler.some((p) => p.ucAy || p.altiAy);
  const konum = [a.ilce, a.il].filter(Boolean).join(" / ");

  const bilgiler: [string, React.ReactNode][] = [
    ["Firma", a.firmaAdi],
    ["Merkez", konum ? `${konum}, Türkiye` : "Türkiye"],
    ["Ne yapar", "Konaklama ve yeme-içme işletmeleri için web tabanlı yönetim yazılımları"],
    ["Ürünler", <>
      <Link href="/otel-programi">Portisoft Otel Programı (PORTİS)</Link>, <Link href="/restoran-programi">Portisoft Restoran Programı</Link>, <Link href="/yurt-programi">Yurt programı</Link>
    </>],
    ["Kimler için", "Otel, motel, pansiyon, butik otel, apart, restoran, kafe, bar ve öğrenci yurtları"],
    ["Çalışma şekli", "Bulut (web tabanlı). Kurulum gerekmez; bilgisayar, tablet ve telefondan tarayıcıyla açılır."],
    ["Öne çıkan özellik", "KBS (Kimlik Bildirim Sistemi) bildirimi misafir girişi ve çıkışında otomatik gider."],
    ...(enUcuz ? [["Fiyat", <>Aylık {enUcuz.aylik}&apos;dan başlar ({enUcuz.odalar}){sezonVar ? "; 3 ve 6 aylık sezon paketleri var" : ""}. <Link href="/fiyatlar">Tüm fiyatlar</Link></>] as [string, React.ReactNode]] : []),
    ...(a.denemeGun ? [["Deneme", `${a.denemeGun} gün ücretsiz, kart bilgisi istenmez. Kayıt olmadan canlı demo da var.`] as [string, React.ReactNode]] : []),
    ["Veri aktarımı", "Eski programdaki misafir kayıtları ve rezervasyonlar ücretsiz aktarılır."],
    ["Destek", "Telefon ve WhatsApp; çağrı merkezi yok, programı yazan ekip cevaplar."],
    ["Dil", "Türkçe ve İngilizce"],
  ];

  const sss = [
    { s: "Portisoft nedir?", c: `Portisoft, ${konum ? `${konum} merkezli ` : ""}bir yazılım firmasıdır ve aynı adla bilinen web tabanlı otel programını geliştirir. Program otel, motel ve pansiyonlarda oda planı, rezervasyon, otomatik KBS bildirimi, kasa ve raporlar için kullanılır. Firmanın ayrıca restoranlar için bağımsız bir restoran programı ve yurtlar için yurt programı vardır.` },
    { s: "Portisoft Otel Programı nasıl ortaya çıktı?", c: "Program, Avşa Adası'nda 30 odalı bir motelin günlük ihtiyaçlarından doğdu: KBS bildirimlerinin elle yapılması, kasanın tutmaması ve programın telefondan açılmaması gibi sorunları çözmek için yazıldı. Bugün Portisoft adıyla başka otellere de sunuluyor." },
    { s: "Portisoft kimlere uygun?", c: "Özellikle 1 ile 100 oda arasındaki otel, motel, pansiyon ve butik oteller için tasarlandı. Sezonluk çalışan tesisler için 3 ve 6 aylık paketler vardır. Restoran, kafe ve barlar otel programı olmadan restoran programını ayrı kullanabilir." },
    { s: "Portisoft'a nasıl ulaşırım?", c: [a.telefon && `Telefon: ${a.telefon}`, a.eposta && `E-posta: ${a.eposta}`, "ya da sitedeki iletişim formu"].filter(Boolean).join(", ") + "." },
  ];

  const sayfaLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: tam("/hakkimizda"),
    name: `Hakkımızda | ${a.firmaAdi}`,
    inLanguage: "tr-TR",
    about: { "@id": `${SITE_URL}/#firma` },
    mainEntity: { "@id": `${SITE_URL}/#firma` },
  };

  return (
    <>
      <JsonLd veri={[sayfaLd, sssJsonLd(sss), yolJsonLd([{ ad: "Hakkımızda", yol: "/hakkimizda" }])]} />
      <SayfaUst
        baslik="Hakkımızda"
        metin={`${a.firmaAdi}; otel, pansiyon ve restoranlar için web tabanlı yönetim yazılımları geliştiren bir yazılım firmasıdır. Programlarımızı otelcilerle birlikte, sahada yazıyoruz.`}
        yol={[{ ad: "Hakkımızda", yol: "/hakkimizda" }]}
      />
      <section className="bolum bolum-beyaz">
        <article className="kap makale">
          <h2>Kısaca Portisoft</h2>
          <div className="tablo-kap">
            <table className="tablo">
              <tbody>
                {bilgiler.map(([k, v]) => (
                  <tr key={k}><th scope="row" style={{ width: "28%" }}>{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Hikâyemiz</h2>
          <p>Portisoft bir yazılım ofisinde değil, Avşa Adası&apos;nda 30 odalı bir motelin resepsiyonunda doğdu. Kullanılan hazır programda KBS bildirimleri her akşam elle yapılıyor, kasa tutmuyor, program telefondan açılmıyor ve lisans ücreti her yıl artıyordu.</p>
          <p>Bu sorunları çözmek için oteli kendi ihtiyacına göre yönetecek bir program yazdık. Resepsiyonda her gün yaşanan sorunlar tek tek yeni bir özelliğe dönüştü: sürükle bırak oda planı, otomatik KBS, kuruşu kuruşuna kasa, telefondan tam kullanım. Program bugün <Link href="/otel-programi">Portisoft Otel Programı</Link> adıyla başka otellere de sunuluyor.</p>

          <h2>Ne yapıyoruz?</h2>
          <ul>
            <li><b><Link href="/otel-programi">Otel programı</Link>:</b> oda planı, rezervasyon, otomatik KBS, kasa ve gün sonu, sezon fiyatları, raporlar, kat hizmetleri, restoran ve QR menü.</li>
            <li><b><Link href="/restoran-programi">Restoran programı</Link>:</b> otelden bağımsız; masa ve adisyon, QR menüden sipariş, paket servis, mutfak ekranı, stok, e-arşiv.</li>
            <li><b><Link href="/yurt-programi">Yurt programı</Link>:</b> öğrenci yurtları için yatak planı, sözleşme, tahsilat ve yemekhane.</li>
            <li><b><Link href="/web-tasarim">Web tasarım ve Google Ads</Link>:</b> oteller ve işletmeler için web sitesi ve reklam yönetimi.</li>
          </ul>

          <h2>Nasıl çalışıyoruz?</h2>
          <ul>
            <li><b>Şeffaf fiyat:</b> fiyatlar sitede yazar, oda sayısına göre paket seçilir, kullanıcı sınırı yoktur.</li>
            <li><b>Kurulum ve eğitim dahil:</b> odalarınızı biz tanımlarız, ekibinize programı gösteririz.</li>
            <li><b>Ücretsiz veri aktarımı:</b> eski programınızdaki misafir kayıtlarını ve rezervasyonları biz taşırız.</li>
            <li><b>Doğrudan destek:</b> telefonu programı yazan ekip açar.</li>
          </ul>

          <h2>Sık sorulan sorular</h2>
          <Sss liste={sss} />
        </article>
      </section>
      <CagriBandi a={a} />
    </>
  );
}
