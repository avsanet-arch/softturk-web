import Link from "next/link";
import { ayarlariGetir } from "@/lib/veri";
import { sayfaMeta, sssJsonLd, SITE_URL, tam, yolJsonLd } from "@/lib/site";
import { YURT_DEMO_ADRESI, YURT_DIGER, YURT_OZELLIKLER, YURT_PANEL_ADRESI, YURT_SSS } from "@/lib/yurt";
import { Ikon } from "@/components/ikon";
import { JsonLd } from "@/components/json-ld";
import { Sekmeler } from "@/components/sekmeler";
import { CagriBandi, Dalga, Sss } from "@/components/bolumler";

export const revalidate = 300;

const BASLIK = "Yurt Yönetim Programı | Öğrenci Yurdu Takip, Tahsilat ve Yemekhane – Portisoft";

export const metadata = {
  ...sayfaMeta({
    baslik: BASLIK,
    aciklama: "Yurt Yönetim Paneli: öğrenci yurtları için web tabanlı yurt programı. Oda ve yatak planı, öğrenci kaydı ve sözleşme, tahsilat ve makbuz, kasa, vade listesi, yemekhane ve QR, öğrenci ve veli portalı. Ücretsiz deneyin.",
    yol: "/yurt-programi",
    resim: "/ekran/yurt/ozet.webp",
  }),
  title: { absolute: BASLIK },
};

