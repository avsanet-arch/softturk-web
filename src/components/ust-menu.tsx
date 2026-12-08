"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ikon } from "@/components/ikon";

type Oge = { ad: string; yol: string };

/** Mobil menü: sağdan kayan çekmece; bağlantıya, dışarıya ya da Esc'e basınca kapanır */
export function MobilMenu({ menu, programAdresi }: { menu: Oge[]; programAdresi?: string }) {
  const [acik, setAcik] = useState(false);
  const yol = usePathname();
  const [hazir, setHazir] = useState(false);
  useEffect(() => setHazir(true), []);
  useEffect(() => setAcik(false), [yol]);
  useEffect(() => {
    if (!acik) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAcik(false);
    document.addEventListener("keydown", esc);
    document.documentElement.classList.add("menu-acik");
    return () => {
      document.removeEventListener("keydown", esc);
      document.documentElement.classList.remove("menu-acik");
    };
  }, [acik]);

  return (
    <>
      <button type="button" className={`menu-dugme${acik ? " acik" : ""}`} aria-label={acik ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={acik} aria-controls="mobil-cekmece" onClick={() => setAcik((x) => !x)}>
        <span /><span /><span />
      </button>
      {hazir && createPortal(<>
      <div className={`cekmece-perde${acik ? " acik" : ""}`} onClick={() => setAcik(false)} aria-hidden="true" />
      <nav id="mobil-cekmece" className={`cekmece${acik ? " acik" : ""}`} aria-label="Mobil menü" aria-hidden={!acik} inert={!acik}>
        <div className="cekmece-liste">
          {menu.map((m, i) => (
            <Link key={m.yol} href={m.yol} onClick={() => setAcik(false)} className={yol === m.yol || yol.startsWith(m.yol + "/") ? "etkin" : ""} style={{ transitionDelay: acik ? `${60 + i * 35}ms` : "0ms" }}>
              {m.ad} <Ikon ad="ok" boyut={16} />
            </Link>
          ))}
        </div>
        <button type="button" className="cekmece-kapat" onClick={() => setAcik(false)} aria-label="Menüyü kapat">×</button>
        <div className="cekmece-alt">
          {programAdresi && <a href={programAdresi} className="btn btn-cizgi" rel="nofollow"><Ikon ad="kilit" boyut={18} /> Programa giriş</a>}
          <Link href="/demo" className="btn btn-ana" onClick={() => setAcik(false)}>Ücretsiz deneyin</Link>
        </div>
      </nav>
      </>, document.body)}
    </>
  );
}

/** Masaüstü menü: bulunulan sayfa vurgulanır */
export function UstMenu({ menu }: { menu: Oge[] }) {
  const yol = usePathname();
  return (
    <nav className="ust-menu" aria-label="Ana menü">
      {menu.map((m) => (
        <Link key={m.yol} href={m.yol} className={[yol === m.yol || yol.startsWith(m.yol + "/") ? "etkin" : "", m.yol === "/demo-otel" ? "menu-demo" : ""].join(" ").trim() || undefined} aria-current={yol === m.yol ? "page" : undefined}>{m.ad}</Link>
      ))}
    </nav>
  );
}

/** Sayfa kayınca üst çubuğa gölge */
export function UstGolge() {
  useEffect(() => {
    const u = document.querySelector(".ust");
    const f = () => u?.classList.toggle("kaydi", window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return null;
}
