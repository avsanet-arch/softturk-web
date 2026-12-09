import { createReadStream, promises as fs } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { VERI_KLASORU } from "@/lib/veri";

// Yardım videoları ve kapakları: veri/video klasöründen (deploy/videolar.sh indirir ya da yönetimden yüklenir).
// iPhone Safari videoyu parça parça (Range) ister; bu yüzden Range desteklenir.
const KLASOR = path.join(VERI_KLASORU, "video");
const TURLER: Record<string, string> = { mp4: "video/mp4", webm: "video/webm", jpg: "image/jpeg", webp: "image/webp" };

// --- İndirmeye karşı koruma (sunucu yükü) ---
// 1) Video yalnız sitedeki oynatıcıdan istenebilir: adres çubuğuna yazılıp açılırsa sayfasına yönlenir,
//    başka sitelerden bağlanırsa reddedilir.
// 2) Her parça izlemeye yetecek hızla (oynatmadan ~10 kat hızlı) gönderilir; toplu indirme yavaşlar.
// 3) Bir IP aynı anda en çok AYNI_ANDA parça çekebilir ve günde en çok GUNLUK_MB indirebilir.
const HIZ = 600 * 1024; // bayt/sn, ilk 1 MB sınırsız (hızlı başlangıç)
const AYNI_ANDA = 24; // tarayıcı ileri-geri sararken çok sayıda kısa istek açar; yalnız kötüye kullanıma karşı
const GUNLUK_MB = 1500;
const acik = new Map<string, number>();
const gunluk = new Map<string, { gun: string; bayt: number }>();

function ipBul(req: Request) {
  return req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "yerel";
}

function sitedenMi(req: Request) {
  const h = req.headers;
  // Arama motorları video sonuçları için dosyayı görmeli (hız/günlük sınır yine geçerli)
  if (/Googlebot|Google-InspectionTool|bingbot|YandexVideo|YandexBot/i.test(h.get("user-agent") || "")) return true;
  const hedef = h.get("sec-fetch-dest");
  const yer = h.get("sec-fetch-site");
  if (hedef || yer) return (hedef === "video" || hedef === "audio" || hedef === "empty") && (yer === "same-origin" || yer === "same-site");
  // Eski tarayıcılar Sec-Fetch göndermez: o zaman bizim sayfamızdan gelmiş olmalı
  const ref = h.get("referer");
  const host = h.get("x-forwarded-host") || h.get("host");
  try {
    return !!ref && !!host && new URL(ref).host.replace(/^www\./, "") === host.replace(/^www\./, "");
  } catch {
    return false;
  }
}

function yavaslat(kaynak: Readable, ip: string, sinyal: AbortSignal): ReadableStream {
  const bugun = new Date().toISOString().slice(0, 10);
  let gonderilen = 0;
  const bas = Date.now();
  let bitti = false;
  const birak = () => {
    if (bitti) return;
    bitti = true;
    const n = (acik.get(ip) || 1) - 1;
    if (n <= 0) acik.delete(ip); else acik.set(ip, n);
  };
  // İzleyici ileri sarınca / sayfadan çıkınca bağlantı kopar: sayaç hemen bırakılır, dosya okuma durur
  sinyal.addEventListener("abort", () => { kaynak.destroy(); birak(); }, { once: true });
  return new ReadableStream({
    async pull(c) {
      if (sinyal.aborted) { birak(); try { c.close(); } catch {} return; }
      const parca: Buffer | null = await new Promise((tamam) => {
        const oku = () => {
          const b = kaynak.read();
          if (b !== null) return tamam(b);
          if (kaynak.readableEnded || kaynak.destroyed) return tamam(null);
          kaynak.once("readable", oku);
          kaynak.once("end", () => tamam(null));
        };
        oku();
      });
      if (!parca) { birak(); c.close(); return; }
      gonderilen += parca.length;
      const g = gunluk.get(ip);
      if (g && g.gun === bugun) g.bayt += parca.length; else gunluk.set(ip, { gun: bugun, bayt: parca.length });
      c.enqueue(new Uint8Array(parca));
      const beklenen = ((gonderilen - 1024 * 1024) / HIZ) * 1000 - (Date.now() - bas);
      if (beklenen > 0) await new Promise((r) => setTimeout(r, beklenen));
    },
    cancel() {
      kaynak.destroy();
      birak();
    },
  });
}

export async function GET(req: Request, { params }: { params: Promise<{ ad: string }> }) {
  const { ad } = await params;
  if (!/^[A-Za-z0-9-]+\.(mp4|webm|jpg|webp)$/.test(ad)) return new Response("Bulunamadı", { status: 404 });
  const dosya = path.join(KLASOR, ad);
  let boyut: number;
  try {
    boyut = (await fs.stat(dosya)).size;
  } catch {
    return new Response("Bulunamadı", { status: 404 });
  }
  const tur = TURLER[ad.split(".").pop()!];
  const videoMu = tur.startsWith("video/");
  const ip = ipBul(req);
  if (videoMu) {
    if (!sitedenMi(req)) {
      if (req.headers.get("sec-fetch-dest") === "document") return new Response(null, { status: 302, headers: { Location: "/egitim-videolari" } });
      return new Response("Bu video yalnız portisoft.com üzerinde izlenebilir.", { status: 403 });
    }
    const g = gunluk.get(ip);
    if (g && g.gun === new Date().toISOString().slice(0, 10) && g.bayt > GUNLUK_MB * 1024 * 1024) return new Response("Günlük izleme sınırı doldu.", { status: 429 });
    if ((acik.get(ip) || 0) >= AYNI_ANDA) return new Response("Çok fazla istek.", { status: 429, headers: { "Retry-After": "5" } });
    if (gunluk.size > 50000) gunluk.clear();
  }
  const govde = (bas?: number, son?: number) => {
    const k = createReadStream(dosya, bas === undefined ? {} : { start: bas, end: son, highWaterMark: 256 * 1024 });
    if (!videoMu) return Readable.toWeb(k) as ReadableStream;
    acik.set(ip, (acik.get(ip) || 0) + 1);
    return yavaslat(k, ip, req.signal);
  };
  const ortak = { "Content-Type": tur, "Accept-Ranges": "bytes", "Cache-Control": videoMu ? "private, max-age=86400" : "public, max-age=604800" };
  const aralik = req.headers.get("range")?.match(/bytes=(\d*)-(\d*)/);
  if (aralik) {
    let bas = aralik[1] ? Number(aralik[1]) : NaN;
    let son = aralik[2] ? Number(aralik[2]) : NaN;
    if (isNaN(bas)) { bas = Math.max(0, boyut - son); son = boyut - 1; }
    if (isNaN(son) || son >= boyut) son = boyut - 1;
    if (bas > son || bas >= boyut) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${boyut}` } });
    const akis = govde(bas, son);
    return new Response(akis, { status: 206, headers: { ...ortak, "Content-Range": `bytes ${bas}-${son}/${boyut}`, "Content-Length": String(son - bas + 1) } });
  }
  const akis = govde();
  return new Response(akis, { headers: { ...ortak, "Content-Length": String(boyut) } });
}
