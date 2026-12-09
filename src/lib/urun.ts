// Otel programının tanıtım metinleri (ürün sayfası, çözüm sayfaları, reklam sayfası ortak kullanır)

export type Ozellik = { baslik: string; metin: string; maddeler: string[]; resim: string; alt: string; tel?: boolean; ikon: string };

export const ANA_OZELLIKLER: Ozellik[] = [
  {
    ikon: "takvim",
    baslik: "Oda planı: bütün oteli tek ekranda görün",
    metin: "Rezervasyonlar renkli şeritler hâlinde odaların üzerinde durur. Bir bakışta kim nerede kalıyor, hangi oda boş, kimin bakiyesi var görürsünüz.",
    maddeler: ["Sürükle bırak ile oda değiştirme ve tarih uzatma", "Ödeme durumuna göre renkler, siz belirlersiniz", "Günlük doluluk ve fiyat satırı", "İki tıkla yeni rezervasyon"],
    resim: "/ekran/room-plan.webp",
    alt: "Portisoft oda planı ekranı: odalar ve rezervasyon şeritleri",
  },
  {
    ikon: "kalkan",
    baslik: "KBS bildirimi kendiliğinden gider",
    metin: "Misafir girişini yaptığınızda kimlik bildirimi hazırlanır ve gönderilir, çıkışta da kapatılır. Akşam elle bildirim yapma derdi biter.",
    maddeler: ["Jandarma KBS web servisi ile bağlantı", "Kimlik kartından fotoğrafla bilgi doldurma", "Gönderilmeyen bildirim için uyarı", "Turizm veri bildirimi (aylık rapor)"],
    resim: "/ekran/kbs.webp",
    alt: "Otomatik KBS bildirim ekranı",
  },
  {
    ikon: "kasa",
    baslik: "Kasa, tahsilat ve gün sonu kuruşu kuruşuna",
    metin: "Her kullanıcının hangi ödeme türüyle ne kadar tahsilat yaptığını görün. Gün sonunda kasa teslim fişini yazdırın.",
    maddeler: ["Nakit, kart, havale ve döviz ile tahsilat", "Makbuz, fatura ve iade", "Kullanıcı ve ödeme türüne göre rapor", "Silme işlemleri şifreli ve kayıtlı"],
    resim: "/ekran/kasa.webp",
    alt: "Kasa ve tahsilat ekranı",
  },
  {
    ikon: "etiket",
    baslik: "Fiyat ve müsaitlik: sezon fiyatları dakikalar içinde",
    metin: "Oda tipine ve tarihe göre fiyatları toplu güncelleyin. Rezervasyonda fiyat kendiliğinden gelir; en az konaklama gibi kısıtlamalar da tanımlanır.",
    maddeler: ["Hızlı toplu fiyat güncelleme", "Oda başı veya kişi başı fiyat", "Kahvaltılı / yalnız oda seçenekleri", "Kısıtlamalar ve özel günler"],
    resim: "/ekran/fiyat.webp",
    alt: "Fiyat ve müsaitlik takvimi",
  },
  {
    ikon: "telefon",
    baslik: "Telefondan da tam çalışır",
    metin: "Sahilde, yolda ya da evde olun: rezervasyon girin, kasaya bakın, oda planını görün. Program telefona uygulama gibi kurulur.",
    maddeler: ["Telefon, tablet ve bilgisayarda aynı program", "Ana ekrana kurulabilir", "Kat hizmetleri için ayrı telefon ekranı", "Gece modu"],
    resim: "/ekran/tel-room-plan.webp",
    alt: "Telefonda oda planı",
    tel: true,
  },
  {
    ikon: "hedef",
    baslik: "İşletme özeti: patron ekranı cebinizde",
    metin: "Otelden uzakta olsanız da bugünün cirosunu, kasadaki nakdi, doluluğu ve restoran satışını tek ekranda görün. İsterseniz her akşam özet bildirimi telefonunuza gelsin.",
    maddeler: ["Şu an otelde kaç misafir var, kaç oda boş", "Nakit, kart ve havale ayrı ayrı", "Aylık ve yıllık grafikler", "Günlük özet bildirimi"],
    resim: "/ekran/isletme-ozeti.webp",
    alt: "Telefonda işletme özeti ekranı: ciro, kasa ve doluluk",
    tel: true,
  },
  {
    ikon: "grafik",
    baslik: "Raporlar: doluluk, gelir, oda ve kullanıcı performansı",
    metin: "Ön büro ve kasa raporlarının hepsi hazır. Geçen yılla karşılaştırın, hangi odanın ne kazandırdığını görün, hepsini yazdırın.",
    maddeler: ["Doluluk ve ortalama oda fiyatı", "Geçen yıl karşılaştırması", "Oda performansı", "Kullanıcı bazında satış ve tahsilat"],
    resim: "/ekran/rapor-doluluk.webp",
    alt: "Doluluk raporu",
  },
];

