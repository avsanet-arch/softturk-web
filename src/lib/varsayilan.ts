import type { Ayarlar, Referans, Video, Yazi } from "./veri";
import ILK_REFERANSLAR from "./referanslar-ilk.json";

// İlk kurulumda kullanılan değerler. Hepsi Yönetim › Ayarlar ekranından değiştirilir.
export const VARSAYILAN_AYARLAR: Ayarlar = {
  firmaAdi: "Portisoft",
  slogan: "Pansiyon ve otel rezervasyon, takip ve işletme sistemi",
  telefon: "0532 540 99 30",
  whatsapp: "905325409930",
  eposta: "destek@portisoft.com",
  adres: "",
  il: "Balıkesir",
  ilce: "Marmara",
  calismaSaatleri: "Her gün 09:00 – 21:00",
  instagram: "",
  facebook: "",
  linkedin: "",
  gaOlcumKimligi: "",
  adsKimligi: "",
  adsFormEtiketi: "",
  adsTelefonEtiketi: "",
  searchConsoleKodu: "",
  programAdresi: "https://panel.otel.gen.tr",
  paketler: [
    { ad: "Pansiyon", odalar: "1–10 oda", aylik: "900 ₺", yillik: "9.000 ₺", eskiAylik: "1.500 ₺", eskiYillik: "18.000 ₺" },
    { ad: "Butik", odalar: "11–20 oda", aylik: "1.200 ₺", yillik: "12.000 ₺", eskiAylik: "2.000 ₺", eskiYillik: "24.000 ₺", one_cikan: true },
    { ad: "Otel", odalar: "21–30 oda", aylik: "1.500 ₺", yillik: "15.000 ₺", eskiAylik: "2.500 ₺", eskiYillik: "30.000 ₺" },
    { ad: "Büyük otel", odalar: "31–50 oda", aylik: "1.950 ₺", yillik: "19.500 ₺", eskiAylik: "3.250 ₺", eskiYillik: "39.000 ₺" },
  ],
  fiyatNotu: "Tüm paketlerde bütün temel özellikler, sınırsız kullanıcı, telefon ve bilgisayardan kullanım, kurulum ve eğitim desteği vardır. 50 odadan büyük tesisler için teklif hazırlıyoruz.",
  fiyatKdv: "KDV hariç",
  kampanyaAcik: true,
  kampanyaBaslik: "Lansman kampanyası",
  kampanyaMetni: "31 Mart 2027'ye kadar başlayan otel ve pansiyonlara kampanyalı fiyat. Yıllık ödemede 2 ay bizden.",
  kampanyaBitis: "2027-03-31",
  denemeGun: "15",
  ekModuller: [
    { ad: "Restoran, POS ve QR menü", aciklama: "Masa ve adisyon, odaya hesap aktarma, QR menüden sipariş, mutfak ekranı, restoran raporu.", fiyat: "400 ₺ / ay", ikon: "menu" },
    { ad: "Depo ve stok", aciklama: "Satışta stoktan otomatik düşüm, azaldı / bitti uyarısı, sipariş listesi ve sayım.", fiyat: "200 ₺ / ay", ikon: "kutu" },
    { ad: "Yapay zekâ asistanı", aciklama: "“Bu hafta kaç oda boş?” diye yazın, program cevaplasın. Raporları sohbetle alın.", fiyat: "250 ₺ / ay", ikon: "sihir" },
    { ad: "Kimlik ve pasaport okuma", aciklama: "Kimliğin fotoğrafını çekin, misafir bilgileri forma kendiliğinden dolsun.", fiyat: "250 ₺ / ay", ikon: "kimlik" },
    { ad: "Kanal e-postaları", aciklama: "Online satış kanallarından gelen rezervasyon e-postaları programa kendiliğinden rezervasyon olarak düşer.", fiyat: "250 ₺ / ay", ikon: "posta" },
    { ad: "Kanal yöneticisi", aciklama: "Müsaitlik ve fiyatlarınız online satış kanallarına otomatik gider, rezervasyonlar geri gelir.", fiyat: "Fiyat sorunuz", ikon: "dunya" },
    { ad: "Web sitesi rezervasyon motoru", aciklama: "Kendi sitenizden komisyonsuz, online ödemeli rezervasyon alın.", fiyat: "300 ₺ / ay", ikon: "web" },
    { ad: "WhatsApp / SMS mesajları", aciklama: "Rezervasyon onayı, ön kayıt bağlantısı ve yorum isteği misafire kendiliğinden gitsin.", fiyat: "200 ₺ / ay", ikon: "mesaj" },
    { ad: "Cari, kasa-banka ve e-fatura", aciklama: "Tedarikçi ve acenta carileri, banka hesapları, gelir-gider, gelen e-faturadan stok girişi.", fiyat: "300 ₺ / ay", ikon: "fatura" },
    { ad: "Acenta portalı", aciklama: "Anlaşmalı acentalar müsaitliği görüp size özel fiyatla rezervasyon girsin.", fiyat: "200 ₺ / ay", ikon: "bina" },
    { ad: "Rakip fiyat analizi", aciklama: "Bölgenizdeki tesislerin fiyatlarını izleyin, kendi fiyatınızı doğru verin.", fiyat: "200 ₺ / ay", ikon: "grafik" },
    { ad: "Havuz ve plaj girişi", aciklama: "Günübirlik giriş gişesi, karekodlu fiş ve günlük rapor.", fiyat: "150 ₺ / ay", ikon: "bilet" },
    { ad: "Spa, tur ve minibar", aciklama: "Masaj randevuları, tur / transfer satışı ve minibar takibi odanın hesabına.", fiyat: "150 ₺ / ay", ikon: "yildiz" },
    { ad: "Arıza ve kayıp eşya", aciklama: "Odadaki arızayı telefondan bildirin, kayıp eşyayı tutanakla teslim edin.", fiyat: "100 ₺ / ay", ikon: "anahtar" },
    { ad: "Misafir Wi‑Fi", aciklama: "Odaya ve resepsiyona basılacak Wi‑Fi karekod kartları, kat kat ağlar.", fiyat: "100 ₺ / ay", ikon: "wifi" },
  ],
  kullananlar: [
    { ad: "Anı Motel", tur: "Motel", yer: "Avşa Adası, Marmara / Balıkesir", oda: "30 oda", baslangic: "Kasım 2026", url: "", yorum: "", kisi: "" },
  ],
  bildirimEpostasi: "",
};

