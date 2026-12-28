import Link from "next/link";
import { ayarlariGetir, referanslar, yazilar } from "@/lib/veri";
import { sayfaMeta, SITE_URL, tam } from "@/lib/site";
import { Ikon } from "@/components/ikon";
import { JsonLd } from "@/components/json-ld";
import { CagriBandi, YaziKart } from "@/components/bolumler";

export const revalidate = 300;

const BASLIK = "Portisoft | Otel ve Pansiyon Programı, Restoran Programı – Web Tabanlı, Otomatik KBS";

export const metadata = {
  ...sayfaMeta({
    baslik: BASLIK,
    aciklama: "Portisoft: otel, motel ve pansiyonlar için web tabanlı otel programı. Oda planı, rezervasyon, otomatik KBS, kasa ve raporlar; restoranlar için ayrı adisyon ve QR menü programı. Ücretsiz deneme ve ücretsiz veri aktarımı.",
    yol: "/",
  }),
  title: { absolute: BASLIK },
};

const HIZMETLER = [
  { i: "bina", b: "Otel yönetim yazılımı", m: "Oda planı, rezervasyon, otomatik KBS, kasa ve raporlar. Otel, motel ve pansiyonlar için Portisoft Otel Programı.", yol: "/otel-programi", etiket: "Ürün" },
  { i: "kasik", b: "Restoran programı", m: "Restoran, kafe ve barlar için adisyon, QR menüden sipariş, mutfak ekranı, depo ve stok. Otelde hesap tek dokunuşla odaya yazılır.", yol: "/restoran-programi", etiket: "Ürün" },
  { i: "kimlik", b: "Yurt yönetim yazılımı", m: "Öğrenci yurtları için yatak planı, sözleşme, tahsilat, kasa, yemekhane ve QR, öğrenci ve veli portalı.", yol: "/yurt-programi", etiket: "Ürün" },
  { i: "web", b: "Kurumsal web tasarım", m: "Hızlı açılan, telefonda kusursuz görünen, yönetim panelli kurumsal web siteleri ve otel siteleri.", yol: "/web-tasarim", etiket: "Hizmet" },
  { i: "arama", b: "SEO ve Google Ads", m: "Teknik SEO, yapısal veri, Search Console ve Analytics; dönüşüm takipli Google Ads kurulumu.", yol: "/web-tasarim", etiket: "Hizmet" },
  { i: "kod", b: "Özel yazılım geliştirme", m: "İşletmenize özel web uygulamaları, yönetim panelleri, rezervasyon ve sipariş sistemleri.", yol: "/iletisim", etiket: "Hizmet" },
  { i: "bulut", b: "Sunucu, alan adı ve bakım", m: "Alan adı, sunucu kurulumu, SSL, kurumsal e-posta, günlük yedek ve güvenlik takibi.", yol: "/iletisim", etiket: "Hizmet" },
];

const SUREC = [
  { b: "Dinliyoruz", m: "İşinizi, müşterinizi ve hedefinizi yerinde ya da telefonda konuşuyoruz." },
  { b: "Tasarlıyoruz", m: "Ekranları ve yapıyı size özel çiziyor, onayınızla ilerliyoruz." },
  { b: "Geliştiriyoruz", m: "Hızlı, güvenli ve her cihaza uyumlu olarak kodluyoruz." },
  { b: "Yanınızdayız", m: "Yayına alıyor, eğitiyor; güncelleme ve destekle büyütüyoruz." },
];

function alanAdi(url: string) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; }
}

const TEKNOLOJI = ["Next.js", "React", "TypeScript", "Node.js", "MySQL / MariaDB", "Ubuntu sunucu", "Nginx", "Google Ads", "Google Analytics", "Search Console", "WhatsApp Business", "PWA (telefon uygulaması)"];

