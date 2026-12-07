import Link from "next/link";
import { notFound } from "next/navigation";
import { ayarlariGetir, referans, referanslar } from "@/lib/veri";
import { sayfaMeta, yolJsonLd, tam, SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Metin, duzMetin } from "@/components/metin";
import { CagriBandi, ReferansKart, SayfaUst } from "@/components/bolumler";
import { Ikon } from "@/components/ikon";
import { PortisoftVaka } from "@/components/portisoft-vaka";

export const revalidate = 300;
export const generateStaticParams = async () => (await referanslar()).map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const r = await referans((await params).slug);
  if (!r) return {};
  return sayfaMeta({ baslik: `${r.baslik} – Referans`, aciklama: duzMetin(r.ozet || r.aciklama), yol: `/referanslar/${r.slug}`, resim: r.resim || undefined, tur: "article" });
}

export default async function ReferansDetay({ params }: { params: Promise<{ slug: string }> }) {
  const r = await referans((await params).slug);
  if (!r) notFound();
  const [a, tum] = await Promise.all([ayarlariGetir(), referanslar()]);
  const digerleri = tum.filter((x) => x.id !== r.id).slice(0, 3);
  const is = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: r.baslik,
    description: r.ozet,
    ...(r.resim ? { image: tam(r.resim) } : {}),
    ...(r.url ? { url: r.url } : {}),
    creator: { "@id": `${SITE_URL}/#firma` },
    ...(r.yil ? { dateCreated: r.yil } : {}),
    keywords: r.etiketler.join(", "),
  };
  return (
    <>
      <JsonLd veri={[is, yolJsonLd([{ ad: "Referanslar", yol: "/referanslar" }, { ad: r.baslik, yol: `/referanslar/${r.slug}` }])]} />
      <SayfaUst baslik={r.baslik} metin={r.ozet} yol={[{ ad: "Referanslar", yol: "/referanslar" }, { ad: r.baslik, yol: `/referanslar/${r.slug}` }]} />
      <section className="bolum bolum-beyaz" style={{ paddingTop: 0 }}>
        <article className="kap makale">
          {r.resim && <img className="kapak" src={r.resim} alt={`${r.baslik} ekran görüntüsü`} width={1400} height={875} />}
          <div className="ref-kunye">
            {r.sektor && <div><small>Sektör</small><b>{r.sektor}</b></div>}
            {r.musteri && <div><small>Bölge</small><b>{r.musteri}</b></div>}
            {r.url && <div><small>Adres</small><a href={r.url} target="_blank" rel="noopener">{r.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a></div>}
            <div><small>Durum</small><b>{r.durum === "devam" ? "Yapım aşamasında" : "Yayında"}{r.yil ? ` · ${r.yil}` : ""}</b></div>
          </div>
          <Metin metin={r.aciklama} />
          {r.etiketler.length > 0 && <div className="etiketler">{r.etiketler.map((e) => <span key={e}>{e}</span>)}</div>}
          {r.url && (
            <p style={{ marginTop: 28 }}>
              <a className="btn btn-ana" href={r.url} target="_blank" rel="noopener">Siteyi ziyaret edin <Ikon ad="ok" boyut={18} /></a>
            </p>
          )}
        </article>
      </section>
      {r.slug === "portisoft-otel-programi" ? <PortisoftVaka /> : (
        <section className="bolum">
          <div className="kap">
            <div className="ust-baslik">
              <span className="rozet">Her projede</span>
              <h2>{r.baslik} ve diğer sitelerimizde standart olanlar</h2>
              <p>Yaptığımız her web sitesini aynı özenle, aynı kalite ölçütleriyle hazırlıyoruz.</p>
            </div>
            <div className="ref-standart">
              {[
                { i: "telefon", b: "Telefona uyumlu", m: "Ziyaretçilerin çoğu telefondan gelir; tasarıma telefondan başlarız." },
                { i: "arama", b: "Arama motoruna uygun", m: "Doğru başlıklar, yapısal veri, site haritası ve Search Console kurulumu." },
                { i: "hiz", b: "Hızlı açılış", m: "Sıkıştırılmış görseller ve hafif sayfalarla saniyeler içinde açılır." },
                { i: "kilit", b: "SSL ve güvenlik", m: "Şifreli bağlantı, güvenlik başlıkları ve spam korumalı formlar." },
                { i: "mesaj", b: "Doğrudan iletişim", m: "Telefon, WhatsApp ve form ile ziyaretçi tek dokunuşla ulaşır." },
                { i: "grafik", b: "Ölçülebilir sonuç", m: "Analytics ve Google Ads dönüşüm takibiyle ziyaret ve talepler ölçülür." },
              ].map((x) => (
                <div key={x.b}>
                  <span className="ikon-kutu"><Ikon ad={x.i} boyut={20} /></span>
                  <div><h3>{x.b}</h3><p>{x.m}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {digerleri.length > 0 && (
        <section className="bolum">
          <div className="kap">
            <h2>Diğer referanslar</h2>
            <div className="izgara izgara-3">{digerleri.map((x) => <ReferansKart key={x.id} r={x} />)}</div>
            <p style={{ marginTop: 24 }}><Link href="/referanslar">Tümünü görün</Link></p>
          </div>
        </section>
      )}
      <CagriBandi a={a} baslik="Sizin için de yapalım" metin="İşletmeniz için hızlı, Google'da bulunan bir web sitesi ya da size özel bir yazılım için bize ulaşın." />
    </>
  );
}