const v = (id: string, sira: number, bolum: string, baslik: string, aciklama: string, dosya: string, sure: string, oneCikan = false): Video => ({
  id,
  baslik,
  aciklama,
  bolum,
  youtube: "",
  mp4: `/video/${dosya}.mp4`,
  sure,
  resim: `/video-kapak/${dosya}.jpg`,
  oneCikan,
  yayinda: true,
  sira,
});

// Yardım videoları. Dosyalar sunucuda veri/video klasöründe (deploy/videolar.sh indirir).
// YouTube'a yüklendikçe Yönetim › Videolar'dan YouTube bağlantısı eklenir.
// İlk referanslar: kendi ürünümüz + yaptığımız siteler (referanslar-ilk.json). Sonrakiler yönetim panelinden eklenir.
export const ORNEK_REFERANSLAR: Referans[] = [
  {
    id: "portisoft-otel",
    slug: "portisoft-otel-programi",
    baslik: "Portisoft Otel Programı",
    musteri: "Anı Motel, Avşa",
    sektor: "Konaklama",
    url: "",
    ozet: "30 odalı bir motel için geliştirdiğimiz, bugün başka otellere de sunduğumuz web tabanlı otel yönetim programı.",
    aciklama:
      "Portisoft bir yazılım ofisinde değil, Avşa Adası'nda 30 odalı bir motelin resepsiyonunda doğdu. Otel sahibi yıllardır kullandığı hazır programdan memnun değildi: KBS bildirimleri her akşam elle yapılıyor, kasa tutmuyor, program telefondan açılmıyor, lisans ücreti her yıl artıyordu.\n\nBiz de \"bu oteli tam ihtiyacına göre bir programla yönetelim\" dedik. İlk haftanın sonunda Room Plan ve rezervasyon ekranlarıyla program canlıya alındı; sonraki her hafta, otelin o gün yaşadığı bir sorun yeni bir özelliğe dönüştü.\n\n## Neler yaptık\n- Sürükle bırak **Room Plan** (doluluk çizelgesi), oda değişimi, rezervasyon bölme ve en uygun boş oda önerisi\n- Jandarma / Emniyet **KBS** ve turizm veri bildirimi, otomatik\n- **Kasa**, folyo, tahsilat, iade, makbuz, gün sonu ve kullanıcı bazında raporlar\n- Doluluk, ortalama oda fiyatı, oda performansı ve geçen yıl karşılaştırması\n- **Restoran**: QR menüden sipariş, POS, mutfak ekranı, masa rezervasyonu, depo ve stok\n- Kanal yöneticisi, kanal e-postalarından otomatik rezervasyon, web sitesi rezervasyon motoru\n- WhatsApp / SMS misafir mesajları, doğum günü kutlaması, toplu mesaj\n- Telefona kurulabilen uygulama, anlık bildirimler, iki dil (Türkçe / İngilizce)\n\n## Sonuç\nOtel, her yıl lisans ödediği hazır program yerine kendi ihtiyacına göre şekillenen bir programa geçti. Program bugün **Portisoft** adıyla başka otellere de sunuluyor. Ayrıntılar için [özellikler sayfasına](/ozellikler) ve [yardım videolarına](/videolar) göz atın.",
    resim: "/ekran/room-plan.webp",
    etiketler: ["Next.js", "Web uygulaması", "SaaS"],
    yil: "2026",
    durum: "yayinda",
    oneCikan: true,
    yayinda: true,
    sira: 0,
    olusturma: "2026-11-26T00:00:00.000Z",
  },
  ...(ILK_REFERANSLAR as Referans[]),
];

