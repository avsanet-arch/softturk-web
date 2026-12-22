"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { cikisYap, girisEngelliMi, girisYap, yoneticiGerekli } from "@/lib/oturum";
import { slugYap } from "@/lib/slug";
import { FIYAT_SURUMU } from "@/lib/varsayilan";
import {
  ayarlariKaydet, referansKaydet, referansSil, videoKaydet, videoSil, resimKaydet, talepIsaretle, talepSil, talepGeriAl, talepKaliciSil, demoKayitSil, demoKayitGeriAl, yaziKaydet, yaziSil, type Paket, type EkModul, type Kullanan,
} from "@/lib/veri";

const m = (f: FormData, k: string, n = 500) => String(f.get(k) ?? "").trim().slice(0, n);
const etiketler = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 12);
const yenile = () => revalidatePath("/", "layout");

export async function girisEylemi(_: unknown, f: FormData) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || "yerel";
  if (girisEngelliMi(ip)) return { hata: "Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin." };
  const ok = await girisYap(String(f.get("sifre") ?? ""), ip);
  if (!ok) return { hata: "Şifre yanlış." };
  redirect("/yonetim");
}

export async function cikisEylemi() {
  await cikisYap();
  redirect("/yonetim/giris");
}

async function resimAl(f: FormData): Promise<string> {
  const dosya = f.get("resimDosya");
  if (dosya instanceof File && dosya.size > 0) return resimKaydet(dosya);
  return f.get("resimSil") === "1" ? "" : m(f, "resim", 300);
}

export async function videoKaydetEylemi(_: unknown, f: FormData) {
  await yoneticiGerekli();
  const baslik = m(f, "baslik", 120);
  if (!baslik) return { hata: "Başlık zorunlu." };
  const youtube = m(f, "youtube", 300);
  if (youtube && !/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(youtube)) return { hata: "YouTube bağlantısı https://youtu.be/… ya da https://www.youtube.com/… olmalı." };
  const mp4 = m(f, "mp4", 300);
  if (mp4 && !/^(\/|https:\/\/)/.test(mp4)) return { hata: "Video dosyası adresi / ya da https:// ile başlamalı." };
  let resim: string;
  try { resim = await resimAl(f); } catch (e) { return { hata: (e as Error).message }; }
  await videoKaydet({
    id: m(f, "id", 40) || undefined,
    baslik,
    aciklama: m(f, "aciklama", 400),
    bolum: m(f, "bolum", 60),
    program: m(f, "program", 20) || undefined,
    youtube,
    mp4,
    sure: m(f, "sure", 10),
    resim,
    oneCikan: f.get("oneCikan") === "on",
    yayinda: f.get("yayinda") === "on",
    sira: Number(m(f, "sira", 6)) || 0,
    slug: m(f, "slug", 80) ? slugYap(m(f, "slug", 80)) : undefined,
    metin: m(f, "metin", 20000) || undefined,
  });
  yenile();
  redirect("/yonetim/videolar?kaydedildi=1");
}

export async function videoSilEylemi(f: FormData) {
  await yoneticiGerekli();
  await videoSil(m(f, "id", 40));
  yenile();
  redirect("/yonetim/videolar");
}

