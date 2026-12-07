"use client";
import Link from "next/link";
import { useState } from "react";
import type { Referans } from "@/lib/veri";
import { grupBul } from "@/lib/referans-grup";

function alanAdi(url: string) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; }
}

export function ReferansGaleri({ liste }: { liste: Referans[] }) {
  const gruplar = ["Tümü", ...Array.from(new Set(liste.map(grupBul)))];
  const [secili, setSecili] = useState("Tümü");
  const gorunen = secili === "Tümü" ? liste : liste.filter((r) => grupBul(r) === secili);
  return (
    <>
      <div className="rg-filtre" role="tablist" aria-label="Proje türü">
        {gruplar.map((g) => (
          <button key={g} type="button" role="tab" aria-selected={g === secili} className={g === secili ? "secili" : ""} onClick={() => setSecili(g)}>
            {g}
            <span>{g === "Tümü" ? liste.length : liste.filter((r) => grupBul(r) === g).length}</span>
          </button>
        ))}
      </div>
      <div className="rg-izgara">
        {gorunen.map((r) => (
          <article key={r.id} className="rg-kart">
            <Link href={`/referanslar/${r.slug}`} className="rg-resim" aria-label={`${r.baslik} proje ayrıntısı`}>
              <span className="rg-cubuk"><i /><i /><i /><em>{alanAdi(r.url) || r.baslik}</em></span>
              {r.resim ? <img src={r.resim} alt={`${r.baslik} ekran görüntüsü`} width={1200} height={750} loading="lazy" decoding="async" /> : <span className="rg-yer">{r.baslik}</span>}
            </Link>
            <div className="rg-govde">
              <div className="rg-ust">
                <span>{grupBul(r)}</span>
                {r.durum === "devam" && <span className="durum-devam">Yapım aşamasında</span>}
              </div>
              <h2><Link href={`/referanslar/${r.slug}`}>{r.baslik}</Link></h2>
              <small>{[r.sektor, r.musteri].filter(Boolean).join(" · ")}</small>
              <p>{r.ozet}</p>
              {r.etiketler.length > 0 && <div className="etiketler">{r.etiketler.slice(0, 4).map((e) => <span key={e}>{e}</span>)}</div>}
              <div className="rg-alt">
                <Link href={`/referanslar/${r.slug}`}>Proje ayrıntısı →</Link>
                {r.url && <a href={r.url} target="_blank" rel="noopener">Siteyi aç ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