export const ORNEK_VIDEOLAR: Video[] = [
  v("v00", 0, "Başlangıç", "Giriş ve ekran tanıtımı", "Programa ilk giriş, ana ekran kutuları, menü, zil ve gece modu.", "00-giris-ve-ekran-tanitimi", "2:42", true),
  v("v01", 1, "Başlangıç", "Oda tipleri ve odalar", "Oda tiplerini ve odaları tanımlama, dosyadan toplu oda ekleme.", "02-oda-tipleri-ve-odalar", "3:01"),
  v("v02", 2, "Başlangıç", "Fiyat ve müsaitlik", "Hızlı fiyat, hafta sonu ve özel gün fiyatları, kısıtlamalar.", "03-fiyatlar", "3:07"),
  v("v03", 3, "Başlangıç", "Satış kanalları", "Kanal tanımlama ve komisyon oranları.", "04-satis-kanallari", "1:51"),
  v("v04", 4, "Başlangıç", "Kullanıcılar ve yetkiler", "Personel ekleme, bölüm yetkileri ve güvenli giriş.", "05-kullanicilar-ve-yetkiler", "2:07"),
  v("v10", 10, "Günlük işler", "Yeni rezervasyon", "Telefonla gelen rezervasyonu saniyeler içinde girin.", "02-yeni-rezervasyon", "2:53", true),
  v("v11", 11, "Günlük işler", "Room Plan (doluluk çizelgesi)", "Bütün oteli tek ekranda görün, sürükle bırak ile taşıyın.", "03-room-plan", "3:34", true),
  v("v12", 12, "Günlük işler", "Oda değiştir, böl, boş oda bul", "Oda değişimi, rezervasyon bölme ve en uygun boş oda.", "04-oda-degistir-bol-bos-oda", "3:53"),
  v("v13", 13, "Günlük işler", "Giriş (check-in)", "Misafir bilgileri, kimlik ve odaya yerleştirme.", "05-check-in", "3:28", true),
  v("v14", 14, "Günlük işler", "Çıkış (check-out)", "Hesap kontrolü ve çıkış işlemi.", "06-check-out", "2:50"),
  v("v15", 15, "Günlük işler", "Hesap: ödeme, iade, ekstra, makbuz", "Folyo, tahsilat, döviz, iade ve makbuz.", "07-hesap-odeme-iade-ekstra-makbuz", "3:42"),
  v("v16", 16, "Günlük işler", "İptal ve iptal onayı", "İptal sebebi, iptaller listesi ve yönetici onayı.", "08-iptal-ve-iptal-onayi", "2:39"),
  v("v17", 17, "Günlük işler", "Yazdırma", "Onay formu, kayıt formu, fiş ve listeler.", "09-yazdirma", "2:52"),
  v("v18", 18, "Günlük işler", "Kat hizmetleri", "Temizlik durumunu telefondan güncelleyin.", "10-kat-hizmetleri", "2:59"),
  v("v19", 19, "Misafir iletişimi", "Doğum günleri ve toplu mesaj", "Misafirlerinizi özel günlerinde hatırlayın.", "11-dogum-gunleri-ve-toplu-mesaj", "3:05"),
  v("v20", 20, "Kasa ve raporlar", "Kasa ve gün sonu", "Kasa defteri, kasa teslim ve gün sonu.", "12-kasa-ve-gun-sonu", "3:39", true),
  v("v21", 21, "Kasa ve raporlar", "Raporlar", "Doluluk, gelir, oda ve kullanıcı raporları.", "13-raporlar", "3:42"),
  v("v22", 22, "Resmî bildirimler", "KBS (Jandarma / Emniyet) bildirimi", "Misafir bildiriminin otomatik gönderilmesi.", "14-kbs-jandarma-bildirimi", "2:08", true),
];