export const DIGER_OZELLIKLER = [
  { ikon: "qr", baslik: "QR menüden sipariş", metin: "Misafir masadaki QR kodu okutur, sipariş ekranınıza ve odasının hesabına düşer." },
  { ikon: "menu", baslik: "Restoran ve stok", metin: "Adisyon, odaya yazma, depo ve kritik stok uyarısı." },
  { ikon: "supurge", baslik: "Kat hizmetleri", metin: "Temizlenecek odalar telefondan işaretlenir, resepsiyon anında görür." },
  { ikon: "kimlik", baslik: "Kimlik okuyucu", metin: "Kimlik kartının fotoğrafını çekin, misafir bilgileri kendiliğinden dolsun." },
  { ikon: "mesaj", baslik: "WhatsApp ve online ön kayıt", metin: "Misafire bağlantı gönderin, bilgilerini gelmeden önce kendisi doldursun." },
  { ikon: "zil", baslik: "Bildirimler ve hatırlatmalar", metin: "Opsiyonu dolan rezervasyon, doğum günü, gelmeyen misafir için uyarı." },
  { ikon: "kilit", baslik: "Kayıt kilidi ve yetkiler", metin: "Biri düzenlerken diğeri değiştiremez. Her kullanıcıya ayrı yetki." },
  { ikon: "kalkan", baslik: "İki aşamalı doğrulama", metin: "Giriş kilidi, güvenlik günlüğü ve isteğe bağlı doğrulama kodu." },
  { ikon: "fatura", baslik: "Fatura ve makbuz", metin: "Konaklama vergisi dahil fatura çıktısı ve numaralı tahsilat makbuzu." },
  { ikon: "posta", baslik: "Satış kanalı e-postaları", metin: "Online kanallardan gelen rezervasyon e-postaları kendiliğinden işlenir." },
  { ikon: "dunya", baslik: "Türkçe ve İngilizce", metin: "Yabancı personel için program İngilizce de kullanılabilir." },
  { ikon: "bulut", baslik: "Yedek ve güncelleme bizde", metin: "Verileriniz düzenli yedeklenir, yeni özellikler ek ücret olmadan gelir." },
];

export const SSS = [
  { s: "Programı kurmak için bilgisayara bir şey yüklemem gerekiyor mu?", c: "Hayır. Portisoft web tabanlıdır; internet tarayıcısından girersiniz. İsterseniz telefonunuza ve bilgisayarınıza uygulama gibi kurabilirsiniz." },
  { s: "KBS bildirimi gerçekten otomatik mi?", c: "Evet. Tesisinizin KBS bilgilerini bir kez tanımlarsınız; misafir girişi ve çıkışı yapıldıkça bildirimler program tarafından gönderilir. Gönderilemeyen bir bildirim olursa ekranda uyarı görürsünüz." },
  { s: "Kaç kullanıcı aynı anda çalışabilir?", c: "Paketlerde kullanıcı sınırı yoktur. Resepsiyon, sahip ve kat görevlisi aynı anda farklı cihazlardan çalışabilir. Aynı kaydı iki kişinin aynı anda bozmaması için kayıt kilidi vardır." },
  { s: "Eski programımdaki rezervasyonları aktarabilir miyim?", c: "Evet. Gelecek tarihli rezervasyonlarınızı CSV / Excel dosyasıyla toplu olarak aktarabilirsiniz; aktarım sırasında size yardımcı oluyoruz." },
  { s: "İnternet kesilirse ne olur?", c: "Veriler güvenli sunucularda tutulduğu için cihazınıza bir şey olsa da kaybolmaz. İnternet kesildiğinde telefonunuzun mobil verisiyle çalışmaya devam edebilirsiniz." },
  { s: "Verilerim güvende mi?", c: "Bağlantılar şifrelidir, veriler düzenli olarak yedeklenir. Hatalı girişlerde hesap kilitlenir, isteğe bağlı iki aşamalı doğrulama ve tüm işlemlerin kaydı tutulur." },
  { s: "Denemek için ücret ödemem gerekir mi?", c: "Hayır. Demo talebi bırakın, sizi arayıp programı kendi odalarınızla birlikte gösterelim ve deneme hesabı açalım." },
];

