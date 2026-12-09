// Yurt Yönetim Paneli tanıtım metinleri (/yurt-programi)
// Ekran görüntüleri (public/ekran/yurt) panelin örnek verisiyle ("Örnek Yurtları Ltd.") çekilmiştir; gerçek öğrenci verisi yoktur.

import type { Ozellik } from "@/lib/urun";

export const YURT_PANEL_ADRESI = "https://yurt.portisoft.com";
export const YURT_DEMO_ADRESI = "https://yurt.portisoft.com/demo";

export const YURT_OZELLIKLER: Ozellik[] = [
  {
    ikon: "bina",
    baslik: "Odalar ve yataklar: yurdun tamamı tek ekranda",
    metin: "Her odanın yataklarını boş, rezerve, dolu ve kullanım dışı olarak görün. Öğrenciyi boş yatağa yerleştirin, oda değiştirin, girişini ve çıkışını yapın.",
    maddeler: ["Bina, kat, oda ve yatak planı", "Seçilen güne göre doluluk", "Toplu oda ve yatak ekleme", "Aynı yatağa çift yerleşim engellenir"],
    resim: "/ekran/yurt/odalar.webp",
    alt: "Yurt Yönetim Paneli odalar ve yataklar ekranı",
  },
  {
    ikon: "kimlik",
    baslik: "Öğrenci kaydı, sözleşme ve kesin kayıt",
    metin: "Ön kayıttan konaklamaya kadar öğrencinin bütün durumunu izleyin. Sözleşmeyi aylık, dönemlik veya taksitli hazırlayın; borç takvimi kendiliğinden oluşsun.",
    maddeler: ["Öğrenci listesinde yatak, açık borç, avans ve depozito", "Akademik dönem ve dönem ücretleri", "Sözleşme revizyonu ve fesih", "Eksik belge takibi"],
    resim: "/ekran/yurt/ogrenciler.webp",
    alt: "Öğrenci listesi: oda, açık borç, avans ve depozito sütunları",
  },
  {
    ikon: "kasa",
    baslik: "Tahsilat, makbuz, kasa ve banka",
    metin: "Tahsilatı alın, ödeme en eski borçtan başlayarak dağılsın, numaralı makbuzu yazdırın. Kasa ve banka hesaplarının gün sonu bakiyesini, sayımını ve mutabakatını yapın.",
    maddeler: ["Nakit, havale/EFT ve POS ile tahsilat", "Avans, depozito, iade ve mahsup", "Kasa gideri ve hesaplar arası transfer", "Kapanan mali ay değiştirilemez"],
    resim: "/ekran/yurt/kasa.webp",
    alt: "Kasa ve banka ekranı: gün başı, giriş, çıkış ve gün sonu bakiyeleri",
  },
  {
    ikon: "grafik",
    baslik: "Raporlar: kim ne kadar borçlu, ne zaman ödeyecek",
    metin: "Vade listesi, borç yaşlandırma, tahsilat, tahakkuk, depozito, doluluk ve yemek raporları hazır. Hepsini Excel'e alın ya da yazdırın.",
    maddeler: ["Vadesi geçen ve yaklaşan borçlar", "Borç yaşlandırma (1-30, 31-60, 61-90 gün)", "Gerçek Excel (.xlsx) ve PDF çıktısı", "Yurt ve döneme göre süzme"],
    resim: "/ekran/yurt/vade.webp",
    alt: "Vade listesi raporu: öğrenci, telefon, yatak ve açık tutar",
  },
  {
    ikon: "kasik",
    baslik: "Yemekhane: menü, yemek hakkı ve QR ile teslim",
    metin: "Öğün ve yemek paketlerini tanımlayın, haftalık menüyü alerjen bilgisiyle yayınlayın. Öğrenci telefonundaki QR kodu gösterir, görevli okutur; aynı öğün ikinci kez verilmez.",
    maddeler: ["Öğün, paket ve servis noktaları", "Rezervasyonlu öğün ve son saat", "60 saniyede yenilenen QR kod", "Misafir ve ilave porsiyon kaydı"],
    resim: "/ekran/yurt/yemekhane.webp",
    alt: "Yemekhane servis ekranı: hak sahibi, teslim edilen ve kalan öğrenciler",
  },
  {
    ikon: "telefon",
    baslik: "Öğrenci portalı: borç, yemek, izin ve arıza telefonda",
    metin: "Her öğrenci kendi hesabıyla girer. Kalan borcunu ve ödeme planını görür, dekont yükler, menüye bakar, izin ister, arıza bildirir, eksik belgesini yükler, duyuruları okur.",
    maddeler: ["Dekont yükleme ve onay", "İzin talebi ve arıza bildirimi", "Yemek menüsü ve QR kod", "Duyurular ve belgelerim"],
    resim: "/ekran/yurt/tel-portal.webp",
    alt: "Öğrenci portalı ana sayfası: kalan borç ve bugünün menüsü",
    tel: true,
  },
  {
    ikon: "kalkan",
    baslik: "Veli erişimi: yalnız izin verdiğiniz kadarı",
    metin: "Veliye ayrı hesap açın ve neyi göreceğini siz seçin: ödemeler, dekont gönderme, izin kayıtları, bildirimler. Reşit olmayan öğrencilerde yasal temsilci doğrulaması istenir.",
    maddeler: ["Yetki bazında veli erişimi", "Başlangıç ve bitiş tarihi", "Tek tıkla erişimi kaldırma", "Ödeme hatırlatması veliye de gider"],
    resim: "/ekran/yurt/tel-veli.webp",
    alt: "Veli portalında öğrencinin ödemeleri",
    tel: true,
  },
];

