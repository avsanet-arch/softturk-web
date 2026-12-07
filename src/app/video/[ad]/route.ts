import { createReadStream, promises as fs } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { VERI_KLASORU } from "@/lib/veri";

// Yardım videoları ve kapakları: veri/video klasöründen (deploy/videolar.sh indirir ya da yönetimden yüklenir).
// iPhone Safari videoyu parça parça (Range) ister; bu yüzden Range desteklenir.
const KLASOR = path.join(VERI_KLASORU, "video");
const TURLER: Record<string, string> = { mp4: "video/mp4", webm: "video/webm", jpg: "image/jpeg", webp: "image/webp" };

export async function GET(req: Request, { params }: { params: Promise<{ ad: string }> }) {
  const { ad } = await params;
  if (!/^[a-z0-9-]+\.(mp4|webm|jpg|webp)$/.test(ad)) return new Response("Bulunamadı", { status: 404 });
  const dosya = path.join(KLASOR, ad);
  let boyut: number;
  try {
    boyut = (await fs.stat(dosya)).size;
  } catch {
    return new Response("Bulunamadı", { status: 404 });
  }
  const tur = TURLER[ad.split(".").pop()!];
  const ortak = { "Content-Type": tur, "Accept-Ranges": "bytes", "Cache-Control": "public, max-age=604800" };
  const aralik = req.headers.get("range")?.match(/bytes=(\d*)-(\d*)/);
  if (aralik) {
    let bas = aralik[1] ? Number(aralik[1]) : NaN;
    let son = aralik[2] ? Number(aralik[2]) : NaN;
    if (isNaN(bas)) { bas = Math.max(0, boyut - son); son = boyut - 1; }
    if (isNaN(son) || son >= boyut) son = boyut - 1;
    if (bas > son || bas >= boyut) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${boyut}` } });
    const akis = Readable.toWeb(createReadStream(dosya, { start: bas, end: son })) as ReadableStream;
    return new Response(akis, { status: 206, headers: { ...ortak, "Content-Range": `bytes ${bas}-${son}/${boyut}`, "Content-Length": String(son - bas + 1) } });
  }
  const akis = Readable.toWeb(createReadStream(dosya)) as ReadableStream;
  return new Response(akis, { headers: { ...ortak, "Content-Length": String(boyut) } });
}
