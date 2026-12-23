import Link from "next/link";
import { notFound } from "next/navigation";
import { ayarlariGetir, videolar, yazi, yazilar } from "@/lib/veri";
import { sayfaMeta, sssJsonLd, yolJsonLd, tam, tarihYaz, SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Metin, duzMetin } from "@/components/metin";
import { videoAdresi } from "@/lib/video";
import { FiyatTablosu } from "@/components/fiyat-tablosu";
import { CagriBandi, SayfaUst, Sss, VideoKart, YaziKart } from "@/components/bolumler";

export const revalidate = 300;
export const generateStaticParams = async () => (await yazilar()).map((y) => ({ slug: y.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const y = await yazi((await params).slug);
  if (!y) return {};
  return sayfaMeta({ baslik: y.baslik, aciklama: duzMetin(y.ozet || y.icerik), yol: `/blog/${y.slug}`, resim: y.resim || undefined, tur: "article" });
}

export default async function YaziSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const y = await yazi((await params).slug);
  if (!y) notFound();
  const [a, tum, vid] = await Promise.all([ayarlariGetir(), yazilar(), videolar()]);
  // Önce ortak etiketi çok olan yazılar, eşitse yeni olan
  const ortak = (x: typeof y) => x.etiketler.filter((e) => y.etiketler.includes(e)).length;
  const diger = tum.filter((x) => x.id !== y.id).sort((x, z) => ortak(z) - ortak(x)).slice(0, 3);
  const ilgiliVideo = (y.videolar ?? []).flatMap((s) => vid.find((v) => videoAdresi(v) === s) ?? []);
  const sss = y.sss ?? [];
  const makale = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: y.baslik,
    description: y.ozet,
    ...(y.resim ? { image: tam(y.resim) } : {}),
    datePublished: y.tarih,
    dateModified: y.guncelleme,
    author: { "@type": "Organization", name: a.firmaAdi, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#firma` },
    mainEntityOfPage: tam(`/blog/${y.slug}`),
    inLanguage: "tr-TR",
    keywords: y.etiketler.join(", "),
  };
  return (
    <>
      <JsonLd veri={[makale, yolJsonLd([{ ad: "Blog", yol: "/blog" }, { ad: y.baslik, yol: `/blog/${y.slug}` }]), ...(sss.length ? [sssJsonLd(sss)] : [])]} />
      <SayfaUst baslik={y.baslik} metin={y.ozet} yol={[{ ad: "Blog", yol: "/blog" }, { ad: y.baslik, yol: `/blog/${y.slug}` }]} />
      <section className="bolum bolum-beyaz" style={{ paddingTop: 0 }}>
        <article className="kap makale">
          {y.resim && <img className="kapak" src={y.resim} alt="" width={1400} height={875} />}
          <p className="makale-bilgi" style={{ marginTop: y.resim ? 0 : 36 }}>
            <time dateTime={y.tarih}>{tarihYaz(y.tarih)}</time>
            {y.etiketler.length > 0 && <> · {y.etiketler.join(", ")}</>}
          </p>
          <Metin metin={y.icerik} ozel={{ fiyatlar: <FiyatTablosu a={a} /> }} />
          {sss.length > 0 && (
            <>
              <h2>Sık sorulan sorular</h2>
              <Sss liste={sss} />
            </>
          )}
        </article>
      </section>
      {ilgiliVideo.length > 0 && (
        <section className="bolum">
          <div className="kap">
            <h2>Programda nasıl yapılır? Videoyla izleyin</h2>
            <div className="izgara izgara-3">{ilgiliVideo.map((v) => <VideoKart key={v.id} v={v} />)}</div>
          </div>
        </section>
      )}
      {diger.length > 0 && (
        <section className="bolum">
          <div className="kap">
            <h2>Diğer yazılar</h2>
            <div className="izgara izgara-3">{diger.map((x) => <YaziKart key={x.id} y={x} />)}</div>
            <p style={{ marginTop: 24 }}><Link href="/blog">Tüm yazılar</Link></p>
          </div>
        </section>
      )}
      <CagriBandi a={a} />
    </>
  );
}
