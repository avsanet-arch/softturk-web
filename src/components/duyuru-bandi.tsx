"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ANAHTAR = "portisoft-duyuru-demo"; // yeni duyuruda anahtarı değiştirin
const BITIS = new Date("2027-01-15T00:00:00+03:00"); // bu tarihten sonra kendiliğinden gizlenir

/** Kapatılabilir duyuru bandı: kapatan ziyaretçiye bir daha gösterilmez */
export function DuyuruBandi() {
  const [goster, setGoster] = useState(false);
  const yol = usePathname();
  useEffect(() => {
    try { setGoster(Date.now() < BITIS.getTime() && !localStorage.getItem(ANAHTAR)); } catch { setGoster(true); }
  }, []);
  if (!goster || yol === "/demo-otel") return null;
  const kapat = () => { try { localStorage.setItem(ANAHTAR, "1"); } catch {} setGoster(false); };
  return (
    <div className="duyuru-bandi" role="region" aria-label="Duyuru">
      <Link href="/demo-otel" onClick={kapat}>
        <span className="duyuru-yeni">Yeni</span>
        <span>Portisoft'u kayıt olmadan canlı deneyin: kullanıcı adı ve şifre <b>demo</b></span>
        <span aria-hidden="true">→</span>
      </Link>
      <button type="button" onClick={kapat} aria-label="Duyuruyu kapat">×</button>
    </div>
  );
}