export async function referansKaydetEylemi(_: unknown, f: FormData) {
  await yoneticiGerekli();
  const baslik = m(f, "baslik", 120);
  if (!baslik) return { hata: "Başlık zorunlu." };
  const url = m(f, "url", 300);
  if (url && !/^https?:\/\//.test(url)) return { hata: "Site adresi https:// ile başlamalı." };
  let resim: string;
  try { resim = await resimAl(f); } catch (e) { return { hata: (e as Error).message }; }
  const r = await referansKaydet({
    id: m(f, "id", 40) || undefined,
    slug: m(f, "slug", 80) || undefined,
    baslik,
    musteri: m(f, "musteri", 120),
    sektor: m(f, "sektor", 60),
    url,
    ozet: m(f, "ozet", 300),
    aciklama: m(f, "aciklama", 20000),
    resim,
    etiketler: etiketler(m(f, "etiketler", 300)),
    yil: m(f, "yil", 10),
    durum: f.get("durum") === "devam" ? "devam" : "yayinda",
    oneCikan: f.get("oneCikan") === "on",
    yayinda: f.get("yayinda") === "on",
    sira: Number(m(f, "sira", 6)) || 0,
  });
  yenile();
  redirect(`/yonetim/referanslar?kaydedildi=${r.slug}`);
}

export async function referansSilEylemi(f: FormData) {
  await yoneticiGerekli();
  await referansSil(m(f, "id", 40));
  yenile();
  redirect("/yonetim/referanslar");
}

export async function yaziKaydetEylemi(_: unknown, f: FormData) {
  await yoneticiGerekli();
  const baslik = m(f, "baslik", 160);
  if (!baslik) return { hata: "Başlık zorunlu." };
  let resim: string;
  try { resim = await resimAl(f); } catch (e) { return { hata: (e as Error).message }; }
  const tarihGirdi = m(f, "tarih", 20);
  const tarih = tarihGirdi && !isNaN(Date.parse(tarihGirdi)) ? new Date(`${tarihGirdi}T09:00:00+03:00`).toISOString() : new Date().toISOString();
  const y = await yaziKaydet({
    id: m(f, "id", 40) || undefined,
    slug: m(f, "slug", 80) || undefined,
    baslik,
    ozet: m(f, "ozet", 300),
    icerik: m(f, "icerik", 50000),
    resim,
    etiketler: etiketler(m(f, "etiketler", 300)),
    yayinda: f.get("yayinda") === "on",
    tarih,
  });
  yenile();
  redirect(`/yonetim/yazilar?kaydedildi=${y.slug}`);
}

export async function yaziSilEylemi(f: FormData) {
  await yoneticiGerekli();
  await yaziSil(m(f, "id", 40));
  yenile();
  redirect("/yonetim/yazilar");
}

export async function talepEylemi(f: FormData) {
  await yoneticiGerekli();
  const id = m(f, "id", 40);
  const islem = m(f, "islem", 10);
  if (islem === "sil") await talepSil(id);
  else if (islem === "geri") await talepGeriAl(id);
  else if (islem === "kalici") await talepKaliciSil(id);
  else await talepIsaretle(id, islem === "okundu");
  revalidatePath("/yonetim", "layout");
}

export async function demoKayitSilEylemi(f: FormData) {
  await yoneticiGerekli();
  if (m(f, "islem", 10) === "geri") await demoKayitGeriAl(m(f, "program", 10), m(f, "id", 60));
  else await demoKayitSil(m(f, "program", 10), m(f, "id", 60));
  revalidatePath("/yonetim/demo-kayitlari");
}

export async function ayarKaydetEylemi(_: unknown, f: FormData) {
  await yoneticiGerekli();
  const paketler: Paket[] = [];
  for (let i = 0; i < 8; i++) {
    const ad = m(f, `paket${i}_ad`, 40);
    if (!ad) continue;
    paketler.push({
      ad, odalar: m(f, `paket${i}_odalar`, 40), aylik: m(f, `paket${i}_aylik`, 30), ucAy: m(f, `paket${i}_ucAy`, 30), altiAy: m(f, `paket${i}_altiAy`, 30), yillik: m(f, `paket${i}_yillik`, 30),
      eskiAylik: m(f, `paket${i}_eskiAylik`, 30), eskiYillik: m(f, `paket${i}_eskiYillik`, 30), one_cikan: f.get(`paket${i}_one`) === "on",
    });
  }
  const ekModuller: EkModul[] = [];
  for (let i = 0; i < 30; i++) {
    const ad = m(f, `modul${i}_ad`, 60);
    if (!ad) continue;
    ekModuller.push({ ad, aciklama: m(f, `modul${i}_aciklama`, 240), fiyat: m(f, `modul${i}_fiyat`, 40), ikon: m(f, `modul${i}_ikon`, 20).replace(/[^a-z]/g, "") });
  }
  const kullananlar: Kullanan[] = [];
  for (let i = 0; i < 40; i++) {
    const ad = m(f, `kul${i}_ad`, 80);
    if (!ad) continue;
    const url = m(f, `kul${i}_url`, 200);
    kullananlar.push({
      ad, tur: m(f, `kul${i}_tur`, 40), yer: m(f, `kul${i}_yer`, 100), oda: m(f, `kul${i}_oda`, 30), baslangic: m(f, `kul${i}_baslangic`, 40),
      url: /^https?:\/\//i.test(url) ? url : "", yorum: m(f, `kul${i}_yorum`, 400), kisi: m(f, `kul${i}_kisi`, 80),
    });
  }
  const bitis = m(f, "kampanyaBitis", 10);
  // Kimlikler: kodun tamamı yapıştırılsa da içinden ayıklanır; GTM- kodu Analytics kutusuna yazılsa da doğru yere gider
  const ham = (k: string) => m(f, k, 3000).toUpperCase();
  const bul = (re: RegExp, ...k: string[]) => k.map((x) => ham(x).match(re)?.[0] ?? "").find(Boolean) ?? "";
  const gtm = bul(/GTM-[A-Z0-9]+/, "gtmKimligi", "gaOlcumKimligi");
  const ga = bul(/\bG-[A-Z0-9]+/, "gaOlcumKimligi", "gtmKimligi");
  const ads = bul(/AW-\d+/, "adsKimligi");
  const gaHam = m(f, "gaOlcumKimligi", 3000), gtmHam = m(f, "gtmKimligi", 3000);
  if (gaHam && !ga && !gtm) return { hata: "Analytics ölçüm kimliği G- ile başlamalı (ör. G-ABC123XYZ)." };
  if (gtmHam && !gtm && !ga) return { hata: "Google etiketi kimliği GTM- ile başlamalı (ör. GTM-K7N3ZZGQ)." };
  if (m(f, "adsKimligi") && !/^AW-\d+$/.test(ads)) return { hata: "Google Ads kimliği AW- ile başlamalı (ör. AW-123456789)." };
  const sc = m(f, "searchConsoleKodu", 200).replace(/.*content="([^"]+)".*/, "$1");
  const bing = m(f, "bingKodu", 200).replace(/.*content="([^"]+)".*/, "$1");
  await ayarlariKaydet({
    firmaAdi: m(f, "firmaAdi", 80) || "Portisoft",
    slogan: m(f, "slogan", 120),
    telefon: m(f, "telefon", 30),
    whatsapp: m(f, "whatsapp", 20).replace(/\D/g, ""),
    eposta: m(f, "eposta", 120),
    adres: m(f, "adres", 200),
    il: m(f, "il", 40),
    ilce: m(f, "ilce", 40),
    calismaSaatleri: m(f, "calismaSaatleri", 80),
    instagram: m(f, "instagram", 200),
    facebook: m(f, "facebook", 200),
    linkedin: m(f, "linkedin", 200),
    gaOlcumKimligi: ga,
    gtmKimligi: gtm,
    adsKimligi: ads,
    adsFormEtiketi: m(f, "adsFormEtiketi", 60),
    adsTelefonEtiketi: m(f, "adsTelefonEtiketi", 60),
    adsDemoEtiketi: m(f, "adsDemoEtiketi", 60),
    searchConsoleKodu: sc,
    bingKodu: bing,
    programAdresi: m(f, "programAdresi", 200),
    paketler,
    fiyatSurumu: FIYAT_SURUMU,
    fiyatNotu: m(f, "fiyatNotu", 300),
    fiyatKdv: m(f, "fiyatKdv", 40),
    denemeGun: m(f, "denemeGun", 4).replace(/\D/g, ""),
    kampanyaAcik: f.get("kampanyaAcik") === "on",
    kampanyaBaslik: m(f, "kampanyaBaslik", 60),
    kampanyaMetni: m(f, "kampanyaMetni", 300),
    kampanyaBitis: /^\d{4}-\d{2}-\d{2}$/.test(bitis) ? bitis : "",
    ekModuller,
    kullananlar,
    bildirimEpostasi: m(f, "bildirimEpostasi", 120),
  });
  yenile();
  return { tamam: "Ayarlar kaydedildi." };
}