export default async function AnaSayfa() {
  const [a, son, tumRef] = await Promise.all([ayarlariGetir(), yazilar(), referanslar()]);
  const webIsler = tumRef.filter((r) => r.id !== "portisoft-otel");
  const isler = [...webIsler].sort((x, y) => Number(y.oneCikan) - Number(x.oneCikan)).slice(0, 6);
  const hizmetLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portisoft hizmetleri",
    itemListElement: HIZMETLER.map((h, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: h.b, description: h.m, url: tam(h.yol), provider: { "@id": `${SITE_URL}/#firma` } },
    })),
  };
  return (
    <>
      <JsonLd veri={[hizmetLd]} />

      <section className="k-kahraman">
        <div className="k-izgara-desen" aria-hidden="true" />
        <div className="k-isik k-isik1" aria-hidden="true" />
        <div className="k-isik k-isik2" aria-hidden="true" />
        <div className="kap k-kahraman-ic">
          <div className="k-kahraman-yazi">
            <span className="k-rozet"><span className="nokta yesil" /> Otel, restoran ve işletmeler için yazılım</span>
            <h1>İşinizi büyüten <span className="k-vurgu">yazılımlar</span> ve web siteleri</h1>
            <p>
              Portisoft; otel yönetim programından restoran QR menüsüne, kurumsal web sitesinden Google reklamlarına kadar işletmenizin bütün dijital ihtiyacını tek ekipte çözer. Yılların otelcilik ve yazılım birikimiyle.
            </p>
            <div className="kahraman-dugmeler">
              <Link href="/iletisim" className="btn btn-ana btn-buyuk">Projenizi konuşalım <Ikon ad="ok" boyut={18} /></Link>
              <Link href="/otel-programi" className="btn btn-cizgi btn-buyuk">Portisoft Otel Programı</Link>
              <Link href="/demo-otel" className="btn btn-cizgi btn-buyuk"><span className="canli-nokta" /> Programı hemen deneyin</Link>
            </div>
            <div className="k-mini-sayilar">
              <div><b>{webIsler.length}+</b><span>tamamlanan proje</span></div>
              <div><b>50+</b><span>ekranlı otel programı</span></div>
              <div><b>7/24</b><span>her cihazdan erişim</span></div>
            </div>
          </div>
          <div className="k-kolaj" aria-hidden="true">
            <div className="k-pencere k-p1">
              <div className="cubuk"><i /><i /><i /><span>Portisoft Otel Programı</span></div>
              <img src="/ekran/room-plan.webp" alt="" width={1400} height={875} fetchPriority="high" />
            </div>
            <div className="k-pencere k-p2">
              <div className="cubuk"><i /><i /><i /><span>Web sitesi</span></div>
              <img src="/referans/porterasotel.webp" alt="" width={1200} height={750} />
            </div>
            <div className="k-tel"><img src="/ekran/qr-menu.webp" alt="" width={560} height={953} /></div>
            <div className="yuzen-kart k-y1"><Ikon ad="hiz" boyut={16} /> Sayfa hızı <b>98</b></div>
            <div className="yuzen-kart k-y2"><span className="nokta yesil" /> KBS bildirimi gönderildi</div>
          </div>
        </div>
      </section>

      {webIsler.length > 0 && (
        <section className="k-serit" aria-label="Referanslarımız">
          <div className="k-serit-ic">
            {[...webIsler, ...webIsler].map((r, i) => (
              <Link key={i} href={`/referanslar/${r.slug}`} tabIndex={i >= webIsler.length ? -1 : undefined} aria-hidden={i >= webIsler.length ? true : undefined}>
                <b>{alanAdi(r.url) || r.baslik}</b>
                <small>{r.sektor}</small>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="bolum bolum-beyaz" id="hizmetler">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Ne yapıyoruz?</span>
            <h2>Tek ekip, eksiksiz dijital çözüm</h2>
            <p>Yazılımı yazan, siteyi tasarlayan, sunucuyu kuran ve sizi arayınca telefonu açan aynı ekip.</p>
          </div>
          <div className="k-hizmetler">
            {HIZMETLER.map((h) => (
              <Link key={h.b} href={h.yol} className="k-hizmet belir">
                <span className="k-hizmet-etiket">{h.etiket}</span>
                <span className="k-hizmet-ikon"><Ikon ad={h.i} boyut={26} /></span>
                <h3>{h.b}</h3>
                <p>{h.m}</p>
                <span className="k-hizmet-ok">Ayrıntılar <Ikon ad="ok" boyut={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="k-urun">
        <div className="kap k-urun-ic">
          <div className="k-urun-yazi belir">
            <span className="k-rozet">Öne çıkan ürünümüz</span>
            <h2>Portisoft Otel Programı</h2>
            <p>
              Otel, motel ve pansiyonlar için web tabanlı otel programı. Bir otelin içinde doğdu, her gün gerçek bir otelde kullanılarak gelişiyor.
            </p>
            <div className="k-urun-ozellik">
              {[
                ["takvim", "Sürükle bırak oda planı"],
                ["kalkan", "Otomatik KBS bildirimi"],
                ["kasa", "Kasa, folyo ve gün sonu"],
                ["grafik", "Doluluk ve gelir raporları"],
                ["qr", "Restoran ve QR menü"],
                ["telefon", "Telefona kurulan uygulama"],
              ].map(([i, b]) => (
                <span key={b}><Ikon ad={i} boyut={18} /> {b}</span>
              ))}
            </div>
            <div className="kahraman-dugmeler">
              <Link href="/otel-programi" className="btn btn-ana btn-buyuk">Programı inceleyin <Ikon ad="ok" boyut={18} /></Link>
              <Link href="/demo-otel" className="btn btn-cizgi btn-buyuk"><span className="canli-nokta" /> Programı hemen deneyin</Link>
              <Link href="/demo" className="btn btn-cizgi btn-buyuk">{a.denemeGun ? `${a.denemeGun} gün ücretsiz deneyin` : "Ücretsiz deneyin"}</Link>
            </div>
          </div>
          <div className="k-urun-gorsel belir">
            <div className="ekran-cerceve">
              <div className="cubuk"><i /><i /><i /><span>portisoft · Rezervasyon</span></div>
              <img src="/ekran/rezervasyon.webp" alt="Portisoft Otel Programı rezervasyon ekranı" width={1400} height={875} loading="lazy" />
            </div>
            <div className="telefon-cerceve">
              <img src="/ekran/isletme-ozeti.webp" alt="Telefonda işletme özeti" width={560} height={953} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="bolum">
        <div className="kap">
          <div className="k-neden">
            <div className="k-neden-sol belir">
              <span className="rozet">Neden Portisoft?</span>
              <h2>Sahadan gelen tecrübe, sağlam teknoloji</h2>
              <p className="soluk">Yıllardır otellere ve işletmelere web sitesi ve yazılım yapıyoruz. Bir otelin resepsiyonunda, sezonun en yoğun günlerinde neye ihtiyaç olduğunu biliyoruz.</p>
              <Link href="/referanslar/portisoft-otel-programi" className="btn btn-ince">Portisoft'un hikâyesi <Ikon ad="ok" boyut={16} /></Link>
            </div>
            <div className="k-neden-kartlar">
              {[
                { i: "hedef", b: "İşinizi bilen ekip", m: "Otelcilik, restoran ve turizmde yılların saha deneyimi." },
                { i: "hiz", b: "Hızlı ve modern", m: "Güncel teknolojiyle, saniyeler içinde açılan siteler ve programlar." },
                { i: "kilit", b: "Güvenli altyapı", m: "SSL, günlük yedek, iki aşamalı giriş ve saldırı koruması." },
                { i: "mesaj", b: "Doğrudan destek", m: "Çağrı merkezi yok; telefonu yazılımı yazan ekip açar." },
              ].map((x) => (
                <div key={x.b} className="k-neden-kart belir">
                  <span className="birikim-ikon"><Ikon ad={x.i} /></span>
                  <div><h3>{x.b}</h3><p>{x.m}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isler.length > 0 && (
        <section className="bolum bolum-beyaz" id="yaptigimiz-isler">
          <div className="kap">
            <div className="k-baslik-satir">
              <div>
                <span className="rozet">Yaptığımız işler</span>
                <h2>Son projelerimiz</h2>
              </div>
              <Link href="/referanslar" className="btn btn-ince">Tüm işlerimiz <Ikon ad="ok" boyut={16} /></Link>
            </div>
            <div className="k-isler">
              {isler.map((r) => (
                <Link key={r.id} href={`/referanslar/${r.slug}`} className="k-is belir">
                  <div className="k-is-resim">
                    {r.resim ? <img src={r.resim} alt={`${r.baslik} web sitesi`} width={1200} height={750} loading="lazy" /> : <span>{r.baslik}</span>}
                  </div>
                  <div className="k-is-alt">
                    <b>{r.baslik}</b>
                    <span>{r.sektor || r.etiketler?.slice(0, 2).join(" · ")}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {webIsler.length > 0 && (
        <section className="bolum" id="referans-listesi">
          <div className="kap">
            <div className="ust-baslik">
              <span className="rozet">Referans listesi</span>
              <h2>Tasarladığımız ve yönettiğimiz siteler</h2>
              <p>Otel ve pansiyon sitelerinden şehir rehberlerine, transfer rezervasyonundan sektörel portallara kadar yayında olan projelerimiz.</p>
            </div>
            <div className="k-ref-liste">
              {webIsler.map((r) => (
                <div key={r.id} className="k-ref belir">
                  <span className="k-ref-harf" aria-hidden="true">{(alanAdi(r.url) || r.baslik).charAt(0).toUpperCase()}</span>
                  <div className="k-ref-yazi">
                    <Link href={`/referanslar/${r.slug}`}><b>{r.baslik}</b></Link>
                    <small>{r.sektor}{r.musteri ? ` · ${r.musteri}` : ""}</small>
                    <p>{r.ozet}</p>
                    <span className="k-ref-baglanti">
                      <Link href={`/referanslar/${r.slug}`}>Proje ayrıntısı</Link>
                      {r.url && <a href={r.url} target="_blank" rel="noopener">{alanAdi(r.url)} ↗</a>}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bolum bolum-koyu">
        <div className="kap">
          <div className="ust-baslik">
            <span className="rozet">Nasıl çalışıyoruz?</span>
            <h2>Fikirden yayına dört adım</h2>
          </div>
          <ol className="k-surec">
            {SUREC.map((x, i) => (
              <li key={x.b} className="belir">
                <span className="k-surec-no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{x.b}</h3>
                <p>{x.m}</p>
              </li>
            ))}
          </ol>
          <div className="k-teknoloji">
            <span>Kullandığımız teknolojiler</span>
            <div>{TEKNOLOJI.map((t) => <em key={t}>{t}</em>)}</div>
          </div>
        </div>
      </section>

      {son.length > 0 && (
        <section className="bolum">
          <div className="kap">
            <div className="k-baslik-satir">
              <div>
                <span className="rozet">Blog</span>
                <h2>Rehberler ve yazılar</h2>
              </div>
              <Link href="/blog" className="btn btn-ince">Tüm yazılar <Ikon ad="ok" boyut={16} /></Link>
            </div>
            <div className="izgara izgara-3">{son.slice(0, 3).map((y) => <YaziKart key={y.id} y={y} />)}</div>
          </div>
        </section>
      )}

      <CagriBandi a={a} baslik="Bir sonraki projeniz ne olsun?" metin="Otel programı, web sitesi ya da işinize özel bir yazılım: anlatın, size en uygun çözümü birlikte bulalım. İlk görüşme ve teklif ücretsiz." dugme={{ ad: "Teklif alın", yol: "/iletisim" }} />
    </>
  );
}
