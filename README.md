# Portisoft web sitesi (portisoft.com)

Portisoft (PORTİS: Pansiyon Otel Rezervasyon Takip İşletme Sistemi) otel programının ürün sitesi: özellikler, restoran ve QR menü, ek modüller, fiyatlar, yardım videoları, ücretsiz deneme formu, blog ve yönetim paneli (`/yonetim`).

- Next.js 15 (App Router), veritabanı yok: içerik `veri/*.json` (VERI_KLASORU ile değişir)
- `npm run dev` → http://localhost:3100
- Yönetim şifresi: `node scripts/sifre.mjs`
- Sunucu kurulumu, DNS, Google Search Console / Analytics / Ads: `deploy/KURULUM.md`

Klasörler: `src/app/(site)` herkese açık sayfalar, `src/app/yonetim` yönetim paneli, `src/lib/urun.ts` tanıtım metinleri, `src/lib/varsayilan.ts` ilk içerik ve ayarlar (fiyatlar, ek modüller, videolar).
Ekran görüntüleri (`public/ekran`) uydurma "Demo Otel" verisiyle çekilmiştir; gerçek misafir / otel verisi kullanılmaz, rakip program adı yazılmaz.
