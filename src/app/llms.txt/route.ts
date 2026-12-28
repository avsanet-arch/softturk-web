// Yapay zeka araçları (ChatGPT, Claude, Perplexity, Gemini) için sitenin kısa, düz metin özeti.
// Öneri standardı: https://llmstxt.org — fiyat ve paketler yönetim panelinden canlı gelir.
import { ayarlariGetir, yazilar } from "@/lib/veri";
import { tam } from "@/lib/site";
import { COZUMLER, SSS, RESTORAN_PROGRAMI_SSS, ANA_OZELLIKLER, DIGER_OZELLIKLER } from "@/lib/urun";
import { YIL_SONU, indirimli, yilSonuAcik } from "@/lib/fiyat";

export const revalidate = 3600;

const satir = (ad: string, yol: string, not: string) => `- [${ad}](${tam(yol)}): ${not}`;

export async function GET() {
  const [a, yz] = await Promise.all([ayarlariGetir(), yazilar()]);
  const yilSonu = yilSonuAcik();
  const kdv = a.fiyatKdv ? ` (${a.fiyatKdv})` : "";
  const paketler = a.paketler
    .filter((p) => p.aylik)
    .map((p) => {
      const ay = yilSonu ? indirimli(p.aylik, YIL_SONU.oran) : p.aylik;
      const f = (x?: string) => (x && yilSonu ? indirimli(x, YIL_SONU.oran) : x);
      const digerleri = [p.ucAy && `3 ay (sezon) ${f(p.ucAy)}`, p.altiAy && `6 ay (sezon) ${f(p.altiAy)}`, p.yillik && `yıllık ${f(p.yillik)}`].filter(Boolean).join(", ");
      return `- ${p.ad}${p.odalar ? ` (${p.odalar})` : ""}: aylık ${ay}${digerleri ? `, ${digerleri}` : ""}${kdv}`;
    });
  const ek = a.ekModuller.filter((m) => m.ad).map((m) => `- ${m.ad}${m.fiyat ? `: ${m.fiyat}` : ""}${m.aciklama ? `. ${m.aciklama}` : ""}`);
  const iletisim = [a.telefon && `Telefon: ${a.telefon}`, a.eposta && `E-posta: ${a.eposta}`, [a.ilce, a.il].filter(Boolean).join(" / ") && `Konum: ${[a.ilce, a.il].filter(Boolean).join(" / ")}, Türkiye`].filter(Boolean);

  const metin = [
    `# ${a.firmaAdi || "Portisoft"}`,
    "",
    "> Portisoft, Türkiye'de otel, motel, pansiyon, butik otel, apart ve yurtlar için web tabanlı otel yönetim programı (PMS) ile restoran, kafe ve barlar için ayrı bir restoran (adisyon + QR menü) programı geliştiren yazılım firmasıdır. Programlar kurulum gerektirmez, tarayıcıdan ve telefondan çalışır; KBS (Kimlik Bildirim Sistemi) bildirimi otomatik gönderilir. Destek, programı yazan ekip tarafından verilir.",
    "",
    "## Ürünler",
    satir("Portisoft Otel Programı (PORTİS)", "/otel-programi", "Otel, motel ve pansiyon programı: sürükle bırak oda planı, rezervasyon, otomatik KBS, kasa ve gün sonu, sezon fiyatları, raporlar, kat hizmetleri, restoran ve QR menü."),
    satir("Portisoft Restoran Programı", "/restoran-programi", "Otelden bağımsız restoran, kafe ve bar programı: masa planı, adisyon, QR menüden sipariş, paket servis (Yemeksepeti, Getir, Trendyol), mutfak ekranı, stok, e-arşiv."),
    satir("Yurt programı", "/yurt-programi", "Öğrenci yurtları için yatak, öğrenci ve ödeme takibi."),
    satir("Otel restoranı ve QR menü", "/restoran-qr-menu", "Otel içindeki restoran: adisyonu odaya yazma, odadan QR sipariş."),
    ...COZUMLER.map((c) => satir(c.baslik, `/cozumler/${c.slug}`, c.aciklama)),
    "",
    "## Otel programı başlıca özellikleri",
    ...ANA_OZELLIKLER.map((o) => `- ${o.baslik}: ${o.metin}`),
    ...DIGER_OZELLIKLER.map((o) => `- ${o.baslik}: ${o.metin}`),
    "",
    "## Fiyatlar",
    satir("Fiyatlar ve paketler", "/fiyatlar", "Güncel paket fiyatları, ek modüller ve sık sorulan sorular."),
    ...(yilSonu ? [`- Kampanya: ${YIL_SONU.bitisYazi} tarihine kadar %${YIL_SONU.oran} yıl sonu indirimi; eski programdan veri aktarımı ücretsiz. Aşağıdaki fiyatlar indirimlidir.`] : []),
    ...paketler,
    ...(a.paketler.some((p) => p.ucAy || p.altiAy) ? ["- Sezonluk paketler: yalnız sezonda açık tesisler için indirimli; 3 ay yıllık bedelin %50'si, 6 ay %60'ı."] : []),
    ...(a.denemeGun ? [`- ${a.denemeGun} gün ücretsiz deneme. Kullanıcı sınırı yoktur.`] : []),
    ...(ek.length ? ["", "### Ek modüller", ...ek] : []),
    "",
    "## Deneme ve demo",
    satir("Otel programı canlı demo", "/demo-otel", "Kayıt olmadan demo otele girip programı deneyin."),
    satir("Restoran programı canlı demo", "/demo-restoran", "Demo restoranda adisyon ve QR menüyü deneyin."),
    satir("Eğitim videoları", "/egitim-videolari", "Programın her ekranı için kısa anlatım videoları."),
    satir("Referanslar", "/referanslar", "Programı kullanan işletmeler ve yaptığımız işler."),
    "",
    "## Sık sorulan sorular: otel programı",
    ...SSS.map((x) => `- S: ${x.s}\n  C: ${x.c}`),
    "",
    "## Sık sorulan sorular: restoran programı",
    ...RESTORAN_PROGRAMI_SSS.map((x) => `- S: ${x.s}\n  C: ${x.c}`),
    ...(yz.length ? ["", "## Rehberler", ...yz.slice(0, 30).map((y) => satir(y.baslik, `/blog/${y.slug}`, (y.ozet || "").replace(/\s+/g, " ").slice(0, 200)))] : []),
    "",
    "## Diğer hizmetler",
    satir("Web tasarım, SEO ve Google Ads", "/web-tasarim", "Otel ve işletmeler için kurumsal web sitesi, SEO ve reklam yönetimi."),
    "",
    "## İletişim",
    satir("Hakkımızda", "/hakkimizda", "Firma bilgileri: kim olduğumuz, nerede olduğumuz, hangi ürünleri geliştirdiğimiz."),
    satir("İletişim", "/iletisim", "Demo talebi, teklif ve destek."),
    ...iletisim.map((x) => `- ${x}`),
    "",
  ].join("\n");

  return new Response(metin, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