export const ORNEK_YAZILAR: Yazi[] = [
  {
    id: "kbs-nedir",
    slug: "kbs-kimlik-bildirim-sistemi-nedir",
    baslik: "KBS (Kimlik Bildirim Sistemi) nedir? Oteller ve pansiyonlar için kısa rehber",
    ozet: "Konaklama tesislerinin misafir bilgilerini emniyet ve jandarmaya bildirdiği KBS'yi, sık yapılan hataları ve bildirimi otomatik yapmanın yolunu anlattık.",
    icerik:
      "Türkiye'de otel, motel, pansiyon ve apart gibi konaklama tesisleri, misafirlerinin kimlik bilgilerini yetkili kolluk birimine bildirmek zorundadır. Bu bildirim **KBS (Kimlik Bildirim Sistemi)** üzerinden yapılır. Tesis bulunduğu yere göre polis ya da jandarma sistemine bağlıdır.\n\n## Hangi bilgiler bildirilir?\n- Misafirin adı soyadı ve kimlik ya da pasaport numarası\n- Uyruk, doğum tarihi gibi kimlik bilgileri\n- Giriş ve çıkış tarihi, kaldığı oda\n\n## En sık yapılan hatalar\n- Misafir girişi yapıldığı hâlde bildirimin unutulması\n- Çıkışların sisteme işlenmemesi\n- Yoğun sezonda kimlik bilgilerinin elle, hatalı yazılması\n\n## Bildirimi otomatik yapmak\nPortisoft'ta misafir girişi yapıldığında bildirim kendiliğinden hazırlanır ve gönderilir; çıkışlar da aynı şekilde işlenir. Kimlik okuyucu ile bilgiler kimlik kartının fotoğrafından doldurulur, yazım hatası riski azalır.\n\nProgramı kendi tesisinizde denemek için [ücretsiz deneme isteyebilirsiniz](/demo).",
    resim: "/ekran/kbs.webp",
    etiketler: ["KBS", "Mevzuat", "Otel programı"],
    yayinda: true,
    tarih: "2026-12-07T08:00:00.000Z",
    guncelleme: "2026-12-07T08:00:00.000Z",
  },
  {
    id: "pansiyon-programi-secimi",
    slug: "pansiyon-programi-secerken-dikkat-edilecekler",
    baslik: "Pansiyon ve butik otel programı seçerken dikkat edilecek 7 şey",
    ozet: "Küçük bir tesis için doğru programı seçerken bakmanız gerekenler: oda planı, telefondan kullanım, KBS, kasa, fiyat ve destek.",
    icerik:
      "Küçük bir tesiste programın işi kolaylaştırması gerekir, zorlaştırması değil. Seçim yaparken şu yedi noktaya bakmanızı öneriyoruz.\n\n## 1. Oda planı tek bakışta anlaşılıyor mu?\nResepsiyonda en çok kullanılan ekran oda planıdır. Rezervasyonları renkli şeritler hâlinde görmek, sürükleyip başka odaya taşımak zaman kazandırır.\n\n## 2. Telefondan rahat kullanılıyor mu?\nSezonda resepsiyonda olmadığınız anlar çoktur. Programın telefonda da tam çalışması gerekir.\n\n## 3. KBS bildirimi otomatik mi?\nMisafir bildirimini elle yapmak hem zaman alır hem hata riskini artırır.\n\n## 4. Kasa ve gün sonu net mi?\nHer kullanıcının aldığı ödemeyi, ödeme türüne göre ayrı ayrı görebilmelisiniz.\n\n## 5. Fiyat ve müsaitlik kolay güncelleniyor mu?\nSezon fiyatlarını toplu ve hızlı değiştirebilmek, rezervasyonda fiyatın kendiliğinden gelmesi önemlidir.\n\n## 6. Aynı kaydı iki kişi aynı anda bozabiliyor mu?\nBirden fazla kişi çalışıyorsa kayıt kilidi olmalı: biri düzenlerken diğeri değiştirememeli.\n\n## 7. Destek ve fiyat şeffaf mı?\nYıllık ücretin ne kadar artacağını ve sorun olduğunda kime ulaşacağınızı önceden bilin.\n\nPortisoft bu ihtiyaçlar düşünülerek, bir otelin içinden geliştirildi. [Özellikleri inceleyin](/ozellikler).",
    resim: "/ekran/ana-ekran.webp",
    etiketler: ["Pansiyon programı", "Rehber"],
    yayinda: true,
    tarih: "2026-12-06T08:00:00.000Z",
    guncelleme: "2026-12-06T08:00:00.000Z",
  },
  {
    id: "qr-menu-otel",
    slug: "otel-restorani-icin-qr-menu-ve-odaya-siparis",
    baslik: "Otel restoranı için QR menü: masadan ve odadan sipariş nasıl alınır?",
    ozet: "QR menü misafire hız, size personel tasarrufu sağlar. Siparişin mutfağa ve odanın hesabına kendiliğinden düşmesi için nelere dikkat etmeli?",
    icerik:
      "QR menü artık bir menü resmi değil, sipariş kanalıdır. Misafir masadaki ya da odadaki karekodu okutur, menüyü telefonunda görür ve siparişini verir.\n\n## Otelde QR menünün farkı\n- Sipariş **odanın hesabına** yazılabilmeli, çıkışta tek kalemde ödenmeli\n- Konaklayan misafir oda numarası ve telefonuyla doğrulanmalı\n- Mutfak siparişi kendi ekranında, sesli uyarıyla görmeli\n\n## Tükenen ürünler\nMutfakta biten ürün menüde hemen kapanmalı; yoksa misafir sipariş verir, sonra hayal kırıklığı yaşar.\n\n## Stok\nSatılan her ürün depodan düşerse azalan ürünler için zamanında sipariş verirsiniz.\n\nPortisoft'un restoran modülü bunların hepsini otel programının içinde yapar. [Restoran ve QR menü sayfasına göz atın](/restoran-qr-menu).",
    resim: "/ekran/pos.webp",
    etiketler: ["QR menü", "Restoran"],
    yayinda: true,
    tarih: "2026-12-05T08:00:00.000Z",
    guncelleme: "2026-12-05T08:00:00.000Z",
  },
];
