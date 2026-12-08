"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

export type DersOgesi = { id: string; baslik: string; aciklama: string; bolum: string; program: string; sure: string; kapak: string; yol: string; ara: string };
type ProgramOzet = { kod: string; ad: string; yakinda?: boolean };

const kucult = (s: string) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");

/** Eğitim videoları: arama + program sekmeleri + bölüm bölüm ders kartları */
export function EgitimListesi({ dersler, programlar, baslangicProgram = "" }: { dersler: DersOgesi[]; programlar: ProgramOzet[]; baslangicProgram?: string }) {
  const [ara, setAra] = useState("");
  const [prog, setProg] = useState(baslangicProgram);
  const sonuc = useMemo(() => {
    const k = kucult(ara.trim());
    return dersler.filter((d) => (!prog || d.program === prog) && (!k || k.split(/\s+/).every((p) => d.ara.includes(p))));
  }, [ara, prog, dersler]);
  const gruplar = useMemo(() => {
    const m = new Map<string, DersOgesi[]>();
    for (const d of sonuc) {
      const anahtar = `${d.program}|${d.bolum || "Diğer"}`;
      if (!m.has(anahtar)) m.set(anahtar, []);
      m.get(anahtar)!.push(d);
    }
    return [...m.entries()];
  }, [sonuc]);
  const adi = (kod: string) => programlar.find((p) => p.kod === kod)?.ad || kod;

  return (
    <div className="egitim-liste">
      <div className="egitim-arac">
        <label className="egitim-ara">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input type="search" value={ara} onChange={(e) => setAra(e.target.value)} placeholder="Ne öğrenmek istiyorsunuz? Örn. check-in, KBS, adisyon, gün sonu" aria-label="Eğitim videolarında ara" />
        </label>
        {!baslangicProgram && (
          <div className="egitim-sekme" role="tablist" aria-label="Program">
            <button role="tab" aria-selected={!prog} className={!prog ? "secili" : ""} onClick={() => setProg("")}>Tümü <small>{dersler.length}</small></button>
            {programlar.map((p) => {
              const n = dersler.filter((d) => d.program === p.kod).length;
              return (
                <button key={p.kod} role="tab" aria-selected={prog === p.kod} className={prog === p.kod ? "secili" : ""} onClick={() => setProg(p.kod)} disabled={!n}>
                  {p.ad} <small>{n || "yakında"}</small>
                </button>
              );
            })}
          </div>
        )}
      </div>
      {ara && <p className="egitim-sonuc">{sonuc.length ? `"${ara}" için ${sonuc.length} video bulundu.` : `"${ara}" için video bulunamadı. Başka bir kelime deneyin ya da bize WhatsApp'tan sorun.`}</p>}
      {gruplar.map(([anahtar, l]) => {
        const [p, bolum] = anahtar.split("|");
        return (
          <section key={anahtar} className="egitim-grup" id={kucult(`${p}-${bolum}`).replace(/[^a-z0-9]+/g, "-")}>
            <header>
              <h2>{bolum}</h2>
              <span>{!baslangicProgram && <b>{adi(p)}</b>} {l.length} video</span>
            </header>
            <div className="ders-izgara">
              {l.map((d) => (
                <Link key={d.id} href={d.yol} className="ders-kart">
                  <span className="ders-kapak">
                    {d.kapak ? <img src={d.kapak} alt="" loading="lazy" decoding="async" width={640} height={360} /> : <span className="video-bos" />}
                    <span className="ders-oynat" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg></span>
                    {d.sure && <span className="video-sure">{d.sure}</span>}
                  </span>
                  <span className="ders-govde">
                    <b>{d.baslik}</b>
                    {d.aciklama && <small>{d.aciklama}</small>}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