export const RESTORAN_OZELLIKLER: Ozellik[] = [
  {
    ikon: "qr",
    baslik: "QR menüden sipariş: masadan da odadan da",
    metin: "Misafir masadaki ya da odadaki karekodu okutur, menünüzü fotoğraflı ve kategorili görür, siparişini telefonundan verir. Sipariş ekranınıza sesli uyarıyla düşer.",
    maddeler: ["Masa ve oda için ayrı karekod kartları", "Matbaaya hazır baskı dosyası", "Konaklayan misafir için oda numarası doğrulaması", "Tükenen ürün menüde kendiliğinden kapanır"],
    resim: "/ekran/qr-menu.webp",
    alt: "Telefonda QR menü",
    tel: true,
  },
  {
    ikon: "kasa",
    baslik: "Adisyon ve POS: hesabı odaya yazın",
    metin: "Masaları tek ekranda görün, adisyonu açın, kalemleri ekleyin. Konaklayan misafirin hesabını tek dokunuşla odasına aktarın; çıkışta hepsi tek hesapta ödenir.",
    maddeler: ["Hesap bölme ve karma ödeme", "Odaya aktarma, ikram ve indirim", "Restoran gün sonu ve raporu", "Masa rezervasyonu ve doluluk çizelgesi"],
    resim: "/ekran/pos.webp",
    alt: "Restoran adisyon ekranı",
  },
  {
    ikon: "zil",
    baslik: "Mutfak ekranı: aşçının telefonunda",
    metin: "Siparişler mutfaktaki telefona ya da tablete sesli uyarıyla gelir. Aşçı hazırlanıyor, hazır diye işaretler; bekleyen siparişin süresi görünür.",
    maddeler: ["Sesli ve titreşimli uyarı", "Ekran kapalıyken bildirim", "Tükendi / yeniden satışta işaretleme", "İşletme sahibine anında haber"],
    resim: "/ekran/mutfak.webp",
    alt: "Telefonda mutfak sipariş ekranı",
    tel: true,
  },
  {
    ikon: "kutu",
    baslik: "Depo ve stok: biten ürün sürpriz olmasın",
    metin: "Her satış reçetesine göre depodan düşer. Azalan ürün sarı, biten ürün kırmızı uyarı verir; tek tıkla tedarikçi bazında sipariş listesi çıkar.",
    maddeler: ["Satışta otomatik stok düşümü", "İki kademeli kritik stok uyarısı", "Sipariş listesi ve stok sayımı", "Gelen e-faturadan stok girişi (ek modül)"],
    resim: "/ekran/depo.webp",
    alt: "Depo ve stok ekranı",
  },
];

