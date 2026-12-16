# Portisoft web sitesi (portisoft.com) – sunucuya kurulum

> **Portisoft VPS'ine kurulum için `deploy/vps/VPS-KURULUM.md` dosyasına bakın.** Aşağıdaki adımlar cPanel'li paylaşımlı hosting içindir.

Site, otel programından ayrı bir Node.js uygulamasıdır. GitHub'da derlenir, sunucu hazır paketi indirir.
İçerik (blog yazıları, videolar, gelen talepler, ayarlar, yüklenen resimler) site klasöründeki `veri` klasöründe JSON dosyası olarak durur; veritabanı gerekmez.

## 1. DNS (Squarespace)
portisoft.com Squarespace'ten alındı. Squarespace › **Domains** › portisoft.com › **DNS** › **DNS Settings**:

1. "Squarespace Defaults" kayıtlarını (A @ ve CNAME www) silin.
2. Şu iki kaydı ekleyin:

| Type | Host | Data |
|---|---|---|
| A | `@` | `89.252.187.118` |
| CNAME | `www` | `portisoft.com` |

Kayıtların yayılması birkaç dakika ile birkaç saat sürebilir. Kontrol: https://dnschecker.org/#A/portisoft.com

### E-posta: destek@portisoft.com
Sunucunun e-postasını kullanacaksanız aynı DNS ekranına cPanel'in verdiği kayıtları da ekleyin (cPanel › **Email Deliverability** › portisoft.com › MX, SPF ve DKIM değerleri):

| Type | Host | Data |
|---|---|---|
| MX | `@` | `mail.portisoft.com` (öncelik 0) |
| A | `mail` | `89.252.187.118` |
| TXT | `@` | cPanel'in verdiği SPF (`v=spf1 ...`) |
| TXT | `default._domainkey` | cPanel'in verdiği DKIM |

Sonra cPanel › **Email Accounts** › Create › `destek@portisoft.com`.

## 2. cPanel'de alan adı
cPanel › **Domains** › **Create A New Domain** › `portisoft.com` ("Share document root" işaretini kaldırın).

## 3. cPanel'de Node.js uygulaması
cPanel › **Setup Node.js App** › **Create Application**:

| Alan | Değer |
|---|---|
| Node.js version | 20 veya üstü |
| Application mode | Production |
| Application root | `portisoft-site` |
| Application URL | `portisoft.com` |
| Application startup file | `baslat.js` |

**Environment variables**:

| Ad | Değer |
|---|---|
| `SITE_URL` | `https://www.portisoft.com` |
| `NODE_OPTIONS` | `--disable-wasm-trap-handler --v8-pool-size=2` |
| `MALLOC_ARENA_MAX` | `2` |

İsteğe bağlı (yeni talep gelince e-posta): `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`.

Kaydedin (uygulama henüz boş, hata vermesi normal). Application URL listesinde `www.portisoft.com` yoksa aynı uygulamaya ikinci adres olarak ekleyin ya da 5. adımdaki yönlendirmeyi kullanın.

