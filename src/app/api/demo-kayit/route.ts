import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { demoKayitEkle, type DemoKayit } from "@/lib/veri";

// Otel ve restoran programları, demo hesabıyla giren ziyaretçinin formunu buraya gönderir.
// Sunucudaki .env: DEMO_KAYIT_ANAHTARI (programların .env'indeki SITE_DEMO_ANAHTARI ile aynı).
// Anahtar tanımlı değilse uç kapalıdır.

const kirp = (v: unknown, n: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, n) : "");

function anahtarDogru(req: Request): boolean {
  const beklenen = process.env.DEMO_KAYIT_ANAHTARI || "";
  if (beklenen.length < 16) return false;
  const gelen = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(gelen);
  const b = Buffer.from(beklenen);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  if (!anahtarDogru(req)) return NextResponse.json({ hata: "Yetkisiz" }, { status: 401 });
  let g: unknown;
  try {
    g = await req.json();
  } catch {
    return NextResponse.json({ hata: "Geçersiz istek" }, { status: 400 });
  }
  // Tek kayıt ya da { kayitlar: [...] } (eski kayıtları toplu aktarma)
  const liste = Array.isArray((g as { kayitlar?: unknown[] })?.kayitlar) ? (g as { kayitlar: unknown[] }).kayitlar : [g];
  const kayitlar: DemoKayit[] = [];
  for (const x of liste.slice(0, 5000) as Record<string, unknown>[]) {
    const program = x?.program === "restoran" ? "restoran" : x?.program === "otel" ? "otel" : null;
    const id = kirp(x?.id, 60);
    const ad = kirp(x?.ad, 120);
    if (!program || !id || !ad) continue;
    const t = new Date(typeof x.tarih === "string" ? x.tarih : Date.now());
    kayitlar.push({
      id, program, ad,
      telefon: kirp(x.telefon, 40),
      isletme: kirp(x.isletme, 160),
      sehir: kirp(x.sehir, 80),
      tarih: (Number.isNaN(t.getTime()) ? new Date() : t).toISOString(),
    });
  }
  const eklenen = await demoKayitEkle(kayitlar);
  return NextResponse.json({ tamam: true, eklenen });
}