export default async function YurtProgrami() {
  const a = await ayarlariGetir();
  const urun = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Yurt Yönetim Paneli",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Öğrenci yurdu yönetim programı",
    operatingSystem: "Web, Android, iOS, Windows, macOS",
    inLanguage: "tr",
    url: `${SITE_URL}/yurt-programi`,
    image: tam("/ekran/yurt/ozet.webp"),
    description: "Öğrenci yurtları için web tabanlı yönetim programı: oda ve yatak planı, öğrenci kaydı, sözleşme, tahsilat, kasa, raporlar, yemekhane, öğrenci ve veli portalı.",
    publisher: { "@id": `${SITE_URL}/#firma` },
  };
  const sekmeler = [
    { ad: "Özet", baslik: "Yurdun bugünü tek bakışta", metin: "Doluluk, boş ve rezerve yataklar, açık arızalar, eksik belgeler, açık ve gecikmiş borç tek ekranda. Üst çubuktan yurt ve akademik dönem seçin, rakamlar ona göre süzülsün.", maddeler: ["Doluluk oranı ve boş yatak", "Açık ve gecikmiş borç", "Bakım, belge ve dekont uyarıları", "Yurt ve dönem seçimi"], resim: "/ekran/yurt/ozet.webp", alt: "Yurt Yönetim Paneli özet ekranı" },
    ...YURT_OZELLIKLER.slice(0, 4).map((o, i) => ({ ad: ["Yataklar", "Öğrenciler", "Kasa", "Raporlar"][i], baslik: o.baslik, metin: o.metin, maddeler: o.maddeler, resim: o.resim, alt: o.alt })),
    { ad: "Aktarım", baslik: "Eski programdan geçiş bir öğleden sonra", metin: "Excel şablonunu doldurun ve yükleyin. Program önce prova yapar: kaç öğrenci, kaç yatak, ne kadar borç, avans ve depozito aktarılacağını gösterir. Toplamlar tutunca onaylarsınız.", maddeler: ["Excel (CSV) şablonu, Türkçe karakter sorunu yok", "Önce prova, sonra onay", "Yatak, açılış borcu, avans ve depozito", "Aynı dosya iki kez aktarılmaz"], resim: "/ekran/yurt/aktarim.webp", alt: "Aktarım merkezi ekranı" },
    { ad: "İşlem geçmişi", baslik: "Kim, neyi, ne zaman değiştirdi", metin: "Paneldeki her kayıt işlem geçmişine düşer. Tahsilat, düzeltme, iade, oda değişikliği: hepsinin kim tarafından, hangi gerekçeyle yapıldığı görünür ve kimse bu kayıtları değiştiremez.", maddeler: ["Kişi, tarih ve işlem türüne göre süzme", "Öğrenci kartından tek tıkla geçmiş", "Mali kayıtlar silinmez, ters kayıtla düzeltilir", "Kapanan ay kilitlenir"], resim: "/ekran/yurt/islem-gecmisi.webp", alt: "İşlem geçmişi ekranı" },
  ];
  const yemek = YURT_OZELLIKLER[4];
  const portal = YURT_OZELLIKLER[5];
  const veli = YURT_OZELLIKLER[6];
  return (
    <>
      <JsonLd veri={[urun, sssJsonLd(YURT_SSS), yolJsonLd([{ ad: "Yurt yönetim programı", yol: "/yurt-programi" }])]} />
      <section className="kahraman kahraman-ana">
        <div className="parilti p1" aria-hidden="true" />
        <div className="parilti p2" aria-hidden="true" />
        <div className="kap kahraman-ic">
          <div className="kahraman-yazi">
            <span className="rozet"><b>Yurt Yönetim Paneli</b> · Öğrenci yurtları için</span>
            <h1>
              Yurdunuzu <em>tek panelden</em> yönetin
            </h1>
            <p>
              Oda ve yatak planı, öğrenci kaydı ve sözleşme, tahsilat ve makbuz, kasa, vade listesi, yemekhane ve QR, öğrenci ve veli portalı tek programda. Bilgisayarda, tablette ve telefonda çalışır; hiçbir şey kurmazsınız.
            </p>
            <div className="kahraman-dugmeler">
              <a href={YURT_DEMO_ADRESI} className="btn btn-ana btn-buyuk">Ücretsiz deneyin <Ikon ad="ok" boyut={18} /></a>
              <a href="#ekranlar" className="btn btn-cizgi btn-buyuk"><Ikon ad="oynat" boyut={18} /> Ekranları görün</a>
            </div>
            <ul className="kahraman-maddeler">
              <li><Ikon ad="tik" boyut={16} /> Öğrenci ve veli portalı</li>
              <li><Ikon ad="tik" boyut={16} /> QR ile yemek teslimi</li>
              <li><Ikon ad="tik" boyut={16} /> Excel'den kolay aktarım</li>
            </ul>
          </div>
          <div className="kahraman-gorsel">
            <div className="ekran-cerceve">
              <div className="cubuk"><i /><i /><i /><span>Yurt Yönetim Paneli · Öğrenciler</span></div>
              <img src="/ekran/yurt/ogrenciler.webp" alt="Yurt Yönetim Paneli öğrenci listesi: oda, açık borç, avans ve depozito" width={1400} height={875} fetchPriority="high" />
            </div>
            <div className="telefon-cerceve">
              <img src="/ekran/yurt/tel-portal.webp" alt="Öğrenci portalı: kalan borç ve bugünün menüsü" width={560} height={953} />
            </div>
            <div className="yuzen-kart k1" aria-hidden="true"><span className="nokta yesil" /> Dekont onaylandı</div>
            <div className="yuzen-kart k2" aria-hidden="true"><Ikon ad="bina" boyut={16} /> Doluluk <b>%92</b></div>
          </div>
        </div>
        <Dalga renk="#ffffff" />
      </section>

      <section className="guven-serit">
        <div className="kap guven-ic">
          {[
            { i: "kasa", b: "Kuruşu kuruşuna", m: "Tahsilat, makbuz, kasa, banka" },
            { i: "telefon", b: "Her cihazda", m: "Telefon, tablet, bilgisayar" },
            { i: "kilit", b: "Güvenli", m: "Şifreli yedek, 2 aşamalı giriş" },
            { i: "mesaj", b: "Türkçe destek", m: "Programı yazan ekipten" },
          ].map((x) => (
            <div key={x.b} className="guven">
              <span className="ikon-kutu"><Ikon ad={x.i} boyut={20} /></span>
              <div><b>{x.b}</b><small>{x.m}</small></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bolum bolum-beyaz" id="ekranlar">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Program ekranları</span>
            <h2>Yurt idaresinin bütün işi, tek yerde</h2>
            <p>Kayıt, yerleşim, borç ve tahsilat birbirine bağlı çalışır. Öğrenciyi yatağa yerleştirdiğiniz anda sözleşmesi, borç takvimi ve kasası aynı kartta görünür.</p>
          </div>
          <Sekmeler liste={sekmeler} />
        </div>
      </section>

      <section className="bolum">
        <div className="kap restoran-tanitim">
          <div className="restoran-gorsel">
            <div className="ekran-cerceve">
              <div className="cubuk"><i /><i /><i /></div>
              <img src={yemek.resim} alt={yemek.alt} width={1400} height={875} loading="lazy" />
            </div>
            <div className="telefon-cerceve kucuk"><img src="/ekran/yurt/tel-qr.webp" alt="Öğrencinin telefonunda yemek QR kodu" width={560} height={953} loading="lazy" /></div>
          </div>
          <div>
            <span className="rozet">Yemekhane</span>
            <h2>{yemek.baslik}</h2>
            <p className="soluk">{yemek.metin}</p>
            <ul className="maddeler">
              {yemek.maddeler.map((m) => <li key={m}><Ikon ad="tik" boyut={18} /> {m}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bolum bolum-koyu bolum-telefon">
        <div className="kap telefon-izgara">
          <div>
            <span className="rozet">Öğrenci ve veli portalı</span>
            <h2>Öğrenci de veli de telefonundan takip eder</h2>
            <p className="acik">{portal.metin}</p>
            <ul className="maddeler acik">
              {portal.maddeler.map((m) => <li key={m}><Ikon ad="tik" boyut={18} /> {m}</li>)}
            </ul>
            <p className="acik">{veli.metin}</p>
          </div>
          <div className="uc-telefon" aria-label="Portal ekranları">
            <div className="telefon-tek"><img src="/ekran/yurt/tel-odemeler.webp" alt="Öğrenci portalında ödemeler ve ödeme planı" width={560} height={953} loading="lazy" /></div>
            <div className="telefon-tek orta"><img src={portal.resim} alt={portal.alt} width={560} height={953} loading="lazy" /></div>
            <div className="telefon-tek"><img src={veli.resim} alt={veli.alt} width={560} height={953} loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="bolum">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Dahası</span>
            <h2>Yurtta her gün olan her şey</h2>
            <p>Ana ekranların yanında yurdun bütün gündelik işleri için hazır bölümler.</p>
          </div>
          <div className="izgara izgara-3">
            {YURT_DIGER.map((o) => (
              <div key={o.baslik} className="mini">
                <div className="ikon-kutu"><Ikon ad={o.ikon} boyut={20} /></div>
                <div>
                  <h3>{o.baslik}</h3>
                  <p>{o.metin}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bolum bolum-beyaz">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Başlangıç</span>
            <h2>Dört adımda kullanmaya başlayın</h2>
          </div>
          <ol className="akis">
            {[
              { i: "posta", b: "Başvurun", m: "Deneme formunu doldurun; yurdunuzun adını ve yaklaşık yatak sayısını yazın." },
              { i: "telefon", b: "Sizi arayalım", m: "Telefonla doğruluyor, deneme hesabınızın bağlantısını gönderiyoruz." },
              { i: "bina", b: "Yurdunuzu tanımlayın", m: "Odaları toplu ekleyin, dönem ücretlerini girin, öğrencileri Excel'den aktarın." },
              { i: "kasa", b: "Tahsilata başlayın", m: "Makbuz kesin, kasayı kapatın; öğrencileri ve velileri portala davet edin." },
            ].map((x, j) => (
              <li key={x.b} className="kart">
                <span className="akis-no">{j + 1}</span>
                <div className="ikon-kutu"><Ikon ad={x.i} /></div>
                <h3>{x.b}</h3>
                <p>{x.m}</p>
              </li>
            ))}
          </ol>
          <p style={{ textAlign: "center", marginTop: 32 }}>
            <a href={YURT_DEMO_ADRESI} className="btn btn-ana btn-buyuk">Deneme başvurusu yapın <Ikon ad="ok" boyut={18} /></a>{" "}
            <a href={YURT_PANEL_ADRESI} className="btn btn-ince" rel="nofollow">Müşteri girişi <Ikon ad="kilit" boyut={16} /></a>
          </p>
        </div>
      </section>

      <section className="bolum" id="sss">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Sık sorulan sorular</span>
            <h2>Yurt programı hakkında</h2>
          </div>
          <Sss liste={YURT_SSS} />
        </div>
      </section>

      <CagriBandi
        a={a}
        baslik="Yurdunuzu Yurt Yönetim Paneli ile deneyin"
        metin="Başvurun; sizi arayalım, deneme hesabınızı açalım. İsterseniz örnek verilerle başlayıp programı hemen tanıyın. Kredi kartı istemiyoruz."
        dugme={{ ad: "Ücretsiz deneyin", yol: YURT_DEMO_ADRESI }}
      />
    </>
  );
}