export const RESTORAN_SSS = [
  { s: "Restoran modülünü otel programı olmadan kullanabilir miyim?", c: "Evet. Otelsiz restoran, kafe ve barlar için aynı program tek başına da kurulur; ayrıntılar Restoran programı sayfamızda. Otel restoranında ise otel programıyla birlikte en çok faydayı sağlar, çünkü hesaplar doğrudan odaya yazılır." },
  { s: "QR menü için misafirin uygulama indirmesi gerekir mi?", c: "Hayır. Misafir telefonunun kamerasıyla karekodu okutur, menü tarayıcıda açılır." },
  { s: "Menümü tek tek mi gireceğim?", c: "Hayır. Menünüzü yapıştırarak toplu yükleyebilir, hazır örnek menüden başlayabilir ya da web sitenizdeki menüyle eşitleyebilirsiniz." },
  { s: "Yazar kasa (ÖKC) bağlantısı var mı?", c: "Şu an adisyon ve raporlar program içindedir; yazar kasa entegrasyonu için ihtiyacınızı bize yazın." },
];

export type Cozum = { slug: string; baslik: string; h1: string; aciklama: string; giris: string; maddeler: { b: string; m: string }[]; resim: string };

// Arama motorunda farklı aramalara karşılık gelen çözüm sayfaları (her biri ayrı, özgün içerikli)
export const COZUMLER: Cozum[] = [
  {
    slug: "pansiyon-programi",
    baslik: "Pansiyon Programı",
    h1: "Pansiyonlar için sade ve kolay pansiyon programı",
    aciklama: "Pansiyonlar için web tabanlı pansiyon programı: oda planı, rezervasyon, otomatik KBS bildirimi, kasa ve raporlar. Telefondan kullanılır, kurulum gerektirmez.",
    giris: "Pansiyonda çoğu zaman resepsiyon, kasa ve misafir ilişkileri aynı kişidedir. Programın da o kadar sade olması gerekir: bir ekranda odaları görün, rezervasyonu iki tıkla girin, kimlik bildirimini unutun.",
    maddeler: [
      { b: "Bir ekranda tüm odalar", m: "Oda planında hangi odanın dolu, hangisinin boş olduğunu ve kimin ödemesinin kaldığını renklerden anlarsınız." },
      { b: "Otomatik KBS", m: "Misafir girişini yaptığınızda bildirim kendiliğinden gider. Akşamları ayrıca uğraşmazsınız." },
      { b: "Telefonda tam program", m: "Pansiyon sahibi çoğu zaman resepsiyonda değildir. Telefondan rezervasyon girin, kasaya bakın." },
      { b: "Uygun fiyat", m: "Oda sayınıza göre paket seçersiniz; küçük pansiyon büyük otel kadar ödemez." },
    ],
    resim: "/ekran/ana-ekran.webp",
  },
  {
    slug: "butik-otel-programi",
    baslik: "Butik Otel Programı",
    h1: "Butik oteller için modern otel yönetim programı",
    aciklama: "Butik oteller için oda planı, rezervasyon, fiyat ve müsaitlik, kasa, restoran, QR menü ve raporlar tek programda. Web tabanlı, telefondan kullanılabilir.",
    giris: "Butik otelde misafir deneyimi her şeydir. Portisoft; rezervasyondan restorana, kat hizmetlerinden gün sonuna kadar işleri tek yerde toplar, size misafirle ilgilenecek zaman bırakır.",
    maddeler: [
      { b: "Fiyat ve müsaitlik", m: "Sezon fiyatlarını toplu güncelleyin; kısıtlama ve özel günler tanımlayın." },
      { b: "Restoran ve QR menü", m: "Misafir siparişi QR menüden verir, adisyon odasının hesabına yazılır." },
      { b: "Tekrar gelen misafir", m: "Daha önce kalmış misafiri program tanır, notlarını ve tercihlerini gösterir." },
      { b: "Kat hizmetleri", m: "Temizlik durumu telefondan güncellenir, resepsiyon anında görür." },
    ],
    resim: "/ekran/pos.webp",
  },
  {
    slug: "motel-programi",
    baslik: "Motel Programı",
    h1: "Moteller için hızlı ve kolay motel programı",
    aciklama: "Moteller için web tabanlı motel programı: gün içinde hızlı giriş-çıkış, kapıdan gelen misafir (walk-in), otomatik KBS, kasa ve gün sonu. Telefondan da kullanılır.",
    giris: "Motelde misafir çoğu zaman haber vermeden kapıdan gelir. Boş odayı hemen görmek, girişi bir dakikada yapmak ve kimlik bildirimini unutmamak gerekir. Portisoft bir motelin içinde, tam da bu tempo için geliştirildi.",
    maddeler: [
      { b: "Kapıdan gelen misafir", m: "Boş odayı oda planında görün, girişi tek ekranda tamamlayın." },
      { b: "Kimlik okuma", m: "Kimliğin fotoğrafını çekin, bilgiler forma dolsun, KBS kendiliğinden gitsin." },
      { b: "Kasa ve gün sonu", m: "Vardiya değişiminde kasa teslim fişini yazdırın, kim ne kadar aldı görün." },
      { b: "Kat hizmetleri", m: "Temizlenen oda telefondan işaretlenir, resepsiyon hemen satar." },
    ],
    resim: "/ekran/room-plan.webp",
  },
  {
    slug: "kbs-bildirim-programi",
    baslik: "KBS Bildirim Programı",
    h1: "Otomatik KBS bildirimi yapan otel programı",
    aciklama: "Kimlik Bildirim Sistemi (KBS) bildirimini otomatik yapan otel ve pansiyon programı. Misafir girişi ve çıkışı yapıldıkça bildirim kendiliğinden gönderilir.",
    giris: "Konaklama tesisleri misafirlerinin kimlik bilgilerini KBS üzerinden bildirmek zorundadır. Bunu her gün elle yapmak hem zaman alır hem de unutulma riski taşır. Portisoft bu işi sizin yerinize yapar.",
    maddeler: [
      { b: "Girişte otomatik bildirim", m: "Misafir girişini kaydettiğiniz anda bildirim hazırlanır ve gönderilir." },
      { b: "Çıkışta otomatik kapanış", m: "Çıkış yapan misafirin bildirimi de program tarafından işlenir." },
      { b: "Hata ve eksik uyarısı", m: "Gönderilemeyen ya da eksik bilgili bir kayıt olursa ekranda uyarı görürsünüz." },
      { b: "Kimlikten bilgi doldurma", m: "Kimlik kartının fotoğrafından ad, numara ve doğum tarihi kendiliğinden doldurulur." },
    ],
    resim: "/ekran/kbs.webp",
  },
  {
    slug: "otel-rezervasyon-programi",
    baslik: "Otel Rezervasyon Programı",
    h1: "Otel rezervasyon programı: oda planı, opsiyon, kapora ve hatırlatmalar",
    aciklama: "Otel ve pansiyonlar için rezervasyon programı. Sürükle bırak oda planı, opsiyon ve kapora takibi, boş oda bulma, oda değişimli konaklama önerisi.",
    giris: "Telefonla gelen rezervasyonu saniyeler içinde girmek, uygun odayı hemen bulmak ve kaporası gelmeyeni kaçırmamak... Portisoft'un rezervasyon ekranları bunun için tasarlandı.",
    maddeler: [
      { b: "Boş oda bul", m: "Tarih ve kişi sayısını yazın, uygun odalar fiyatıyla listelensin." },
      { b: "Oda değişimli konaklama", m: "Tek oda yetmiyorsa program iki odada kalma önerisi çıkarır." },
      { b: "Opsiyon ve kapora takibi", m: "Opsiyon süresi dolan rezervasyonlar için ana ekranda uyarı." },
      { b: "Satış kanalları", m: "Online kanallardan gelen rezervasyon e-postaları sisteme kendiliğinden işlenir." },
    ],
    resim: "/ekran/bos-oda-oneri.webp",
  },
];