## 4. Siteyi indirin (Terminal)
İlk seferde kodu sunucuya alın (otel programının GitHub anahtarı kullanılır; anahtar yalnız belirli depolara izinliyse GitHub'da anahtarın erişimine **portisoft-web** deposunu ekleyin):

```sh
git clone "https://x-access-token:$(cat ~/.github-token)@github.com/avsanet-arch/softturk-web.git" ~/portisoft-web-kod
sh ~/portisoft-web-kod/deploy/guncelle.sh
sh ~/portisoft-web-kod/deploy/videolar.sh
```

`portisoft-site` klasöründe gerçek bir `node_modules` klasörü varsa cPanel uygulamayı oluşturmaz. Önce kenara alın, oluşturduktan sonra `guncelle.sh`'yi yeniden çalıştırın:
```sh
mv ~/portisoft-site/node_modules ~/portisoft-site/node_modules.gecici
# cPanel'de Create, sonra:
sh ~/portisoft-web-kod/deploy/guncelle.sh && rm -rf ~/portisoft-site/node_modules.gecici
```

Site açılmazsa kayıt: `~/portisoft-site/portisoft.log`. Yeniden başlatmak için cPanel › Setup Node.js App › **RESTART**.

## 5. SSL ve yönlendirme
Önce Let's Encrypt doğrulama dosyalarının Node uygulamasına gitmemesi için (silmeyin, yenilemede de gerekir):
```sh
mkdir -p ~/portisoft.com/.well-known/acme-challenge
echo "PassengerEnabled off" > ~/portisoft.com/.well-known/.htaccess
```
cPanel › **SSL/TLS Status** › `portisoft.com` ve `www.portisoft.com` için **Run AutoSSL**.
cPanel › **Domains** › portisoft.com › **Force HTTPS Redirect** açık olsun.
`portisoft.com` → `https://www.portisoft.com` yönlendirmesi: cPanel › **Redirects** › Permanent (301), portisoft.com, adres `https://www.portisoft.com`, "Redirect with or without www" = **Do Not Redirect www**.

## 6. Yönetim şifresi
```sh
cd ~/portisoft-site && node scripts/sifre.mjs
```
Sonra `https://www.portisoft.com/yonetim` adresinden girin.

## 7. İlk ayarlar (Yönetim › Ayarlar)
- Telefon, WhatsApp, e-posta (varsayılan: 0532 540 99 30, destek@portisoft.com)
- Paket ve ek modül fiyatları, kampanya
- Google Search Console, Analytics ve Ads kimlikleri

## 8. Google Search Console
1. https://search.google.com/search-console › Mülk ekle › **URL öneki** › `https://www.portisoft.com`
2. **HTML etiketi** yöntemi › `content="..."` içindeki kodu Yönetim › Ayarlar › Search Console alanına yapıştırın, kaydedin, Google'da **Doğrula**.
3. **Site haritaları** › `sitemap.xml` gönderin.

## 9. Google Analytics 4 ve Google Ads
Analytics: Yönetici › Mülk oluştur › Web veri akışı (`https://www.portisoft.com`) › **Ölçüm kimliği** (`G-...`) › Yönetim › Ayarlar. `generate_lead`'i **Önemli etkinlik** yapın.

Ads: Hedefler › Dönüşümler › **Yeni dönüşüm işlemi** › Web sitesi › manuel:
1. **Deneme / iletişim formu** (Potansiyel müşteri formu gönderme)
2. **Telefon / WhatsApp tıklaması** (İletişim)

`send_to: 'AW-123456789/AbCd...'` → `AW-...` Ayarlar › Google Ads kimliği, `/` sonrası ilgili dönüşüm etiketi.

Reklam açılış sayfası: `https://www.portisoft.com/reklam/otel-programi` (menüsüz, tek hedef: deneme formu; Google aramalarında görünmez). Talepler hangi reklamdan geldiğini (utm / gclid) Yönetim › Talepler'de gösterir.

## 10. Demo kayıtları (otel ve restoran programından)

Demo otele ve demo restorana giren ziyaretçinin formu, programlar tarafından siteye gönderilir ve
**Yönetim › Demo kayıtları** sayfasında listelenir (sitedeki demo formları **Demo talepleri** sayfasındadır).
Sitenin `.env` dosyasına uzun, rastgele bir anahtar yazın; aynı anahtarı otel ve restoran programlarının
`.env` dosyasına `SITE_DEMO_ANAHTARI` olarak yazın:

```
DEMO_KAYIT_ANAHTARI=...   # site
SITE_DEMO_ANAHTARI=...    # otel ve restoran programı (aynı değer)
```

Anahtar tanımlı değilse uç kapalıdır.

## Güncelleme
Kod değişip GitHub'da derleme bitince (Actions › Portisoft web sitesi):
```sh
cd ~/portisoft-web-kod && git pull && sh deploy/guncelle.sh
```
Yeni video eklenince: `sh ~/portisoft-web-kod/deploy/videolar.sh`. Video YouTube'a yüklenince Yönetim › Videolar'dan YouTube bağlantısını girmeniz yeterli.

## Yedek
`~/portisoft-site/veri` klasörünü yedekleyin.
