"use client";
import { useState } from "react";

export function Kopyala({ deger, etiket }: { deger: string; etiket: string }) {
  const [oldu, setOldu] = useState(false);
  return (
    <button type="button" className="kopyala" onClick={() => { navigator.clipboard?.writeText(deger).then(() => { setOldu(true); setTimeout(() => setOldu(false), 1600); }); }} aria-label={`${etiket} kopyala`}>
      {oldu ? "Kopyalandı ✓" : "Kopyala"}
    </button>
  );
}
