"use client";
import { useState } from "react";

export type Sekme = { ad: string; baslik: string; metin: string; maddeler: string[]; resim: string; alt: string; tel?: boolean };

/** Ana sayfadaki "ekranlar" sekmeleri: tıklanınca ekran görüntüsü değişir */
export function Sekmeler({ liste }: { liste: Sekme[] }) {
  const [i, setI] = useState(0);
  const s = liste[i];
  return (
    <div className="sekmeler">
      <div className="sekme-dugmeler" role="tablist" aria-label="Program ekranları">
        {liste.map((x, j) => (
          <button key={x.ad} role="tab" aria-selected={i === j} className={i === j ? "secili" : ""} onClick={() => setI(j)}>
            {x.ad}
          </button>
        ))}
      </div>
      <div className="sekme-govde" role="tabpanel">
        <div className="sekme-yazi" key={`y${i}`}>
          <h3>{s.baslik}</h3>
          <p>{s.metin}</p>
          <ul className="maddeler">
            {s.maddeler.map((m) => (
              <li key={m}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg> {m}
              </li>
            ))}
          </ul>
        </div>
        <div className={`sekme-resim${s.tel ? " tel" : ""}`} key={`r${i}`}>
          {s.tel ? (
            <div className="telefon-tek"><img src={s.resim} alt={s.alt} width={560} height={953} /></div>
          ) : (
            <div className="ekran-cerceve">
              <div className="cubuk"><i /><i /><i /></div>
              <img src={s.resim} alt={s.alt} width={1400} height={875} />
            </div>
          )}
        </div>
      </div>
      {/* Arama motorları ve JS kapalı tarayıcılar için diğer sekmelerin metni */}
      <noscript>
        {liste.map((x) => <p key={x.ad}><b>{x.baslik}</b> {x.metin}</p>)}
      </noscript>
    </div>
  );
}