export const YURT_DIGER = [
  { ikon: "takvim", baslik: "İzinler", metin: "Öğrenci izinlerini kaydedin ve onaylayın; izindeki öğrencileri tek listede görün." },
  { ikon: "anahtar", baslik: "Bakım ve arıza", metin: "Arızayı öğrenci ya da personel bildirir, teknik görevliye atanır, sonucu öğrenci görür." },
  { ikon: "zil", baslik: "Duyurular ve bildirimler", metin: "Yurda, bir kata ya da seçtiğiniz öğrencilere duyuru; kim okudu görün." },
  { ikon: "fatura", baslik: "Belgeler", metin: "Öğrenci belgesi, kimlik, sözleşme: eksik olanlar listelenir, portaldan yüklenir." },
  { ikon: "kutu", baslik: "Aktarım merkezi", metin: "Eski programdaki öğrencileri, yataklarını, borç, avans ve depozitolarını Excel'den aktarın." },
  { ikon: "saat", baslik: "İşlem geçmişi", metin: "Kim, ne zaman, hangi kaydı neden değiştirdi; hiçbir kayıt sessizce silinmez." },
  { ikon: "kilit", baslik: "Rol ve yetkiler", metin: "İşletme sahibi, yurt müdürü, muhasebe, kayıt, resepsiyon, mutfak ve teknik görevli." },
  { ikon: "posta", baslik: "Ödeme hatırlatması", metin: "Vadesi gelen borç için öğrenciye ve veliye otomatik e-posta (isteğe bağlı)." },
  { ikon: "bulut", baslik: "Yedek ve güvenlik", metin: "Şifreli yedek, iki aşamalı giriş, her işletmenin verisi birbirinden ayrı." },
];

export const YURT_SSS = [
  { s: "Yurt Yönetim Paneli hangi yurtlar için uygun?", c: "Özel öğrenci yurtları, öğrenci evleri, pansiyon tipi yurtlar ve birden çok yurdu olan işletmeler için. Birden çok yurdu, binaları ve akademik dönemleri ayrı ayrı yönetebilirsiniz." },
  { s: "Bilgisayara kurulum gerekiyor mu?", c: "Hayır. Panel web tabanlıdır; bilgisayar, tablet ve telefondan tarayıcıyla girersiniz. Öğrenci ve veli portalı da telefonda çalışır." },
  { s: "Eski programdaki öğrencilerimi aktarabilir miyim?", c: "Evet. Aktarım merkezinde Excel şablonunu doldurursunuz; öğrenciler, yataklar, açılış borcu, avans ve depozito önce prova olarak kontrol edilir, toplamlar tutunca aktarılır." },
  { s: "Birden fazla yurdum var, tek hesapta yönetebilir miyim?", c: "Evet. Her yurdun odaları, dönemleri ve kasası ayrı tutulur; üst çubuktan yurt ve dönem seçerek özet ve listeleri süzersiniz." },
  { s: "Öğrenciler ve veliler ne görür?", c: "Öğrenci kendi borcunu, ödeme planını, menüyü, izinlerini, arıza bildirimlerini, belgelerini ve duyuruları görür. Veli yalnız sizin verdiğiniz yetkiler kadarını görür." },
  { s: "Verilerim güvende mi?", c: "Bağlantı şifrelidir, girişte iki aşamalı doğrulama (Google Authenticator vb.) kullanılır, yedekler şifreli alınır. Mali kayıtlar silinmez; düzeltme ters kayıtla yapılır ve işlem geçmişinde görünür." },
  { s: "Nasıl deneyebilirim?", c: "Deneme başvuru formunu doldurun; sizi arayıp doğruladıktan sonra deneme hesabınızın bağlantısını gönderiyoruz. İsterseniz örnek verilerle başlayıp programı hemen tanıyabilirsiniz." },
];
