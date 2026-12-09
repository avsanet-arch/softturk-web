/*
 * Eğitim videolarının ayrı sayfalarında (/videolar/<adres>) gösterilen anlatım metinleri.
 * Anahtar: video dosyasının adı (numara öneki olmadan), ör. "02-yeni-rezervasyon" -> "yeni-rezervasyon".
 * Yönetim › Videolar'da "Sayfa metni" doldurulursa buradaki metin yerine o kullanılır.
 * Metin biçimi: ## başlık, ### alt başlık, - madde, 1. numaralı adım, **kalın**, [bağlantı](/adres)
 */
export type VideoMetni = {
  seoBaslik: string; // <title> ve Google başlığı
  ozet: string; // meta açıklama (150-160 karakter)
  metin: string;
  sss: { s: string; c: string }[];
  ilgili?: { ad: string; yol: string }[];
  anahtar?: string[];
};

export const VIDEO_METINLERI: Record<string, VideoMetni> = {
  "giris-ve-ekran-tanitimi": {
    seoBaslik: "Otel Programı Ekran Tanıtımı: Portisoft'a İlk Giriş",
    ozet: "Portisoft otel programına ilk girişte ne görürsünüz? Ana ekran kutuları, sol menü, bildirim zili, gece modu ve telefondan kullanım bu videoda.",
    metin: `Portisoft'u ilk kez açan bir otelcinin aklına gelen soru şudur: "Nereden başlayacağım?" Bu video programın ekranını baştan sona tanıtır. Video bittiğinde hangi bilginin nerede durduğunu bilir, günlük işlerinize hemen başlayabilirsiniz.

## Bu videoda neler var
- Programa giriş ve ilk açılan **ana ekran**
- Bugün giriş yapacaklar, çıkış yapacaklar, konaklayanlar ve doluluk kutuları
- Önümüzdeki 14 günün doluluk grafiği ve **günlük rutinler** listesi
- Sol menünün bölümleri: Önbüro, Satış ve kasa, Restoran, Tanımlamalar
- Bildirim zili, gece modu, dil seçimi (Türkçe / İngilizce)
- Aynı ekranın telefonda nasıl göründüğü

## Adım adım
1. Tarayıcıdan programın adresine girin, kullanıcı adınız ve şifrenizle oturum açın.
2. Ana ekrandaki kutulara bakın: her kutu tıklanınca ilgili listeyi açar.
3. "Günlük rutinler" bölümünde bugün yapılması gereken işleri (giriş yapmayanlar, opsiyonu yaklaşanlar, muhasebeleşecek rezervasyonlar) görün.
4. Sol menüden Room Plan, rezervasyon, kasa ve rapor ekranlarına geçin.
5. Sağ üstteki zilden yeni web rezervasyonlarını, QR menü siparişlerini ve uyarıları takip edin.

## İpuçları
- Program web tabanlıdır, kurulum gerektirmez. Telefonda "Ana ekrana ekle" derseniz uygulama gibi açılır.
- Gece vardiyasında gözü yormamak için gece modunu açabilirsiniz.
- Her kullanıcı yalnız yetkisi olan menüleri görür; personeliniz kafası karışmadan çalışır.`,
    sss: [
      { s: "Portisoft'u kullanmak için bilgisayara program kurmak gerekir mi?", c: "Hayır. Portisoft web tabanlıdır; Chrome, Edge, Safari gibi bir tarayıcıdan bilgisayar, tablet ve telefonda çalışır." },
      { s: "Ana ekrandaki rakamlar ne zaman güncellenir?", c: "Her rezervasyon, giriş, çıkış ve ödeme anında işlenir; ekranı yenilediğinizde son durumu görürsünüz." },
    ],
    ilgili: [{ ad: "Tüm özellikler", yol: "/ozellikler" }],
    anahtar: ["otel programı", "otel yönetim programı", "ekran tanıtımı"],
  },

  "oda-tipleri-ve-odalar": {
    seoBaslik: "Otel Programında Oda Tipleri ve Odaları Tanımlama",
    ozet: "Oda tiplerini (standart, aile, deniz manzaralı) ve odaları Portisoft'a nasıl eklersiniz? Kapasite, kat, sıra ve dosyadan toplu oda ekleme adım adım.",
    metin: `Doğru bir oda planının temeli, oda tiplerinin ve odaların doğru tanımlanmasıdır. Bu videoda Portisoft'a oteliniz için oda tiplerini ve odaları nasıl gireceğinizi gösteriyoruz. Odası çok olan tesisler için dosyadan toplu ekleme de var.

## Bu videoda neler var
- Oda tipi ekleme: ad, kısa kod, kapasite (yetişkin + çocuk)
- Oda ekleme: oda numarası, oda tipi, kat ve sıralama
- Kullanılmayan odayı pasif yapma
- Excel / CSV dosyasından veya kopyala-yapıştır ile **toplu oda ekleme**
- Room Plan'da odaların sırası ve gruplanması

## Adım adım
1. Tanımlamalar › Oda tipleri ekranında "Yeni oda tipi" ile tiplerinizi oluşturun.
2. Her tipin kapasitesini girin; rezervasyon ekranı kişi sayısını bu kapasiteye göre denetler.
3. Tanımlamalar › Odalar ekranında odaları tek tek ekleyin ya da "Dosyadan ekle" ile listenizi yükleyin.
4. Odaların sırasını ayarlayın; Room Plan aynı sırayla gösterir.
5. Room Plan'ı açıp odaların doğru gruplandığını kontrol edin.

## İpuçları
- Oda numarasını otelde kapıda yazdığı gibi girin (101, A-12, Bungalov 3). Personel aradığını hemen bulur.
- Aynı fiyatı alan odaları aynı oda tipinde toplayın; fiyat girişi kolaylaşır.`,
    sss: [
      { s: "Odalarımı Excel'den aktarabilir miyim?", c: "Evet. Oda numarası ve oda tipi sütunları olan bir Excel / CSV dosyasını yükleyebilir ya da listeyi doğrudan yapıştırabilirsiniz." },
      { s: "Oda tipi sonradan değiştirilebilir mi?", c: "Evet. Odanın tipini değiştirdiğinizde geçmiş rezervasyonlar bozulmaz, yeni fiyatlar yeni tipe göre gelir." },
    ],
    ilgili: [{ ad: "Oda planı ve rezervasyon özellikleri", yol: "/ozellikler" }],
    anahtar: ["oda tipi tanımlama", "otel oda listesi", "pansiyon programı"],
  },

  "fiyatlar": {
    seoBaslik: "Otel Fiyat ve Müsaitlik Yönetimi: Hızlı Fiyat, Hafta Sonu, Özel Gün",
    ozet: "Portisoft'ta oda fiyatlarını toplu ve hızlı güncelleyin: genel fiyat, Cuma-Cumartesi fiyatı, bayram ve özel gün fiyatları, minimum konaklama kısıtları.",
    metin: `Sezon boyunca fiyat değiştirmek otelcinin en sık yaptığı işlerden biridir. Portisoft'ta fiyatları gün gün tek tek yazmanız gerekmez. Bir tarih aralığı seçip genel fiyatı, hafta sonu fiyatını ve özel gün fiyatını tek seferde girersiniz. Rezervasyon ekranı bu fiyatı kendiliğinden getirir.

## Bu videoda neler var
- Fiyat ve müsaitlik takvimi: oda tipi ve gün bazında fiyat
- **Hızlı fiyat**: tarih aralığına tek seferde fiyat
- Cuma ve Cumartesi için ayrı fiyat
- Bayramlar, yılbaşı, Sevgililer Günü gibi **özel günlerin** takvimden otomatik işaretlenmesi
- Oda kahvaltı / yarım pansiyon gibi pansiyon tipine göre fiyat
- Minimum gece ve satışa kapatma kısıtları

## Adım adım
1. Satış ve kasa › Fiyat ve müsaitlik ekranını açın.
2. "Hızlı fiyat" düğmesiyle tarih aralığını ve oda tiplerini seçin.
3. Genel fiyatı, Cuma / Cumartesi fiyatını ve özel gün fiyatını yazın.
4. Kaydedin; takvimde yeni fiyatlar renkli olarak görünür.
5. Gerekirse tek bir günün fiyatını hücreye tıklayarak düzeltin.

## İpuçları
- Fiyatlar KDV dahil girilir; faturada KDV ve konaklama vergisi ayrıca hesaplanır.
- Yeni rezervasyon açtığınızda fiyat elle yazılmaz, bu tablodan otomatik gelir. Yanlış fiyat verme riski azalır.`,
    sss: [
      { s: "Bayram tarihlerini her yıl ben mi gireceğim?", c: "Hayır. Ramazan ve Kurban Bayramı, yılbaşı ve 14 Şubat gibi özel günler takvimden otomatik gelir; dilediğinizi kaldırabilirsiniz." },
      { s: "Aynı gün için farklı pansiyon tiplerine farklı fiyat verebilir miyim?", c: "Evet. Oda kahvaltı, yarım pansiyon gibi her pansiyon tipi için ayrı fiyat tanımlanabilir." },
    ],
    ilgili: [{ ad: "Fiyatlar ve paketler", yol: "/fiyatlar" }],
    anahtar: ["otel fiyat yönetimi", "fiyat ve müsaitlik", "hafta sonu fiyatı"],
  },

  "satis-kanallari": {
    seoBaslik: "Otel Satış Kanalları ve Komisyon Oranları Nasıl Tanımlanır?",
    ozet: "Telefon, walk-in, web sitesi, acenta ve online kanalları Portisoft'ta tanımlayın; komisyon oranlarıyla hangi kanalın ne kazandırdığını raporlarda görün.",
    metin: `Rezervasyonlarınız telefondan, kapıdan, web sitenizden, acentalardan ve online satış sitelerinden geliyor. Hangi kanalın ne kadar kazandırdığını bilmek için her rezervasyonun kanalı kaydedilmelidir. Bu videoda satış kanallarını ve komisyon oranlarını tanımlıyoruz.

## Bu videoda neler var
- Hazır kanallar: Telefon, Walk-in (W), Web sitesi, Acenta
- Online kanal ekleme ve **komisyon oranı** girme
- Kanal renkleri ve Room Plan'da kanal kısaltması
- Rezervasyonda kanal seçimi ve kanal rezervasyon numarası
- Raporlarda kanal bazında gelir

## Adım adım
1. Tanımlamalar › Satış kanalları ekranını açın.
2. "Yeni kanal" ile kanalın adını, kısaltmasını ve komisyon yüzdesini girin.
3. Rezervasyon girerken kanal listesinden seçin; komisyon tutarı kendiliğinden hesaplanır.
4. Raporlar › Önbüro altında kanal bazında doluluk ve geliri inceleyin.

## İpuçları
- Kapıdan gelen misafir için "W" (walk-in) kanalını kullanın; Room Plan'da hemen ayırt edilir.
- Komisyonlu kanallardan gelen gelirle doğrudan satışı karşılaştırıp kendi web sitenize yönlendirme kararını veriye göre verin.`,
    sss: [
      { s: "Online kanallardan gelen rezervasyonlar otomatik düşer mi?", c: "Kanal yöneticisi ve kanal e-postaları ek modülleriyle online rezervasyonlar programa otomatik aktarılabilir. Modül olmadan elle girilir." },
    ],
    ilgili: [{ ad: "Ek modüller", yol: "/ek-moduller" }],
    anahtar: ["satış kanalı", "komisyon oranı", "otel rezervasyon kanalı"],
  },

  "kullanicilar-ve-yetkiler": {
    seoBaslik: "Otel Programında Personel Kullanıcıları ve Yetkileri",
    ozet: "Resepsiyon, kat hizmetleri, restoran ve muhasebe personeline ayrı kullanıcı açın; her kişiye yalnız gereken ekranların yetkisini verin. İki aşamalı doğrulama dahil.",
    metin: `Otelde herkes her ekranı görmemeli. Resepsiyonist kasa raporunu, garson fiyat tablosunu değiştirmemeli. Portisoft'ta her personel için ayrı kullanıcı açıp bölüm bölüm yetki verirsiniz. Kim ne yaptıysa işlem geçmişine adıyla yazılır.

## Bu videoda neler var
- Yeni kullanıcı açma: ad, e-posta, şifre
- Hazır yetki modelleri: Resepsiyon, Kat hizmetleri, Restoran, Mutfak
- Bölüm bazında yetki: ödeme alma, iptal, fiyat değiştirme, raporlar
- Kullanıcıyı pasif yapma ve kilitlenen hesabın kilidini açma
- **İki aşamalı doğrulama** (Google Authenticator) ile güvenli giriş

## Adım adım
1. Tanımlamalar › Kullanıcılar ekranında "Yeni kullanıcı" deyin.
2. Hazır modellerden birini seçin ya da yetkileri tek tek işaretleyin.
3. Kullanıcının e-posta adresini girin; şifresini unutursa kendisi sıfırlayabilir.
4. Kaydedin ve personelinizin kendi kullanıcısıyla giriş yaptığını kontrol edin.

## İpuçları
- Ortak şifre kullanmayın. Her işlem kullanıcı adıyla kaydedildiği için sorumluluk netleşir.
- İşten ayrılan personelin kullanıcısını silmek yerine pasif yapın; geçmiş kayıtlarda adı görünmeye devam eder.`,
    sss: [
      { s: "Bir personelin ödeme almasını ama iptal yapmamasını sağlayabilir miyim?", c: "Evet. Ödeme alma, iptal, kayıt silme gibi yetkiler ayrı ayrı verilir. İptaller isterseniz yönetici onayına düşer." },
      { s: "Kaç kullanıcı açabilirim?", c: "Paketinize göre değişir; küçük tesisler için hazırlanan paketlerde birden fazla kullanıcı vardır." },
    ],
    ilgili: [{ ad: "Güvenlik ve tüm özellikler", yol: "/ozellikler" }],
    anahtar: ["kullanıcı yetkileri", "personel yetkisi", "iki aşamalı doğrulama"],
  },

  "yeni-rezervasyon": {
    seoBaslik: "Otel Programında Yeni Rezervasyon Nasıl Girilir?",
    ozet: "Telefonla gelen rezervasyonu Portisoft'ta saniyeler içinde girin: tarih, oda, kişi sayısı, otomatik fiyat, kapora ve onay formu. Adım adım video anlatım.",
    metin: `Telefon çaldı, misafir üç gece için oda istiyor. Portisoft'ta bu rezervasyonu girmek bir dakikadan kısa sürer. Tarihleri seçersiniz, uygun odalar listelenir, fiyat fiyat tablosundan kendiliğinden gelir. Kaporayı alıp onay formunu WhatsApp'tan gönderirsiniz.

## Bu videoda neler var
- Room Plan'dan veya "Yeni rezervasyon" düğmesinden rezervasyon açma
- Giriş-çıkış tarihi, gece sayısı ve otele özel giriş-çıkış saatleri
- Uygun oda seçimi ve **en uygun boş oda önerisi**
- Fiyat tipi, pansiyon tipi ve **otomatik gelen gece ücreti**
- Misafir adı, telefonu, kanal ve not
- Kapora / ön ödeme alma, opsiyon tarihi
- Aynı telefonla daha önce gelmiş misafir uyarısı

## Adım adım
1. Room Plan'da boş bir hücreye tıklayın ya da "Yeni rezervasyon" düğmesine basın.
2. Giriş ve çıkış tarihlerini seçin; gece sayısı kendiliğinden hesaplanır.
3. Oda tipini ve odayı seçin; yetişkin ve çocuk sayısını girin.
4. Fiyatın tablodan geldiğini kontrol edin, gerekiyorsa indirim uygulayın.
5. Misafirin adını, soyadını ve telefonunu yazın, kanalı seçin.
6. Kapora aldıysanız "Ödeme al" ile kaydedin.
7. Rezervasyonu kaydedin ve onay formunu yazdırın ya da gönderin.

## İpuçları
- Kesinleşmemiş rezervasyonlarda opsiyon tarihi verin; süre yaklaşınca program sizi uyarır.
- Daha önce konaklamış misafirin telefonunu yazdığınızda program "tekrar gelen misafir" diye haber verir.`,
    sss: [
      { s: "Aynı odaya aynı tarihte iki rezervasyon girilebilir mi?", c: "Program çakışmayı engeller ve sizi uyarır. Birden fazla kişi aynı kaydı aynı anda düzenleyemez; kayıt kilidi vardır." },
      { s: "Rezervasyon ücreti elle mi yazılıyor?", c: "Hayır. Fiyat ve müsaitlik tablosundaki fiyat tarih, oda tipi ve pansiyon tipine göre otomatik gelir. İsterseniz değiştirebilirsiniz." },
    ],
    ilgili: [{ ad: "Otel rezervasyon programı", yol: "/cozumler/otel-rezervasyon-programi" }],
    anahtar: ["rezervasyon girişi", "otel rezervasyon programı", "pansiyon rezervasyon"],
  },

  "room-plan": {
    seoBaslik: "Room Plan (Doluluk Çizelgesi) Kullanımı: Sürükle Bırak Oda Planı",
    ozet: "Portisoft Room Plan ile bütün oteli tek ekranda görün: renkli rezervasyon şeritleri, sürükle bırak oda taşıma, boş oda şeridi, giriş yapmayanlar ve çakışma uyarıları.",
    metin: `Room Plan, yani doluluk çizelgesi, resepsiyonun en çok kullandığı ekrandır. Odalar satır satır, günler sütun sütun dizilir; her rezervasyon renkli bir şerit olarak görünür. Hangi odanın hangi gün boş olduğunu tek bakışta görür, rezervasyonu fareyle sürükleyerek başka odaya taşırsınız.

## Bu videoda neler var
- Günlere ve odalara göre **renkli rezervasyon şeritleri**
- Durum renkleri: kesin, opsiyonlu, konaklayan, çıkış yapmış
- Oda tipi satırında o günün boş oda sayısı ve en düşük fiyat
- **Sürükle bırak** ile oda değiştirme ve tarih kaydırma
- Boş odalar şeridi: "2 kişilik: 103, 104…"
- Bugün giriş yapmayanlar, opsiyonu dolanlar ve bakiye uyarıları
- Misafir, rezervasyon numarası ve telefonla arama

## Adım adım
1. Sol menüden Room Plan'ı açın; bugünün tarihi işaretli gelir.
2. Üstteki oklarla ya da takvimle istediğiniz haftaya gidin.
3. Bir şeride tıklayarak rezervasyonun ayrıntısını açın.
4. Şeridi tutup başka bir odaya sürükleyin; program uygunluğu kontrol eder ve onay ister.
5. Boş bir hücreye tıklayarak o oda ve tarihle yeni rezervasyon açın.

## İpuçları
- Şerit üzerindeki küçük simgeler not, ödeme durumu ve çocuk sayısını gösterir; misafiri aramadan önce bakın.
- Telefonda Room Plan yana kaydırılarak kullanılır; sezonda otelde değilken bile doluluğu takip edersiniz.`,
    sss: [
      { s: "Room Plan'da renkleri değiştirebilir miyim?", c: "Evet. Rezervasyon durumlarının renkleri ayarlardan değiştirilebilir." },
      { s: "Room Plan telefonda çalışır mı?", c: "Evet. Telefon ekranına uygun çalışır; parmakla kaydırarak günler arasında gezinirsiniz." },
    ],
    ilgili: [{ ad: "Butik otel programı", yol: "/cozumler/butik-otel-programi" }],
    anahtar: ["room plan", "doluluk çizelgesi", "oda planı", "rezervasyon çizelgesi"],
  },

  "oda-degistir-bol-bos-oda": {
    seoBaslik: "Oda Değiştirme, Rezervasyon Bölme ve En Uygun Boş Odayı Bulma",
    ozet: "Misafirin odasını değiştirin, konaklamayı iki odaya bölün, oda değişimli konaklama önerisi ve en uygun boş odayı Portisoft ile saniyeler içinde bulun.",
    metin: `Sezonda en zor iş, dolu bir otelde yeni misafire yer açmaktır. Portisoft bu işi sizin yerinize hesaplar. Hangi boş odanın tarih aralığına tam oturduğunu gösterir. Tek oda yoksa "ilk iki gece 103, sonra 105" gibi oda değişimli bir öneri getirir. Gerekirse konaklamayı ikiye bölersiniz.

## Bu videoda neler var
- Konaklayan misafirin **odasını değiştirme**
- Rezervasyonu belirli bir günden **bölme** (iki odaya)
- **Boş oda bul**: tarihe tam uyan odalar yeşil yıldızla en üstte
- Tek oda yoksa **oda değişimli konaklama** önerisi
- Oda planlama ekranı: en az taşımayla yer açma

## Adım adım
1. Rezervasyonu açın ve "Oda değiştir" deyin; yeni odayı seçin.
2. Konaklamayı bölmek için "Böl" ile bölünecek günü seçin.
3. Yeni misafir için "Boş oda bul"a tarih ve kişi sayısını girin.
4. Listede en üstteki yeşil yıldızlı odayı seçin.
5. Tek oda yoksa önerilen oda değişimli planı tek tıkla uygulayın.

## İpuçları
- Ara gecelerde boş kalan odaları azaltmak için Oda planlama ekranındaki önerilere haftada bir bakın.
- Oda değişiminde ücret farkı varsa program sorar; misafire eski fiyattan devam edebilirsiniz.`,
    sss: [
      { s: "Oda değiştirince ödemeler ve ekstralar ne olur?", c: "Rezervasyonun hesabı (folyo) aynı kalır; ödemeler ve ekstralar yeni odaya taşınır." },
    ],
    ilgili: [{ ad: "Tüm özellikler", yol: "/ozellikler" }],
    anahtar: ["oda değiştirme", "boş oda bulma", "rezervasyon bölme"],
  },

  "check-in": {
    seoBaslik: "Otel Programında Giriş (Check-in) İşlemi ve Misafir Kaydı",
    ozet: "Portisoft'ta misafir girişi: kimlik bilgileri, TC / pasaport, kimlik okutma, KBS bildirimi, oda anahtarı ve kapora. Check-in adım adım video.",
    metin: `Misafir resepsiyona geldiğinde giriş işlemi hızlı ve hatasız olmalı. Kimlik bilgileri, KBS bildirimi için eksiksiz girilmelidir. Bu videoda giriş işlemini baştan sona gösteriyoruz.

## Bu videoda neler var
- Bugün gelecekler listesinden misafiri bulma
- Misafir bilgileri: ad, soyad, TC kimlik / pasaport, doğum tarihi, uyruk
- **Kimlik okutma** (ek modül): kimliğin fotoğrafından bilgilerin otomatik dolması
- Birden fazla misafir ekleme (yetişkin + çocuk)
- "Giriş yap" ve **KBS'ye otomatik bildirim**
- Kalan bakiye ve ödeme alma

## Adım adım
1. Ana ekrandaki "Bugün giriş yapacak" kutusundan rezervasyonu açın.
2. Misafir bilgileri sekmesinde her misafirin kimlik bilgilerini girin.
3. Kimlik okutma modülü açıksa kimliğin fotoğrafını çekip bilgileri doldurun.
4. "Giriş yap" düğmesine basın; oda Room Plan'da "konaklayan" rengine döner.
5. Bakiye varsa "Ödeme al" ile tahsil edin.

## İpuçları
- Eksik kimlik bilgisi olan misafirler KBS ekranında ayrıca listelenir; gün bitmeden tamamlayın.
- Online ön kayıt bağlantısı gönderirseniz misafir bilgilerini gelmeden kendisi doldurur.`,
    sss: [
      { s: "KBS bildirimi otomatik mi gider?", c: "Evet. Giriş yaptığınızda misafir bilgileri KBS'ye (Jandarma / Emniyet) otomatik bildirilir. Bildirim modu otele göre ayarlanabilir." },
      { s: "Yabancı misafirler için pasaport bilgisi girilebilir mi?", c: "Evet. Uyruk seçildiğinde pasaport numarası ve gerekli alanlar açılır." },
    ],
    ilgili: [{ ad: "KBS bildirim programı", yol: "/cozumler/kbs-bildirim-programi" }],
    anahtar: ["check-in", "misafir girişi", "otel giriş işlemi"],
  },

  "check-out": {
    seoBaslik: "Otel Programında Çıkış (Check-out) İşlemi ve Hesap Kapatma",
    ozet: "Portisoft'ta misafir çıkışı: hesap kontrolü, ekstralar, bakiye tahsilatı, makbuz, KBS çıkış bildirimi ve oda temizliğe düşmesi. Check-out adım adım.",
    metin: `Çıkışta hesap kuruşu kuruşuna kapanmalı, oda temizliğe düşmeli, KBS'ye çıkış bildirilmeli. Portisoft bu üç işi tek düğmede birleştirir.

## Bu videoda neler var
- Bugün çıkış yapacaklar listesi
- Hesap (folyo) kontrolü: konaklama, ekstralar, restoran adisyonları
- Kalan bakiyeyi tahsil etme ve makbuz
- "Çıkış yap" ve **KBS çıkış bildirimi**
- Odanın **kirli** olarak kat hizmetlerine düşmesi

## Adım adım
1. Ana ekrandaki "Bugün çıkış yapacak" kutusundan rezervasyonu açın.
2. Hesap panelinde bütün kalemleri ve kalan bakiyeyi kontrol edin.
3. Bakiye varsa nakit, kart veya havale olarak tahsil edin.
4. "Çıkış yap" düğmesine basın.
5. Gerekirse makbuz ya da hesap dökümünü yazdırın.

## İpuçları
- Bakiyesi kapanmamış misafiri çıkarmaya çalıştığınızda program uyarır.
- Restorandan odaya yazılan adisyonlar hesapta otomatik görünür; ayrıca toplamanız gerekmez.`,
    sss: [
      { s: "Erken çıkış yapan misafirin gecelerini düzeltebilir miyim?", c: "Evet. Çıkış tarihini bugüne çektiğinizde konaklama ücreti yeniden hesaplanır." },
    ],
    ilgili: [{ ad: "Tüm özellikler", yol: "/ozellikler" }],
    anahtar: ["check-out", "misafir çıkışı", "hesap kapatma"],
  },

  "hesap-odeme-iade-ekstra-makbuz": {
    seoBaslik: "Misafir Hesabı (Folyo): Ödeme, İade, Ekstra ve Makbuz",
    ozet: "Portisoft'ta misafir hesabını yönetin: kapora, nakit/kart/havale ödeme, döviz kuru, iade, minibar ve ekstra ekleme, makbuz yazdırma ve silme şifresi.",
    metin: `Misafirin hesabı, yani folyo, konaklama ücretini, ekstraları ve yapılan ödemeleri tek yerde toplar. Bu videoda ödeme almayı, iade yapmayı, ekstra eklemeyi ve makbuz vermeyi gösteriyoruz.

## Bu videoda neler var
- Hesap paneli: borç, alacak, kalan bakiye
- **Ödeme al**: nakit, kredi kartı, havale, döviz (kur ile)
- Kapora ve ön ödeme kaydı
- **İade** yapma ve iade sebebi
- Ekstra ekleme: minibar, çamaşır, transfer, restoran
- Makbuz numarası ve **makbuz yazdırma**
- Hesaptan kalem silmede silme şifresi ve işlem kaydı

## Adım adım
1. Rezervasyonu açın ve Hesap paneline geçin.
2. "Ödeme al" ile tutarı ve ödeme tipini girin; döviz ise kuru yazın.
3. Ekstra eklemek için ürün / hizmet listesinden seçin.
4. İade gerekiyorsa "İade" seçeneğiyle tutarı ve sebebi girin.
5. Makbuzu yazdırın ya da PDF olarak gönderin.

## İpuçları
- Her ödeme, alan kullanıcının adıyla kasaya yazılır; gün sonunda kasa kendiliğinden tutar.
- Hesaptan kalem silmeyi silme şifresine bağlayın; kim neyi neden sildi "Yapılan işlemler" ekranında görünür.`,
    sss: [
      { s: "Döviz ile ödeme alabilir miyim?", c: "Evet. Euro, dolar gibi dövizle ödeme alınır; kur girilir ve hesap Türk lirası karşılığıyla kapanır." },
      { s: "Makbuz numaraları otomatik mi?", c: "Evet. Makbuzlar M-000001 biçiminde sıra numarasıyla otomatik numaralanır." },
    ],
    ilgili: [{ ad: "Kasa ve raporlar", yol: "/ozellikler" }],
    anahtar: ["folyo", "otel ödeme alma", "makbuz", "misafir hesabı"],
  },

  "iptal-ve-iptal-onayi": {
    seoBaslik: "Rezervasyon İptali, İptal Sebebi ve Yönetici Onayı",
    ozet: "Portisoft'ta rezervasyon iptali: zorunlu iptal sebebi, iptaller listesi, resepsiyon iptallerinin yönetici onayına düşmesi ve iptal edilen kaydın geri alınması.",
    metin: `İptal, bir otelde en çok suistimal edilebilecek işlemlerden biridir. Portisoft'ta her iptalin sebebi yazılır. İsterseniz resepsiyonun yaptığı iptaller yönetici onaylamadan kesinleşmez.

## Bu videoda neler var
- Rezervasyonu iptal etme ve **hazır iptal sebepleri**
- İptaller listesi: kim, ne zaman, neden iptal etti
- **İptal onayı**: resepsiyon iptalinin yönetici onayına düşmesi
- Onay bekleyen rezervasyonun Room Plan'da pembe çizgili görünmesi
- Kapora iadesi ya da kaporanın gelir yazılması

## Adım adım
1. Rezervasyonu açın ve "İptal et" deyin.
2. Hazır sebeplerden birini seçin ya da kendi sebebinizi yazın.
3. Yetkiniz yoksa iptal onaya düşer; yönetici "İptal onayları" ekranından onaylar ya da reddeder.
4. İptaller ekranında tüm iptalleri tarih aralığıyla listeleyin.

## İpuçları
- Onay bekleyen iptalde oda boşalmaz; yönetici onaylayana kadar başkasına satılmaz.
- İptal sebeplerini düzenli raporlayarak fiyat ve iletişimdeki sorunları görün.`,
    sss: [
      { s: "İptal edilen rezervasyon geri alınabilir mi?", c: "Evet, oda o tarihlerde hâlâ boşsa iptal edilen rezervasyon yeniden aktif yapılabilir." },
    ],
    ilgili: [{ ad: "Kullanıcılar ve yetkiler videosu", yol: "/egitim-videolari/kullanicilar-ve-yetkiler" }],
    anahtar: ["rezervasyon iptali", "iptal onayı", "iptal sebebi"],
  },

  "yazdirma": {
    seoBaslik: "Otel Programından Yazdırma: Onay Formu, Kayıt Formu, Döküm",
    ozet: "Portisoft'tan rezervasyon onay formu, misafir kayıt formu, hesap dökümü, makbuz ve giriş-çıkış listelerini yazdırın ya da PDF olarak paylaşın.",
    metin: `Bazı belgeler hâlâ kâğıt ister: misafir kayıt formu, rezervasyon onayı, hesap dökümü. Portisoft bu belgeleri otelinizin adı ve logosuyla, A4'e uygun olarak hazırlar.

## Bu videoda neler var
- **Rezervasyon onay formu** (misafire gönderilen)
- **Misafir kayıt formu** (imza için)
- Hesap dökümü ve makbuz
- Bugün giriş / çıkış listeleri, yarının listeleri
- Ana ekrandaki günlük özetin yazdırılması
- PDF olarak kaydetme ve WhatsApp / e-posta ile gönderme

## Adım adım
1. Rezervasyonu açın ve "Yazdır" menüsünden belgeyi seçin.
2. Önizlemede bilgileri kontrol edin.
3. Yazıcıya gönderin ya da "PDF olarak kaydet" seçin.

## İpuçları
- Otel bilgileri ekranına logonuzu yükleyin; bütün çıktılarda görünür.
- Telefonda "Paylaş" diyerek onay formunu doğrudan WhatsApp'tan gönderebilirsiniz.`,
    sss: [
      { s: "Kayıt formunu kendi otelime göre değiştirebilir miyim?", c: "Otel adı, adresi, logosu ve vergi bilgileri otel bilgilerinden gelir. Ek metin ve kurallar eklenebilir." },
    ],
    ilgili: [{ ad: "Tüm özellikler", yol: "/ozellikler" }],
    anahtar: ["rezervasyon onay formu", "kayıt formu", "otel yazdırma"],
  },

  "kat-hizmetleri": {
    seoBaslik: "Kat Hizmetleri (Housekeeping) Ekranı: Temiz, Kirli, Arızalı Oda",
    ozet: "Portisoft kat hizmetleri ekranı ile oda temizlik durumunu telefondan güncelleyin: kirli, temiz, kontrol edildi, arızalı. Resepsiyon anında görür.",
    metin: `Kat görevlisinin "105 hazır" demek için resepsiyona yürümesine gerek yok. Portisoft'un kat hizmetleri ekranı telefonda çalışır. Görevli odayı temizlediğinde bir dokunuşla "temiz" yapar, resepsiyon da Room Plan'da hemen görür.

## Bu videoda neler var
- Kat hizmetleri ekranı: odalar kat kat, durum renkleriyle
- Durumlar: **kirli, temiz, kontrol edildi**, arızalı / bakımda
- Bugün çıkacak ve girecek odaların öne çıkması
- Telefonda tek dokunuşla durum değiştirme
- Arızalı oda bildirimi ve odayı satışa kapatma

## Adım adım
1. Kat görevlisine "Kat hizmetleri" yetkisiyle kullanıcı açın.
2. Görevli telefonundan giriş yapar ve kat hizmetleri ekranını açar.
3. Temizlenen odaya dokunup "Temiz" seçer.
4. Resepsiyon Room Plan'da ve ana ekranda güncel durumu görür.

## İpuçları
- Çıkış yapılan oda otomatik "kirli" olur; görevliye ayrıca haber vermeniz gerekmez.
- Masaüstünde kat hizmetleri ekranı büyük kartlarla açılır; kat şefi tüm oteli tek ekranda izler.`,
    sss: [
      { s: "Kat görevlisi başka ekranları görebilir mi?", c: "Hayır. Yalnız kat hizmetleri yetkisi verilirse sadece bu ekranı görür." },
    ],
    ilgili: [{ ad: "Ek modüller: arıza ve kayıp eşya", yol: "/ek-moduller" }],
    anahtar: ["kat hizmetleri", "housekeeping", "oda temizlik takibi"],
  },

  "dogum-gunleri-ve-toplu-mesaj": {
    seoBaslik: "Misafir Doğum Günü Mesajı ve Toplu WhatsApp / SMS Gönderimi",
    ozet: "Portisoft ile konaklamış misafirlerinizin doğum gününü kutlayın, bayram ve kampanya mesajlarını toplu WhatsApp veya SMS ile gönderin; tekrar gelen misafir kazanın.",
    metin: `Bir kez gelen misafiri yeniden getirmek, yeni misafir bulmaktan çok daha ucuzdur. Portisoft konaklamış misafirlerinizin doğum günlerini hatırlatır ve kutlama mesajını tek tıkla gönderir. Bayramlarda ve sezon açılışında da bütün misafirlerinize toplu mesaj atarsınız.

## Bu videoda neler var
- **Misafir doğum günleri** ekranı: bugün ve bu hafta doğum günü olanlar
- Otel sahibinin imzasıyla kutlama mesajı ve hediye indirim kodu
- WhatsApp veya SMS ile gönderme
- **Toplu mesaj**: misafir rehberi, filtreleme, bayram ve özel gün mesajları
- Mesaj izni (onay) olan misafirlerin ayrılması

## Adım adım
1. Misafir iletişimi › Doğum günleri ekranını açın.
2. Kutlama mesajınızı ve isterseniz indirim kodunu bir kez yazın.
3. Listedeki misafirin yanındaki WhatsApp düğmesiyle mesajı gönderin.
4. Toplu mesaj ekranında hedef misafirleri seçip mesajı hazırlayın.
5. Gönderimi başlatın ve sonuçları listede izleyin.

## İpuçları
- Yalnız ileti izni veren misafirlere ticari mesaj gönderin; program izin durumunu ayrı gösterir.
- Kısa, kişisel ve imzalı mesajlar en iyi sonucu verir: "Doğum gününüz kutlu olsun, Selin Hanım. Sizi yeniden ağırlamak isteriz."`,
    sss: [
      { s: "Toplu SMS için ayrı bir firma gerekir mi?", c: "SMS için Netgsm, İleti Merkezi gibi bir sağlayıcı hesabı bağlanır. WhatsApp için tek tek gönderim telefonunuzdan yapılabilir." },
    ],
    ilgili: [{ ad: "Ek modüller", yol: "/ek-moduller" }],
    anahtar: ["misafir doğum günü", "toplu sms", "otel whatsapp mesajı"],
  },

  "kasa-ve-gun-sonu": {
    seoBaslik: "Otel Kasa Defteri ve Gün Sonu İşlemi Nasıl Yapılır?",
    ozet: "Portisoft'ta kasa defteri, kullanıcı ve ödeme tipine göre tahsilatlar, kasadan çıkış, kasa devri ve gün sonu. Akşam kasayı kuruşu kuruşuna kapatın.",
    metin: `Akşam kasada ne kadar olmalı? Kart ve havale tahsilatları nerede? Portisoft'ta her ödeme alındığı anda kasaya işlenir. Gün sonunda devreden, giren, çıkan ve kalan tutar tek ekranda görünür.

## Bu videoda neler var
- **Kasa defteri**: devreden, giren, çıkan, kasa bakiyesi
- Kasaya giriş ve **kasadan çıkış** (gider, bankaya yatan)
- Nakit ile kart / havale / mail order ayrımı
- Kullanıcı bazında tahsilat
- **Gün sonu**: açık giriş-çıkış kontrolü ve iş gününün ertesi güne geçmesi
- "Gün sonu aldınız mı?" hatırlatması

## Adım adım
1. Satış ve kasa › Kasa ekranını açın, tarihi seçin.
2. Gün içindeki tahsilatları ve kullanıcı toplamlarını kontrol edin.
3. Kasadan yapılan harcamaları "Kasa hareketi ekle" ile girin.
4. Gün sonu ekranında açık işlem kalmadığını kontrol edin.
5. "Gün sonunu al" ile iş gününü kapatın ve raporu yazdırın.

## İpuçları
- Kart ve havale tahsilatları kasaya değil bankaya gider; Tahsilat raporunda ayrıca görünür.
- Vardiya değişiminde kasa teslimi yaparak her vardiyanın kasasını ayrı kapatın.`,
    sss: [
      { s: "Gün sonu almazsam ne olur?", c: "Program akşam saatinde sizi uyarır. Gün sonu, açık giriş ve çıkışları kapatıp raporları o güne kilitlemenizi sağlar." },
    ],
    ilgili: [{ ad: "Raporlar videosu", yol: "/egitim-videolari/raporlar" }],
    anahtar: ["otel kasa", "gün sonu", "kasa defteri"],
  },

  "raporlar": {
    seoBaslik: "Otel Raporları: Doluluk, ADR, Gelir, Oda Performansı, Kullanıcı",
    ozet: "Portisoft raporları: doluluk ve ortalama oda fiyatı (ADR), gelir, tahsilat, oda performansı, geçen yıl karşılaştırması, kanal ve kullanıcı raporları.",
    metin: `Doğru karar için doğru rakam gerekir. Portisoft'taki raporlar ön büro, kasa ve yönetim için ayrı ayrı hazırlanır. Hangi odanın çok kazandırdığını, hangi kanalın büyüdüğünü, geçen yılın neresinde olduğunuzu görürsünüz.

## Bu videoda neler var
- Önbüro raporları: giriş / çıkış, konaklayanlar, misafir listesi
- **Doluluk ve ADR** (ortalama oda fiyatı) raporu
- **Oda performansı**: oda başına gece, doluluk ve gelir
- **Geçen yıl** ile karşılaştırma
- Tahsilat raporu: ödeme tipine ve kullanıcıya göre
- Kullanıcı performansı: kim kaç rezervasyon girdi, ne kadar tahsil etti
- Excel'e aktarma ve yazdırma

## Adım adım
1. Raporlar menüsünü açın ve rapor grubunu seçin.
2. Tarih aralığını belirleyin.
3. Raporu ekranda inceleyin; sütunlara göre sıralayın.
4. Gerekirse yazdırın ya da Excel'e aktarın.

## İpuçları
- Doluluk ve gelir raporlarını ayrı bir rapor şifresiyle koruyabilirsiniz; resepsiyon göremez.
- Oda performansı raporu, hangi odalara yatırım yapacağınızı gösterir.`,
    sss: [
      { s: "ADR nedir?", c: "ADR (Average Daily Rate), satılan oda başına ortalama gecelik fiyattır. Doluluk ile birlikte otelin fiyat başarısını gösterir." },
      { s: "Raporları personel görebilir mi?", c: "Yetki verdiğiniz kadarını görür. Gelir raporları ayrıca rapor şifresiyle korunabilir." },
    ],
    ilgili: [{ ad: "Fiyatlar ve paketler", yol: "/fiyatlar" }],
    anahtar: ["otel raporları", "doluluk raporu", "ADR", "oda performansı"],
  },

  "kbs-jandarma-bildirimi": {
    seoBaslik: "KBS Bildirimi: Jandarma ve Emniyet'e Otomatik Misafir Bildirimi",
    ozet: "Portisoft ile KBS (Kimlik Bildirim Sistemi) misafir giriş-çıkış bildirimini Jandarma veya Emniyet'e otomatik gönderin; eksik bilgileri ve bildirilmeyenleri takip edin.",
    metin: `Konaklama tesisleri misafirlerini KBS (Kimlik Bildirim Sistemi) üzerinden Jandarma'ya veya Emniyet'e bildirmek zorundadır. Bu işi elle yapmak hem zaman alır hem hata riskini artırır. Portisoft giriş yaptığınız misafiri otomatik bildirir, çıkışta da çıkış bildirimini yapar.

## Bu videoda neler var
- KBS ayarları: tesis kodu ve kullanıcı bilgilerinin güvenli girilmesi
- **Otomatik bildirim**: girişte ve çıkışta
- KBS ekranı: bildirilmeyen girişler ve çıkışlar
- **Kimlik bilgisi eksik** konaklayanlar listesi
- Bildirim modları: zorunlu, isteğe bağlı, elle
- Bildirim geçmişi ve hata mesajları

## Adım adım
1. Tanımlamalar › KBS ayarlarında tesis bilgilerinizi girin.
2. Misafirin kimlik bilgilerini eksiksiz doldurup giriş yapın.
3. KBS ekranında bildirimin gittiğini kontrol edin.
4. Bildirilmemiş kayıt varsa "Şimdi bildir" ile yeniden gönderin.

## İpuçları
- Ana ekrandaki KBS uyarısı, gün içinde bildirilmemiş misafir kaldığında sizi uyarır.
- KBS şifrenizi kimseyle paylaşmayın; programda şifreli saklanır.`,
    sss: [
      { s: "KBS bildirimi Jandarma ve Emniyet için farklı mı?", c: "Tesisinizin bağlı olduğu birime göre (Jandarma veya Emniyet) ayarlanır; işlem programda aynıdır." },
      { s: "İnternet kesilirse bildirim ne olur?", c: "Gönderilemeyen bildirimler listede bekler ve bağlantı gelince yeniden gönderilir." },
    ],
    ilgili: [{ ad: "KBS bildirim programı", yol: "/cozumler/kbs-bildirim-programi" }],
    anahtar: ["KBS bildirimi", "jandarma bildirimi", "kimlik bildirim sistemi", "emniyet KBS"],
  },
};

/** "3:34" -> "PT3M34S" (schema.org VideoObject duration) */
export function isoSure(sure: string) {
  const p = sure.split(":").map(Number);
  if (p.some(isNaN) || !p.length) return undefined;
  const [s, d, sn] = p.length === 3 ? p : [0, ...p];
  return `PT${s ? `${s}H` : ""}${d}M${sn}S`;
}