// Otelsiz restoran, kafe ve barlar için restoran programı (/restoran-programi).
// Aynı restoran modülü, tek başına kurulduğunda.
export const RESTORAN_PROGRAMI_OZELLIKLER: Ozellik[] = [
  {
    ikon: "kasa",
    baslik: "Adisyon ve masa planı: salonu tek ekranda görün",
    metin: "Bütün masaları bölüm bölüm tek ekranda görün; dolu masa, açık hesap ve bekleyen sipariş renklerden anlaşılır. Adisyonu açın, kalemleri ekleyin, hesabı nakit, kart ya da havaleyle kapatın.",
    maddeler: ["Salon, bahçe, teras gibi bölümler", "Masasız adisyon: paket ve gel-al", "Hesap bölme, karma ödeme, ikram ve indirim", "Masa rezervasyonu ve günün rezervasyonları"],
    resim: "/ekran/pos.webp",
    alt: "Restoran masa ve adisyon ekranı",
  },
  {
    ikon: "qr",
    baslik: "QR menü: misafir masadan sipariş versin",
    metin: "Her masanın kendi karekodu olur. Misafir telefonuyla okutur, uygulama indirmeden fotoğraflı menünüzü görür ve siparişini gönderir. Sipariş ekranınıza sesli uyarıyla düşer, onaylayınca masanın adisyonuna eklenir.",
    maddeler: ["Masa başına karekod, matbaaya hazır baskı", "Türkçe ve İngilizce menü", "Tükenen ürün menüde kendiliğinden kapanır", "Fiyatlar her zaman sunucudan, misafir değiştiremez"],
    resim: "/ekran/qr-menu.webp",
    alt: "Telefonda QR menü",
    tel: true,
  },
  {
    ikon: "zil",
    baslik: "Mutfak ekranı: sipariş kâğıtsız mutfağa",
    metin: "Siparişler mutfaktaki telefona ya da tablete sesli uyarıyla gelir. Aşçı hazırlanıyor, hazır diye işaretler; servis ekibi hangi masanın hazır olduğunu anında görür.",
    maddeler: ["Sesli ve titreşimli uyarı", "Bekleyen siparişin süresi görünür", "Tükendi / yeniden satışta işaretleme", "İşletme sahibine anında haber"],
    resim: "/ekran/mutfak.webp",
    alt: "Telefonda mutfak sipariş ekranı",
    tel: true,
  },
  {
    ikon: "kutu",
    baslik: "Depo ve stok: biten ürün sürpriz olmasın",
    metin: "Her satış reçetesine göre depodan düşer. Azalan ürün sarı, biten ürün kırmızı uyarı verir; tek tıkla tedarikçi bazında sipariş listesi çıkar.",
    maddeler: ["Satışta otomatik stok düşümü", "İki kademeli kritik stok uyarısı", "Sipariş listesi ve stok sayımı", "Gelen e-faturadan stok girişi (ek modül)"],
    resim: "/ekran/depo.webp",
    alt: "Depo ve stok ekranı",
  },
];

