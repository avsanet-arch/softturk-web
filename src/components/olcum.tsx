"use client";
import { useEffect, useState } from "react";

/*
 * Google Analytics 4 + Google Ads dönüşüm takibi (Consent Mode v2).
 * Kimlikler Yönetim › Ayarlar'dan girilir; boşsa hiçbir Google betiği yüklenmez.
 * Dönüşümler:
 *   - Form gönderildi  → generate_lead + Ads "form" etiketi
 *   - Telefon / WhatsApp bağlantısına tıklandı → contact + Ads "telefon" etiketi
 *   - data-donusum="demo" bağlantısına tıklandı (/demo-otel) → demo_giris + Ads "demo" etiketi
 * Asıl demo dönüşümü otel programındaki ziyaretçi formunda (otel.portisoft.com/demo-kayit) ölçülür;
 * çerez izni oraya .portisoft.com alanındaki gs_cerez çereziyle taşınır, reklam tıklama kimliği (_gcl_aw)
 * zaten .portisoft.com'a yazıldığı için alt alan adında da okunur.
 */
export type OlcumAyar = { gtm?: string; ga: string; ads: string; adsForm: string; adsTel: string; adsDemo?: string };

type Gtag = (...a: unknown[]) => void;
const g = (): Gtag | undefined => (typeof window !== "undefined" ? (window as unknown as { gtag?: Gtag }).gtag : undefined);

let ayar: OlcumAyar | null = null;

export function donusumFormu(tur: string) {
  const gt = g();
  if (!gt || !ayar) return;
  gt("event", "generate_lead", { form_turu: tur });
  if (ayar.ads && ayar.adsForm) gt("event", "conversion", { send_to: `${ayar.ads}/${ayar.adsForm}` });
}

const IZIN_ANAHTARI = "gs_cerez";

function izinOku(): "evet" | "hayir" | null {
  try {
    const v = localStorage.getItem(IZIN_ANAHTARI);
    return v === "evet" || v === "hayir" ? v : null;
  } catch {
    return null;
  }
}

/** İzni alt alan adlarıyla (otel.portisoft.com) paylaşmak için çereze de yaz */
function izinCerezi(v: "evet" | "hayir") {
  try {
    const h = location.hostname;
    const alan = /^[\d.]+$/.test(h) || !h.includes(".") ? "" : `; domain=.${h.replace(/^www\./, "")}`;
    document.cookie = `${IZIN_ANAHTARI}=${v}; path=/; max-age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}${alan}`;
  } catch {}
}

function izinUygula(v: "evet" | "hayir") {
  izinCerezi(v);
  const d = v === "evet" ? "granted" : "denied";
  g()?.("consent", "update", { ad_storage: d, ad_user_data: d, ad_personalization: d, analytics_storage: d });
}

export function Olcum({ a }: { a: OlcumAyar }) {
  ayar = a;
  const etkin = !!(a.gtm || a.ga || a.ads);
  const [bant, setBant] = useState(false);

  useEffect(() => {
    if (!etkin) return;
    const iz = izinOku();
    setBant(iz === null);
    // Önceden izin vermiş ziyaretçi: çerez yoksa yaz (otel programı okuyabilsin)
    if (iz && !document.cookie.includes(`${IZIN_ANAHTARI}=`)) izinCerezi(iz);
    const tik = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.("a");
      const href = el?.getAttribute("href") || "";
      if (el?.getAttribute("data-donusum") === "demo") {
        const gt = g();
        if (!gt) return;
        gt("event", "demo_giris");
        if (a.ads && a.adsDemo) gt("event", "conversion", { send_to: `${a.ads}/${a.adsDemo}` });
        return;
      }
      const tur = href.startsWith("tel:") ? "telefon" : href.includes("wa.me/") ? "whatsapp" : href.startsWith("mailto:") ? "eposta" : "";
      if (!tur) return;
      const gt = g();
      if (!gt) return;
      gt("event", "contact", { yontem: tur });
      if (tur !== "eposta" && a.ads && a.adsTel) gt("event", "conversion", { send_to: `${a.ads}/${a.adsTel}` });
    };
    document.addEventListener("click", tik, true);
    return () => document.removeEventListener("click", tik, true);
  }, [etkin, a.ads, a.adsTel, a.adsDemo]);

  if (!etkin) return null;
  const ilk = a.ga || a.ads;
  const kurulum = `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var iz=null;try{iz=localStorage.getItem('${IZIN_ANAHTARI}')}catch(e){}
var d=iz==='evet'?'granted':'denied';
gtag('consent','default',{ad_storage:d,ad_user_data:d,ad_personalization:d,analytics_storage:d,wait_for_update:500});
gtag('set','url_passthrough',true);gtag('set','ads_data_redaction',true);
gtag('js',new Date());
${a.ga ? `gtag('config',${JSON.stringify(a.ga)});` : ""}
${a.ads ? `gtag('config',${JSON.stringify(a.ads)});` : ""}`;

  return (
    <>
      {/* Düz <script> etiketleri: sayfa kaynağında görünür (Google etiket testi bunları arar) */}
      <script id="gtag-kurulum" dangerouslySetInnerHTML={{ __html: kurulum }} />
      {a.gtm && <script async src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(a.gtm)}`} />}
      {ilk && <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ilk)}`} />}
      {bant && (
        <div className="cerez" role="dialog" aria-label="Çerez tercihi">
          <p>
            Sitemizi geliştirmek ve reklamlarımızın etkisini ölçmek için çerez kullanıyoruz. Ayrıntılar: <a href="/cerez-politikasi">Çerez politikası</a>.
          </p>
          <div className="cerez-dugmeler">
            <button className="btn btn-ince" onClick={() => { try { localStorage.setItem(IZIN_ANAHTARI, "hayir"); } catch {} izinUygula("hayir"); setBant(false); }}>
              Yalnız gerekli
            </button>
            <button className="btn btn-ana" onClick={() => { try { localStorage.setItem(IZIN_ANAHTARI, "evet"); } catch {} izinUygula("evet"); setBant(false); }}>
              Kabul et
            </button>
          </div>
        </div>
      )}
    </>
  );
}
