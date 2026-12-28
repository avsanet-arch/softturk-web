import Link from "next/link";
import { Logo } from "@/components/logo";
import { Ikon, WhatsappIkon } from "@/components/ikon";
import { Olcum } from "@/components/olcum";
import { ayarlariGetir } from "@/lib/veri";
import { firmaJsonLd, siteJsonLd, telefonLink, whatsappLink } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Belirme } from "@/components/belirme";
import { MobilMenu, UstGolge, UstMenu } from "@/components/ust-menu";
import { DuyuruBandi } from "@/components/duyuru-bandi";

const MENU = [
  { ad: "Otel programı", yol: "/otel-programi" },
  { ad: "Restoran programı", yol: "/restoran-programi" },
  { ad: "Yurt programı", yol: "/yurt-programi" },
  { ad: "Web tasarım", yol: "/web-tasarim" },
  { ad: "Fiyatlar", yol: "/fiyatlar" },
  { ad: "Canlı demo", yol: "/demo-otel" },
  { ad: "Eğitim videoları", yol: "/egitim-videolari" },
  { ad: "Yaptığımız işler", yol: "/referanslar" },
  { ad: "İletişim", yol: "/iletisim" },
];

export default async function SiteSablon({ children }: { children: React.ReactNode }) {
  const a = await ayarlariGetir();
  const wa = whatsappLink(a.whatsapp);
  const tel = telefonLink(a.telefon);
  const yil = new Date().getFullYear();
  return (
    <>
      <JsonLd veri={[firmaJsonLd(a), siteJsonLd(a)]} />
      <a href="#icerik" className="atla">İçeriğe geç</a>
      <DuyuruBandi />
      <header className="ust">
        <div className="kap ust-ic">
          <Link href="/" aria-label="Portisoft ana sayfa"><Logo /></Link>
          <UstMenu menu={MENU} />
          <div className="ust-sag">
            {tel && <a className="ust-tel" href={tel}><Ikon ad="telefon" boyut={18} /> {a.telefon}</a>}
            {a.programAdresi && <a className="ust-giris" href={a.programAdresi} rel="nofollow" title="Portisoft programına giriş"><Ikon ad="kilit" boyut={17} /> <span>Giriş</span></a>}
            <Link className="btn btn-ana" href="/demo">Ücretsiz deneyin</Link>
            <MobilMenu menu={MENU} programAdresi={a.programAdresi} />
          </div>
        </div>
      </header>
      <UstGolge />
      <main id="icerik">{children}</main>
      <Belirme />
      <footer className="alt">
        <div className="kap alt-izgara">
          <div>
            <Logo />
            <p className="alt-yazi">Otel, restoran ve işletmeler için yazılım, web tasarım ve dijital çözümler. <b>PORTİS</b>: Pansiyon Otel Rezervasyon Takip İşletme Sistemi.</p>
          </div>
          <div>
            <h4>Otel programı</h4>
            <Link href="/otel-programi">Portisoft Otel Programı</Link>
            <Link href="/ozellikler">Özellikler</Link>
            <Link href="/restoran-qr-menu">Restoran ve QR menü</Link>
            <Link href="/ek-moduller">Ek modüller</Link>
            <Link href="/fiyatlar">Fiyatlar ve paketler</Link>
            <Link href="/egitim-videolari">Eğitim videoları</Link>
          </div>
          <div>
            <h4>Çözümler</h4>
            <Link href="/cozumler/pansiyon-programi">Pansiyon programı</Link>
            <Link href="/cozumler/butik-otel-programi">Butik otel programı</Link>
            <Link href="/cozumler/motel-programi">Motel programı</Link>
            <Link href="/cozumler/kbs-bildirim-programi">KBS bildirim programı</Link>
            <Link href="/cozumler/otel-rezervasyon-programi">Rezervasyon programı</Link>
            <Link href="/restoran-programi">Restoran programı</Link>
            <Link href="/yurt-programi">Yurt yönetim programı</Link>
          </div>
          <div>
            <h4>Kurumsal ve hizmetler</h4>
            <Link href="/web-tasarim">Web tasarım ve SEO</Link>
            <Link href="/hakkimizda">Hakkımızda</Link>
            <Link href="/referanslar">Yaptığımız işler</Link>
            <Link href="/demo">Ücretsiz deneme</Link>
            <Link href="/demo-otel">Canlı demo otel (demo / demo)</Link>
            <Link href="/demo-restoran">Canlı demo restoran (restoran / demo)</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/iletisim">İletişim</Link>
            {a.programAdresi && <a href={a.programAdresi} rel="nofollow">Müşteri girişi</a>}
          </div>
          <div>
            <h4>İletişim</h4>
            {tel && <a href={tel}>{a.telefon}</a>}
            {a.eposta && <a href={`mailto:${a.eposta}`}>{a.eposta}</a>}
            {(a.ilce || a.il) && <span>{[a.ilce, a.il].filter(Boolean).join(" / ")}</span>}
            {a.calismaSaatleri && <span>{a.calismaSaatleri}</span>}
          </div>
        </div>
        <div className="kap alt-son">
          <span>© {yil} {a.firmaAdi}. Tüm hakları saklıdır.</span>
          <span><Link href="/kvkk">KVKK</Link> · <Link href="/cerez-politikasi">Çerez politikası</Link></span>
        </div>
      </footer>
      {wa && (
        <a className="wa-dugme" href={wa} target="_blank" rel="noopener" aria-label="WhatsApp ile yazın">
          <WhatsappIkon boyut={30} />
        </a>
      )}
      <Olcum a={{ gtm: a.gtmKimligi, ga: a.gaOlcumKimligi, ads: a.adsKimligi, adsForm: a.adsFormEtiketi, adsTel: a.adsTelefonEtiketi, adsDemo: a.adsDemoEtiketi }} />
    </>
  );
}
