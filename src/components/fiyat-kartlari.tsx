"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Ikon } from "./ikon";
import type { Paket } from "@/lib/veri";
import { bedavaAy, indirimli, indirimYuzdesi, paraBirimi, sayiOku, sayiYaz, yillikOrani } from "@/lib/fiyat";

const DAHIL = ["Tüm özellikler", "Sınırsız kullanıcı", "Otomatik KBS bildirimi", "Telefon ve bilgisayardan", "Kurulum ve eğitim"];

type Donem = "aylik" | "ucAy" | "altiAy" | "yillik";
const DONEMLER: { k: Donem; ad: string; birim: string; ay: number }[] = [
  { k: "aylik", ad: "Aylık", birim: "ay", ay: 1 },
  { k: "ucAy", ad: "3 ay", birim: "3 ay", ay: 3 },
  { k: "altiAy", ad: "6 ay", birim: "6 ay", ay: 6 },
  { k: "yillik", ad: "Yıllık", birim: "yıl", ay: 12 },
];

/** Aylık / 3 ay (sezon) / 6 ay (sezon) / yıllık seçmeli paket kartları.
 *  ekIndirim verilirse (yıl sonu gibi) mevcut fiyat üstü çizilir, indirimli fiyat gösterilir. */
export function FiyatKartlari({ paketler, kdv, kampanya, ekIndirim = 0, ekIndirimAdi = "" }: { paketler: Paket[]; kdv: string; kampanya: boolean; ekIndirim?: number; ekIndirimAdi?: string }) {
  const donemler = DONEMLER.filter((d) => d.k === "aylik" || paketler.some((p) => p[d.k]));
  const [donem, setDonem] = useState<Donem>("aylik");
  const enCokBedava = Math.max(0, ...paketler.map((p) => bedavaAy(p.aylik, p.yillik) ?? 0));
  const oranlar = (k: "ucAy" | "altiAy") => [...new Set(paketler.map((p) => yillikOrani(p[k], p.yillik)).filter((n): n is number => !!n))];
  const rozet = (k: Donem) => {
    if (k === "yillik") return enCokBedava > 0 ? `${enCokBedava} ay bedava` : "";
    if (k === "aylik") return "";
    const o = oranlar(k);
    return o.length === 1 ? `yıllığın %${o[0]}'${o[0] === 60 ? "ı" : "si"}` : "sezon";
  };
  const sutun = paketler.length % 3 === 0 ? 3 : Math.min(4, Math.max(2, paketler.length));
  const secili = DONEMLER.find((d) => d.k === donem)!;
  return (
    <>
      {donemler.length > 1 && (
        <div className="donem-sec" role="radiogroup" aria-label="Ödeme şekli">
          {donemler.map((d) => (
            <button key={d.k} type="button" role="radio" aria-checked={donem === d.k} className={donem === d.k ? "secili" : ""} onClick={() => setDonem(d.k)}>
              {d.ad}{(d.k === "ucAy" || d.k === "altiAy") && <span className="donem-alt">sezonluk</span>} {rozet(d.k) && <span className="donem-rozet">{rozet(d.k)}</span>}
            </button>
          ))}
        </div>
      )}
      {(donem === "ucAy" || donem === "altiAy") && (
        <p className="sezon-not">
          <b>İndirimli sezon paketi:</b> {secili.ad}lık kullanım{oranlar(donem).length === 1 ? ` yıllık bedelin %${oranlar(donem)[0]}'${oranlar(donem)[0] === 60 ? "ı" : "si"}` : ""}. Yalnız sezonda açık olan tesisler için.
        </p>
      )}
      <div className="aktarim-bant" role="note">
        <div className="aktarim-ikon"><Ikon ad="bulut" boyut={26} /></div>
        <div>
          <b>Veri aktarımı ücretsiz! <span className="aktarim-parantez">(Eski misafir kayıtlarınızı yeni programa ücretsiz aktarıyoruz)</span></b>
          <p>Eski programınızdaki misafirler, ileri tarihli rezervasyonlar, odalar, fiyatlar ve cari bakiyeler Portisoft&apos;a taşınır. Aktarımı ekibimiz yapar, siz kaldığınız yerden devam edersiniz.</p>
        </div>
      </div>
      <div className={`izgara izgara-${sutun} paketler`}>
        {paketler.map((p) => {
          const k: Donem = p[donem] ? donem : "aylik";
          const d = DONEMLER.find((x) => x.k === k)!;
          const guncel = p[k] || "";
          const ek = ekIndirim > 0 && !!sayiOku(guncel);
          const fiyat = ek ? indirimli(guncel, ekIndirim) : guncel;
          const eski = ek ? guncel : kampanya ? (k === "yillik" ? p.eskiYillik : k === "aylik" ? p.eskiAylik : "") : "";
          const indirim = indirimYuzdesi(eski, fiyat);
          const bedava = bedavaAy(p.aylik, p.yillik);
          const fiyatSayi = sayiOku(fiyat);
          const sezonOrani = k === "ucAy" || k === "altiAy" ? yillikOrani(p[k], p.yillik) : null;
          const alt =
            k === "aylik"
              ? p.yillik && bedava ? `Yıllık ödemede ${bedava} ay bedava` : ""
              : k === "yillik"
                ? fiyatSayi ? `Aylık ortalama ${sayiYaz(fiyatSayi / 12)} ${paraBirimi(fiyat)}` : ""
                : `${sezonOrani ? `Yıllık bedelin %${sezonOrani}'${sezonOrani === 60 ? "ı" : "si"} · ` : ""}indirimli sezon paketi`;
          return (
            <div key={p.ad} className={`kart paket${p.one_cikan ? " one" : ""}`}>
              {p.one_cikan && <span className="etiket">En çok tercih edilen</span>}
              <div className="paket-ust">
                <h3>{p.ad}</h3>
                {ek ? <span className="indirim indirim-ek">%{ekIndirim} {ekIndirimAdi || "indirim"}</span> : indirim && <span className="indirim">%{indirim} indirim</span>}
              </div>
              <div className="oda">{p.odalar}</div>
              {fiyat ? (
                <>
                  <div className="eski-fiyat">{indirim ? <s>{eski}</s> : " "}</div>
                  <div className="fiyat">{fiyat} <small>/ {d.birim}</small></div>
                  <div className="yillik">{[alt, kdv].filter(Boolean).join(" · ")}</div>
                </>
              ) : (
                <>
                  <div className="eski-fiyat">{" "}</div>
                  <div className="fiyat" style={{ fontSize: "1.35rem" }}>Size özel fiyat</div>
                  <div className="yillik">Oda sayınıza göre teklif</div>
                </>
              )}
              <div className="paket-aktarim"><Ikon ad="bulut" boyut={20} /> <span><b>Ücretsiz veri aktarımı</b><em>(Eski misafir kayıtlarınızı yeni programa ücretsiz aktarıyoruz)</em></span></div>
              <ul className="maddeler">
                {DAHIL.map((m) => <li key={m}><Ikon ad="tik" boyut={18} /> {m}</li>)}
              </ul>
              <Link href="/demo" className={`btn ${p.one_cikan ? "btn-ana" : "btn-ince"}`}>
                {fiyat ? "Ücretsiz deneyin" : "Teklif alın"}
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}

/** Kampanya bitişine geri sayım; sunucuda boş, tarayıcıda dolar (hidrasyon farkı olmasın) */
export function Gerisayim({ bitis }: { bitis: string }) {
  const [kalan, setKalan] = useState<number | null>(null);
  useEffect(() => {
    const hedef = new Date(`${bitis}T23:59:59+03:00`).getTime();
    if (!Number.isFinite(hedef)) return;
    const hesapla = () => setKalan(Math.max(0, hedef - Date.now()));
    hesapla();
    const z = setInterval(hesapla, 1000);
    return () => clearInterval(z);
  }, [bitis]);
  if (kalan === null || kalan <= 0) return null;
  const g = Math.floor(kalan / 864e5), s = Math.floor((kalan % 864e5) / 36e5), d = Math.floor((kalan % 36e5) / 6e4), sn = Math.floor((kalan % 6e4) / 1e3);
  return (
    <div className="gerisayim" aria-label={`Kampanyanın bitmesine ${g} gün kaldı`}>
      {[[g, "gün"], [s, "saat"], [d, "dakika"], [sn, "saniye"]].map(([n, e]) => (
        <span key={e as string}><b>{String(n).padStart(2, "0")}</b><small>{e}</small></span>
      ))}
    </div>
  );
}