export const RESTORAN_PROGRAMI_SSS = [
  { s: "Otel programı olmadan kullanabilir miyim?", c: "Evet. Restoran programı tek başına kurulur; masalar, adisyon, QR menü, mutfak ekranı ve stok için otel programına ihtiyacınız yok. Otel restoranıysanız aynı program otel programıyla birlikte çalışır ve hesap odaya yazılır." },
  { s: "Kurulum gerekir mi?", c: "Hayır. Program web tabanlıdır; bilgisayar, tablet ve telefondan tarayıcıyla açılır, telefona uygulama olarak da kurulur." },
  { s: "QR menü için misafirin uygulama indirmesi gerekir mi?", c: "Hayır. Misafir telefonunun kamerasıyla karekodu okutur, menü tarayıcıda açılır." },
  { s: "Menümü tek tek mi gireceğim?", c: "Hayır. Menünüzü yapıştırarak toplu yükleyebilir, hazır örnek menüden başlayabilir ya da web sitenizdeki menüyle eşitleyebilirsiniz." },
  { s: "Yazar kasa (ÖKC) bağlantısı var mı?", c: "Şu an adisyon ve raporlar program içindedir; yazar kasa entegrasyonu için ihtiyacınızı bize yazın." },
  { s: "Fiyatı ne kadar?", c: "İşletmenizin büyüklüğüne ve kullanacağınız ekranlara göre teklif hazırlıyoruz. Bizi arayın ya da iletişim formunu doldurun." },
];
