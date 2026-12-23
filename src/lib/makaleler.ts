/*
 * Kodla yayınlanan rehber yazılar (SEO). Paneldeki yazılarla birlikte /blog'da görünür (bkz. veri.ts › yazilar).
 * Yönetim › Blog yazıları'ndan düzenlenirse paneldeki hâli geçerli olur; silinirse taslağa alınır, sitede görünmez.
 * Metin biçimi: src/components/metin.tsx. "[[fiyatlar]]" satırı güncel paket fiyatlarını (Ayarlar'dan) tablo olarak basar.
 * Kurallar: rakip program adı yazılmaz; mevzuat bilgisi kaynağıyla verilir.
 */
import type { Yazi } from "./veri";

const TARIH = "2026-12-23";
const m = (saat: number, y: Omit<Yazi, "id" | "yayinda" | "tarih" | "guncelleme">): Yazi => {
  const t = `${TARIH}T${String(saat).padStart(2, "0")}:00:00.000Z`;
  return { id: `makale-${y.slug}`, yayinda: true, tarih: t, guncelleme: t, ...y };
};

export const MAKALELER: Yazi[] = [
  m(15, {
    slug: "otel-programi-nedir-nasil-secilir",
    baslik: "Otel programı nedir, nasıl seçilir? 2027 rehberi",
    ozet: "Otel programı (PMS) ne işe yarar, hangi bölümleri olmalı, bulut mu kurulumlu mu? Demoda sormanız gereken 10 soruyla otel yönetim sistemi seçme rehberi.",
    resim: "/ekran/room-plan.webp",
    etiketler: ["Otel programı", "Otel yönetim sistemi", "Rehber"],
    videolar: ["giris-ve-ekran-tanitimi", "room-plan", "yeni-rezervasyon"],
    icerik: `**Otel programı**, rezervasyondan çıkışa kadar oteldeki bütün işleri tek yerde toplayan yazılımdır. Odaların doluluğunu gösterir, rezervasyonu ve ödemeyi kaydeder, misafirin kimlik bildirimini yapar, akşam kasayı kapatır. Sektörde **otel yönetim sistemi**, **ön büro programı** ya da İngilizce kısaltmasıyla **PMS** (Property Management System) olarak da geçer; hepsi aynı şeyi anlatır.

## Otel programı ne işe yarar?
Defterle ya da Excel'le çalışan bir tesiste bilgi dağınıktır: rezervasyon defterde, kapora bilgisi WhatsApp'ta, kasa başka bir kâğıttadır. Otel programı bu bilgileri birbirine bağlar.
- **Aynı oda iki kez satılmaz.** Dolu odaya ikinci rezervasyon girilmek istendiğinde program uyarır.
- **Kimin ne kadar borcu kaldığı bellidir.** Kapora, ekstra ve ödeme aynı hesapta durur.
- **Kimlik bildirimi unutulmaz.** Giriş yapılan misafir KBS'ye bildirilir, eksik kalan ekranda görünür.
- **Sahibi otelde olmasa da durumu görür.** Doluluk ve tahsilat telefondan izlenir.

## Bir otel programında hangi bölümler olmalı?
| Bölüm | Ne yapar? | Kime gerekli? |
| Oda planı | Bütün odaları ve rezervasyonları takvim üzerinde gösterir | Herkese |
| Rezervasyon ve giriş-çıkış | Kapora, opsiyon, misafir kaydı, oda değişimi | Herkese |
| KBS bildirimi | Misafiri jandarma ya da emniyete bildirir | Herkese |
| Kasa ve gün sonu | Tahsilat, gider, vardiya teslimi | Herkese |
| Fiyat ve müsaitlik | Sezon, hafta sonu ve bayram fiyatları | Herkese |
| Raporlar | Doluluk, ortalama oda fiyatı, gelir | Herkese |
| Kanal yöneticisi | Online satış sitelerinde müsaitliği eşitler | Birden çok sitede satış yapanlara |
| Web rezervasyon motoru | Kendi sitenizden rezervasyon alır | Web sitesi olanlara |
| Restoran ve QR menü | Adisyonu odanın hesabına yazar | Restoranı olanlara |

Küçük bir pansiyon için ilk altı satır yeterlidir. Geri kalanını ihtiyaç doğduğunda ekleyebileceğiniz bir program seçin; kullanmadığınız bölüme baştan para ödemeyin.

## Bulut mu, bilgisayara kurulan program mı?
| Konu | Bulut (web tabanlı) | Bilgisayara kurulan |
| Kullanım yeri | Telefon, tablet, bilgisayar; her yerden | Çoğunlukla kurulu olduğu bilgisayar |
| Güncelleme | Kendiliğinden gelir | Çoğu zaman elle yapılır |
| Yedek | Sağlayıcı alır | Sorumluluk sizde |
| Bilgisayar bozulursa | Başka cihazdan devam edersiniz | Yedeğiniz yoksa veri kaybı riski var |
| İnternet kesilirse | Mobil internetle devam edersiniz | Çalışmayı sürdürür |
| Ödeme | Aylık, sezonluk ya da yıllık | Genelde peşin lisans, artı bakım |

İnternetin hiç olmadığı bir yerdeyseniz kurulumlu program daha mantıklı olabilir. Onun dışında telefondan erişim ve otomatik yedek, küçük tesisler için bulutu öne çıkarır.

## Demoda sormanız gereken 10 soru
1. Benim oda sayımda aylık ve yıllık toplam ne öderim, bu fiyata neler dahil?
2. Kullanıcı sayısı sınırlı mı?
3. KBS bildirimi giriş yaptığımda kendiliğinden gidiyor mu, gitmezse nasıl haberim oluyor?
4. Telefonda bütün ekranlar açılıyor mu, yoksa yalnız özet mi görünüyor?
5. Eski programımdaki rezervasyonları ve misafirleri kim aktaracak, ücreti var mı?
6. Vardiya değişiminde her kullanıcının kasası ayrı kapanıyor mu?
7. Silinen ödeme ve iptallerin kaydı tutuluyor mu, kimin yaptığını görebiliyor muyum?
8. Ayrılmak istersem verilerimi dosya olarak alabiliyor muyum?
9. Ağustosta cumartesi akşamı sorun çıkarsa kimi arayacağım?
10. Sezon dışında kapalıysam yine 12 ay mı ödeyeceğim?

Cevapları yazılı isteyin. Son dört soru satış görüşmesinde pek konuşulmaz ama sezonda en çok canınızı yakacak konular bunlardır.

## Denemeden karar vermeyin
Tanıtım sunumu her programı iyi gösterir. Kendi odalarınızı girip bir haftalık gerçek işinizi yapmadan karar vermeyin. Şu dört işi deneyin: telefonla gelen bir rezervasyonu girmek, misafiri başka odaya taşımak, kısmi ödeme almak ve gün sonunu kapatmak. Bunları kimseye sormadan yapabiliyorsanız personeliniz de yapabilir.

Portisoft'u kayıt beklemeden [demo otelde deneyebilir](/demo-otel), bölümleri [özellikler sayfasında](/ozellikler) inceleyebilirsiniz. Bütçe için [otel programı fiyatları](/blog/otel-programi-fiyatlari) yazımıza, küçük tesisseniz [pansiyon programı seçerken dikkat edilecekler](/blog/pansiyon-programi-secerken-dikkat-edilecekler) yazımıza da bakın.`,
    sss: [
      { s: "Otel programı ile PMS aynı şey mi?", c: "Evet. PMS (Property Management System) otel yönetim sisteminin İngilizce kısaltmasıdır. Türkiye'de otel programı, ön büro programı ve otel otomasyonu da aynı anlamda kullanılır." },
      { s: "Küçük bir pansiyon için otel programı gerekli mi?", c: "5-6 odalı bir pansiyon defterle de yönetilebilir. Ancak birden çok kişi rezervasyon alıyorsa, online sitelerde satış yapıyorsanız ya da kimlik bildirimini elle yapmak zaman alıyorsa program kısa sürede işinizi kolaylaştırır." },
      { s: "Otel programı ile kanal yöneticisi aynı şey mi?", c: "Hayır. Otel programı otelin içini yönetir. Kanal yöneticisi ise online satış sitelerindeki müsaitlik ve fiyatı eşitler. İkisi birbirine bağlı çalışır." },
      { s: "Başka programdan geçiş zor mu?", c: "Rezervasyon ve misafir listesi dosya olarak alınabiliyorsa geçiş genellikle kolaydır. Portisoft'ta eski kayıtların aktarımını ekibimiz ücretsiz yapar." },
    ],
  }),

  m(14, {
    slug: "otel-programi-fiyatlari",
    baslik: "Otel programı fiyatları 2027: neye göre değişir, ne kadar ödersiniz?",
    ozet: "Otel programı fiyatları oda sayısına, ödeme biçimine ve ek modüllere göre değişir. Güncel paket fiyatlarımız, gizli maliyetler ve teklif karşılaştırma listesi.",
    resim: "/ekran/ana-ekran.webp",
    etiketler: ["Otel programı", "Fiyat", "Rehber"],
    videolar: ["giris-ve-ekran-tanitimi", "raporlar"],
    icerik: `Otel programı fiyatı sorulduğunda çoğu firma "sizi arayalım" der. Biz bu yazıda fiyatın neye göre değiştiğini, tekliflerde nelerin gizli kaldığını ve kendi fiyatlarımızı açıkça yazdık.

## Otel programı fiyatını belirleyen 5 şey
- **Oda sayısı.** En yaygın ölçü budur. 8 odalı pansiyon ile 80 odalı otel aynı parayı ödemez.
- **Ödeme biçimi.** Bulut programlar aylık ya da yıllık ücretle çalışır. Bilgisayara kurulan programlarda peşin lisans, ardından çoğu zaman yıllık bakım ücreti vardır.
- **Ek modüller.** Kanal yöneticisi, web rezervasyon motoru, restoran ve kimlik okuma genellikle ayrı ücretlendirilir.
- **Kullanıcı sayısı.** Bazı programlar her kullanıcı için ek ücret ister.
- **Kurulum, eğitim ve veri aktarımı.** Teklifte görünmeyip sonradan çıkan kalemler çoğunlukla bunlardır.

## Portisoft otel programı fiyatları
Aşağıdaki tablo sitemizdeki güncel fiyat listesinden gelir. Bütün temel özellikler her pakette aynıdır, paketler yalnız oda sayısına göre ayrılır.

[[fiyatlar]]

Kullanıcı sınırı, kurulum bedeli ve veri aktarım ücreti yoktur. Ek modüllerin fiyatlarını [ek modüller](/ek-moduller), ayrıntıları [fiyatlar sayfasında](/fiyatlar) bulabilirsiniz.

## Sezonluk tesisler için hesap
Yılın üç ya da altı ayı açık olan bir pansiyonun on iki ay ödemesi gerekmez. Teklif alırken sezon paketi olup olmadığını mutlaka sorun. Karar verirken şu soruya da cevap arayın: kapalı aylarda eski kayıtlarınıza bakabilecek, gelecek yazın rezervasyonunu girebilecek misiniz? Kışın erken rezervasyon alıyorsanız yıllık ödeme daha uygun olabilir.

## Teklifte görünmeyen maliyetler
1. **Kurulum ve eğitim:** tek seferlik mi, ücretsiz mi?
2. **Veri aktarımı:** eski rezervasyonlarınızı elle girmek günler sürer; aktarım dahil mi?
3. **Destek:** telefonla destek pakete dahil mi, yıllık bakım sözleşmesi mi isteniyor?
4. **Güncelleme:** yeni sürüm için ayrıca para ödenecek mi?
5. **Donanım:** özel bilgisayar, sunucu ya da okuyucu gerekiyor mu?
6. **Fiyat artışı:** yenilemede fiyatın nasıl belirleneceği yazılı mı?
7. **KDV:** verilen rakam KDV dahil mi, hariç mi?

## İki teklifi nasıl karşılaştırırsınız?
Aylık rakamlara değil, **ilk iki yılın toplamına** bakın. Lisans, bakım, modül, eğitim ve aktarımı aynı kâğıda yazıp toplayın. Ardından toplamı oda sayınıza ve açık olduğunuz gün sayısına bölün. Böylece programın bir odaya bir gecede kaça geldiğini görürsünüz.

Örnek: 20 odalı ve yılda 150 gün açık bir tesis, programa yılda 300 euro ödüyorsa hesap 300 / (20 × 150) = 0,10 euro eder. Yani satılabilir oda başına gecelik maliyet 10 senttir. Önlenen tek bir çifte rezervasyon ya da unutulan tek bir ödeme bu farkı kolayca kapatır.

## Ucuz program ne zaman pahalıya gelir?
Fiyatı düşük olup kimlik bildirimi yapmayan, telefondan açılmayan ya da sezonda telefonu cevapsız kalan bir program, farkı personel zamanı olarak geri alır. Karardan önce [demo otelde](/demo-otel) programı deneyin. Bütçeniz çok sınırlıysa [ücretsiz otel programları](/blog/ucretsiz-otel-programi) hakkındaki yazımız da işinize yarayabilir.`,
    sss: [
      { s: "Otel programı aylık ne kadar?", c: "Fiyat oda sayısına ve seçilen modüllere göre değişir. Portisoft'un güncel aylık, sezonluk ve yıllık fiyatları bu sayfadaki tabloda ve fiyatlar sayfasında yazılıdır." },
      { s: "Aylık mı yıllık mı ödemek daha uygun?", c: "Yıl boyu açıksanız yıllık ödeme aylığa göre daha uygundur. Yalnız yazın açıksanız 3 ya da 6 aylık sezon paketini yıllık fiyatla karşılaştırın." },
      { s: "Fiyata KBS bildirimi dahil mi?", c: "Portisoft'ta KBS bildirimi bütün paketlerde vardır, ayrı modül olarak satılmaz." },
    ],
  }),

  m(13, {
    slug: "ucretsiz-otel-programi",
    baslik: "Ücretsiz otel programı var mı? Pansiyonlar için gerçekçi seçenekler",
    ozet: "Ücretsiz otel ve pansiyon programı arayanlar için seçenekler: süresiz ücretsiz sürümler, deneme hesapları, Excel. Hangisi kime yeter, nelere dikkat etmeli?",
    resim: "/video-kapak/00-giris-ve-ekran-tanitimi.jpg",
    etiketler: ["Ücretsiz otel programı", "Pansiyon programı", "Rehber"],
    videolar: ["giris-ve-ekran-tanitimi", "kbs-jandarma-bildirimi"],
    icerik: `Kısa cevap: evet, ücretsiz otel programı var. Ama "ücretsiz" kelimesi dört farklı şeyi anlatıyor ve hangisini indirdiğinizi bilmek önemli.

## "Ücretsiz" ne demek olabilir?
| Tür | Nasıl çalışır? | Dikkat edilecek nokta |
| Oda sınırlı ücretsiz sürüm | Birkaç odaya kadar süresiz ücretsiz | Sınırı aşınca ücretli pakete geçersiniz; hangi özelliklerin kapalı olduğuna bakın |
| Deneme hesabı | Programın tamamı belirli bir süre açık | Süre bitince ne olacağını ve verinizi alıp alamayacağınızı sorun |
| İndirilen eski programlar | Bilgisayara kurulur, güncellenmez | Mevzuat değişince geride kalır, destek yoktur |
| Excel ya da Google Tablolar | Kendi çizelgenizi yaparsınız | Kimlik bildirimi yapmaz, çakışmayı kendiliğinden engellemez |

## Ücretsiz program kime yeter?
Üç beş odanız varsa, rezervasyonu tek kişi alıyorsa ve online sitelerde satış yapmıyorsanız ücretsiz bir sürüm ya da düzenli bir Excel dosyası işinizi görebilir. Bunu söylemekten çekinmiyoruz: ihtiyacınız olmayan bir programa para ödemenin anlamı yok.

Şunlardan biri sizin için geçerliyse ücretsiz seçenek zorlamaya başlar:
- Rezervasyonu birden çok kişi giriyor
- Aynı oda en az bir kez iki kişiye satıldı
- Kimlik bildirimini her akşam elle yapıyorsunuz
- Kasada akşam fark çıkıyor ve nedenini bulamıyorsunuz
- Otelde olmadığınızda durumu telefonla sorarak öğreniyorsunuz

## İndirmeden önce kontrol edin
1. **Son güncelleme tarihi ne?** Yıllardır güncellenmeyen program, bildirim sistemindeki ya da vergi oranındaki değişikliği bilmez.
2. **Misafir verisi nerede duruyor?** Kimlik bilgisi kişisel veridir ve sorumluluğu size aittir. Kimin yazdığı belli olmayan bir programa misafir bilgisi girmeyin.
3. **Dosyayı nereden indiriyorsunuz?** Lisansı kırılmış program hem yasal sorun hem virüs riski taşır.
4. **Verinizi dışarı alabiliyor musunuz?** Excel'e aktarma yoksa bir gün taşınmanız zorlaşır.

## Ücretsiz denemeyi iyi değerlendirin
Deneme süresinin işe yaraması için programı gerçek işle sınayın. İlk gün odalarınızı ve fiyatlarınızı girin. İkinci gün önünüzdeki iki haftanın rezervasyonlarını yazın. Sonraki günlerde giriş, çıkış, ödeme ve gün sonunu programdan yapın. Deneme bittiğinde elinizde bir fikir değil, bir sonuç olur.

Portisoft süresiz ücretsiz bir program değildir; ücretsiz deneme verir. Hesap açmadan önce [demo otele girip](/demo-otel) bütün ekranları gezebilir, sonra kendi odalarınızla [ücretsiz deneme isteyebilirsiniz](/demo). Küçük pansiyonlar için paketin kaça geldiğini [fiyatlar sayfasında](/fiyatlar) görürsünüz. Şimdilik Excel'le devam edecekseniz [Excel ile rezervasyon takibi](/blog/excel-ile-otel-rezervasyon-takibi) yazımız doğru bir çizelge kurmanıza yardım eder.`,
    sss: [
      { s: "Tamamen ücretsiz pansiyon programı var mı?", c: "Birkaç odaya kadar süresiz ücretsiz kullanılabilen programlar vardır. Oda sayısı, kullanıcı ya da modül sınırlarını ve destek koşullarını baştan kontrol edin." },
      { s: "Portisoft ücretsiz mi?", c: "Hayır, ücretli bir programdır. Satın almadan önce programın tamamını ücretsiz deneyebilirsiniz; deneme için kart bilgisi istenmez." },
      { s: "Ücretsiz programla KBS bildirimi yapılır mı?", c: "Programa göre değişir. Program bildirimi desteklemiyorsa misafirlerinizi KBS ekranından elle bildirmeniz gerekir; yükümlülük her durumda işletmenindir." },
    ],
  }),

  m(12, {
    slug: "kanal-yoneticisi-nedir",
    baslik: "Kanal yöneticisi (channel manager) nedir? Küçük oteller için rehber",
    ozet: "Kanal yöneticisi, online satış sitelerindeki müsaitlik ve fiyatı otomatik eşitler, çifte rezervasyonu azaltır. Nasıl çalışır, kime gerekir, kurulumda ne yapılır?",
    resim: "/ekran/oda-planlama.webp",
    etiketler: ["Kanal yöneticisi", "Online satış", "Rehber"],
    videolar: ["kanal-yoneticisi", "kanal-epostalari", "satis-kanallari"],
    icerik: `**Kanal yöneticisi** (channel manager), odalarınızı sattığınız internet siteleriyle otel programınız arasında çalışan köprüdür. Bir siteden rezervasyon geldiğinde o odayı diğer sitelerde kendiliğinden kapatır; siz fiyatı bir kez değiştirirsiniz, bütün sitelere gider.

## Kanal yöneticisi olmadan ne oluyor?
Son deniz manzaralı odanız üç ayrı sitede satışta diyelim. Cumartesi öğlen birinden rezervasyon geldi. Siz resepsiyonda misafirle ilgilenirken diğer iki sitede oda hâlâ açık. Yarım saat sonra aynı oda ikinci kez satılır. Buna **çifte rezervasyon** ya da **overbooking** denir. Sonuç, kapıdaki misafire başka otel aramak ve sitedeki puanınızın düşmesidir.

## Nasıl çalışır?
1. Otel programındaki oda tipleriniz, satış sitelerindeki oda tipleriyle eşleştirilir.
2. Program boş oda sayısını, fiyatı ve en az gece gibi kısıtları sitelere gönderir.
3. Bir siteden rezervasyon gelince programa düşer ve oda planında yerini alır.
4. Kalan müsaitlik bütün sitelerde güncellenir.

Eşitleme çok hızlıdır ama anlık değildir; son odada küçük bir risk her zaman kalır. Yoğun günlerde son bir odayı online satışa kapalı tutmak iyi bir önlemdir.

## Üç yöntemin karşılaştırması
| Yöntem | Artısı | Eksisi | Kime uygun? |
| Her siteye elle girmek | Ek ücret yok | Zaman alır, unutulur | Tek sitede satan küçük pansiyon |
| Rezervasyon e-postalarının programa düşmesi | Rezervasyon elle yazılmaz | Diğer sitelerdeki müsaitliği kapatmaz | Bir iki sitede satan, az odalı tesis |
| Kanal yöneticisi | Müsaitlik ve fiyat iki yönlü eşitlenir | Ek maliyet ve ilk kurulum ister | İki ve daha fazla sitede satan herkes |

## Kurulumdan önce hazırlayın
- **Oda tiplerinizi sadeleştirin.** Aynı fiyata satılan odalar tek tipte toplanırsa eşleştirme kolaylaşır.
- **Fiyatın hangi pansiyon tipini kapsadığını netleştirin.** Oda kahvaltı ile yalnız oda karışmasın.
- **Mevcut rezervasyonları önce programa girin.** Bağlantı açıldığı anda program gerçek müsaitliği bilmelidir.
- **Bağlantıyı sakin bir günde açın.** Bir hafta boyunca siteleri gözle de kontrol edin.

## Komisyonu unutmayın
Kanal yöneticisi rezervasyon sayısını artırmayı kolaylaştırır ama sitelerin komisyonunu azaltmaz. Hangi kanalın komisyon düşüldükten sonra ne bıraktığını raporlardan izleyin. Doğrudan satışı büyütmek için [komisyonsuz rezervasyon alma](/blog/komisyonsuz-otel-rezervasyonu) yazımıza bakın.

Portisoft'ta kanal yöneticisi ve kanal e-postaları [ek modül](/ek-moduller) olarak sunulur. Yalnız bir iki siteyle çalışıyorsanız önce e-posta modülü yetebilir; hangisinin size uyduğunu [birlikte konuşalım](/iletisim).`,
    sss: [
      { s: "Kanal yöneticisi çifte rezervasyonu tamamen bitirir mi?", c: "Büyük ölçüde azaltır ama sıfırlamaz. Aynı dakikada iki siteden son oda satılırsa çakışma olabilir. Yoğun günlerde bir odayı online satışa kapalı tutmak riski düşürür." },
      { s: "Tek bir satış sitesiyle çalışıyorum, bana gerekir mi?", c: "Çoğu zaman hayır. Gelen rezervasyonun programa düşmesi yeterliyse e-postadan otomatik aktarma daha uygun olabilir." },
      { s: "Kanal yöneticisi otel programı olmadan çalışır mı?", c: "Tek başına kullanılabilen kanal yöneticileri vardır. Ancak telefonla ve kapıdan gelen rezervasyonlar da müsaitliği değiştirdiği için otel programına bağlı çalışması daha sağlıklıdır." },
    ],
  }),

  m(11, {
    slug: "konaklama-vergisi-2027",
    baslik: "Konaklama vergisi 2027: oran yüzde kaç, nasıl hesaplanır?",
    ozet: "Konaklama vergisi oranı 31 Aralık 2027'ye kadar %1. Matrah, KDV ile birlikte örnek hesap, faturada gösterim, beyanname günü ve istisnalar.",
    resim: "/video-kapak/15-fatura.jpg",
    etiketler: ["Mevzuat", "Konaklama vergisi", "Fatura"],
    videolar: ["fatura", "fiyatlar"],
    icerik: `**Konaklama vergisi oranı 2027 boyunca %1.** Kanundaki oran %2'dir; 1 Mayıs 2026'da %1'e indirildi. 28 Kasım 2026 tarihli Resmî Gazete'de yayımlanan 12059 sayılı Cumhurbaşkanı Kararı ile %1'lik oran 31 Aralık 2027'ye kadar (bu tarih dahil) uzatıldı.

## Hangi tarihte hangi oran geçerli?
| Hizmetin verildiği tarih | Oran |
| 1 Ocak – 30 Nisan 2026 | %2 |
| 1 Mayıs – 31 Aralık 2026 | %1 |
| 1 Ocak – 31 Aralık 2027 | %1 |
| 1 Ocak 2028 ve sonrası | Yeni karar çıkmazsa %2 |

Oran, rezervasyonun ya da ödemenin değil, **konaklamanın gerçekleştiği tarihe** göre belirlenir.

## Nasıl hesaplanır?
Vergi, KDV hariç konaklama bedeli üzerinden hesaplanır. KDV de aynı bedel üzerinden alınır; konaklama vergisinin üzerine ayrıca KDV eklenmez.

**Örnek 1: KDV hariç fiyat biliniyorsa.** Üç gece, geceliği KDV hariç 4.000 TL:
- Matrah: 3 × 4.000 = 12.000 TL
- KDV (%10): 1.200 TL
- Konaklama vergisi (%1): 120 TL
- Toplam: **13.320 TL**

**Örnek 2: Misafire her şey dahil tek fiyat söylediyseniz.** Toplam 11.100 TL aldınız. Bu tutarın içinde %10 KDV ve %1 konaklama vergisi var:
- Matrah: 11.100 / 1,11 = 10.000 TL
- KDV: 1.000 TL
- Konaklama vergisi: 100 TL

En sık yapılan hata, ikinci durumda önce KDV'yi, sonra kalandan konaklama vergisini ayırmaktır. İkisi de aynı matrahtan hesaplandığı için toplam tek seferde 1,11'e bölünür.

## Neler vergiye girer?
**Girer:** geceleme ile geceleme ile birlikte satılan kahvaltı, yarım ya da tam pansiyon, havuz, spor gibi tesis içi hizmetler.

**Girmez:** otelde kalmayan kişinin yediği yemek, günübirlik havuz ve spa kullanımı, ayrıca faturalanan transfer ve tur gibi tesis dışı hizmetler.

**İstisna örnekleri:** öğrenci yurtlarında öğrencilere verilen hizmetler ve karşılıklılık şartıyla diplomatik temsilcilikler.

## Faturada ve beyannamede
- Vergi, faturada **ayrı satırda** gösterilir. Hizmet verilmeden kesilen faturada gösterilmez.
- Beyanname aylıktır, izleyen ayın **26'sına** kadar elektronik ortamda verilir ve vergi aynı süre içinde ödenir.
- O ay hiç misafiriniz olmasa da beyanname verilmesi gerekir.
- Kalış iki aya yayılıyorsa vergi çıkışın yapıldığı ayın beyannamesine girer.

## Otel programınızdaki oranı kontrol edin
Oran değiştiğinde programınızdaki ayarın da değişmesi gerekir. Portisoft kullanıyorsanız **Tanımlamalar › Otel bilgileri** ekranındaki "Konaklama vergisi (%)" alanının **1** olduğundan emin olun. Fatura keserken KDV ve konaklama vergisi bu orana göre kendiliğinden ayrılır. Hazır faturanın nasıl göründüğünü [fatura kesme videosunda](/egitim-videolari/fatura) izleyebilirsiniz.

*Bu yazı genel bilgilendirme içindir. Kendi durumunuz için mali müşavirinize danışın.*

## Kaynaklar
- [Oranın 31 Aralık 2027'ye uzatılması (12059 sayılı Karar), KPMG Vergi](https://kpmgvergi.com/yayinlar/mali-bultenler/vergi/konaklama-vergisinin-1-olarak-uygulanmasina-iliskin-sure-31-aralik-2027-tarihine-kadar-uzatildi/4533)
- [Oranın %1'e indirilmesi (11263 sayılı Karar), PwC Türkiye](https://www.pwc.com.tr/tr/Hizmetlerimiz/vergi/vergi-bultenleri/2026/konaklama-vergisi-orani-1e-indirildi.pdf)
- [Konaklama vergisi uygulaması ve örnekler, Vergi Merkezi](https://vergimerkezi.com.tr/konaklama-vergisi)`,
    sss: [
      { s: "2027'de konaklama vergisi yüzde kaç?", c: "%1. İndirimli oran 12059 sayılı Cumhurbaşkanı Kararı ile 31 Aralık 2027'ye kadar uzatıldı." },
      { s: "Konaklama vergisi KDV dahil tutardan mı hesaplanır?", c: "Hayır. KDV hariç konaklama bedeli üzerinden hesaplanır ve KDV matrahına eklenmez." },
      { s: "Kahvaltı için konaklama vergisi ödenir mi?", c: "Kahvaltı geceleme ile birlikte satılıyorsa evet, matraha dahildir. Otelde kalmayan birine satılan kahvaltı bu vergiye girmez." },
      { s: "Pansiyonlar da konaklama vergisi öder mi?", c: "Evet. Vergi tesisin büyüklüğüne değil, geceleme hizmeti verilmesine bağlıdır. Öğrenci pansiyonlarında öğrencilere verilen hizmetler istisnadır." },
    ],
  }),

  m(10, {
    slug: "otelde-kimlik-fotokopisi-yasak-mi",
    baslik: "Otelde kimlik fotokopisi alınır mı? KVKK kararı ve doğru giriş işlemi",
    ozet: "KVKK'nın 2025/2120 sayılı ilke kararına göre oteller T.C. kimlik fotokopisi alamaz. Eski fotokopiler ne olacak, kimlik bilgisi nasıl alınacak, KBS nasıl yapılacak?",
    resim: "/ekran/kbs.webp",
    etiketler: ["Mevzuat", "KBS", "KVKK"],
    videolar: ["check-in", "online-on-kayit", "kbs-jandarma-bildirimi"],
    icerik: `**Hayır, alınamaz.** Kişisel Verileri Koruma Kurulu'nun 6 Kasım 2025 tarihli ve 2025/2120 sayılı ilke kararına göre konaklama tesisleri misafirden T.C. kimlik belgesi fotokopisi alma uygulamasına son vermelidir. Karar 9 Aralık 2025'te yayımlandı ve otel, motel, pansiyon ayrımı yapmadan sektörün tamamını ilgilendiriyor.

## Karar ne diyor?
- Misafirin adı, soyadı ve T.C. kimlik numarası **kaydedilebilir**; bunun yasal dayanağı vardır.
- Bilgilerin doğruluğunu kontrol etmek için kimlik belgesini **görmek isteyebilirsiniz**.
- Belgenin **fotokopisini alıp saklamak** gereğinden fazla veri işlemektir ve hukuki dayanağı yoktur.
- Karardan önce alınmış fotokopiler **imha edilmelidir**.
- Uymayan işletmeler hakkında Kişisel Verilerin Korunması Kanunu'nun 18. maddesine göre işlem yapılır.

## Kimlik bildirimi yükümlülüğü sürüyor
Fotokopinin yasaklanması, kimlik bildirimini kaldırmadı. 1774 sayılı Kimlik Bildirme Kanunu'na göre konaklama tesisleri misafirlerini **KBS (Kimlik Bildirim Sistemi)** üzerinden kolluğa bildirmek zorundadır. Bildirimin yapılmaması idari para cezası gerektirir, tekrarında ruhsat iptaline kadar giden yaptırımlar vardır. Ayrıntılar için [KBS nedir](/blog/kbs-kimlik-bildirim-sistemi-nedir) ve [jandarma KBS girişi](/blog/jandarma-kbs-girisi) yazılarımıza bakın.

## Resepsiyonda doğru giriş nasıl yapılır?
1. Misafirden kimliğini **göstermesini** isteyin.
2. Bildirim için gereken bilgileri programa ya da kayıt formuna yazın.
3. Yazdığınız bilgiyi belgeyle karşılaştırın ve kimliği hemen geri verin.
4. Girişi yapın, KBS bildiriminin gittiğini kontrol edin.
5. Aydınlatma metnini resepsiyonda görünür bir yerde bulundurun.

Kimliği rehin tutmak ya da resepsiyonda bekletmek de doğru değildir; bilgiyi alıp belgeyi iade edin.

## Kuyruk oluşmadan bilgi almak
Fotokopi çoğu otelde "sonra yazarız" demenin yoluydu. Yerine iki pratik yöntem var:
- **Online ön kayıt:** Misafire gelmeden önce bir bağlantı gönderirsiniz, bilgilerini kendi telefonundan yazar. Girişte yalnız kimlikle karşılaştırırsınız.
- **Tekrar gelen misafir kaydı:** Daha önce kalmış misafirin bilgisi programda durur, yeniden yazılmaz.

Portisoft'ta ön kayıt bağlantısı WhatsApp ile gönderilir, bilgiler rezervasyona kendiliğinden düşer ve giriş yapınca [KBS bildirimi otomatik gider](/cozumler/kbs-bildirim-programi).

## Elinizde fotokopi dolu klasörler varsa
Klasörleri çöpe atmayın; kimlik bilgisi okunabilir durumda dışarı çıkmamalıdır. Kâğıt kırpma makinesinden geçirin, bilgisayardaki taramaları ve WhatsApp'ta duran kimlik fotoğraflarını da silin. Ne zaman ve nasıl imha ettiğinizi kısa bir tutanağa yazmanız ileride işinize yarar.

*Bu yazı genel bilgilendirme içindir, hukuki danışmanlık yerine geçmez.*

## Kaynaklar
- [İlke kararının tam metni, KVKK](https://www.kvkk.gov.tr/Icerik/8554/turizm-ve-otelcilik-sektorunde-konaklama-hizmeti-alan-kisilerin-t-c-kimlik-belgesi-fotokopisinin-kaydedilmesi-hakkinda-ilke-karari)
- [Kimlik bildirmeme cezası ve itiraz yolları](https://oner.av.tr/konaklama-kimlik-bildirme-cezasi-itiraz/)`,
    sss: [
      { s: "Otel kimliğimin fotokopisini isterse ne yapmalıyım?", c: "Kimliğinizi gösterebilir, bilgilerinizin yazılmasını isteyebilirsiniz. İlke kararına göre otelin T.C. kimlik belgesinin fotokopisini alıp saklamasının hukuki dayanağı yoktur." },
      { s: "Otelde kimlik vermek zorunlu mu, kimlik neden istenir?", c: "Konaklama tesisleri 1774 sayılı Kimlik Bildirme Kanunu gereği kalan herkesi kolluğa bildirmek zorundadır. Bu yüzden giriş yaparken kimlik bilgileriniz istenir; belge gösterilir, bilgiler kaydedilir ve belge geri verilir." },
      { s: "Kimliğini göstermeyen misafiri kabul edebilir miyim?", c: "Tesisin misafirin kimlik bilgilerini doğru şekilde bildirme yükümlülüğü vardır. Bilgiyi doğrulayamadığınız misafirin girişini yapmak sizi yaptırım riskiyle karşı karşıya bırakır." },
      { s: "Kimliğin telefonla fotoğrafını çekip saklamak serbest mi?", c: "Kararın gerekçesi belgenin görüntüsünün kaydedilmesinin gereğinden fazla veri işleme olmasıdır. Bu nedenle kimlik fotoğrafını telefonda ya da WhatsApp'ta saklamaktan da kaçının." },
    ],
  }),

  m(9, {
    slug: "otel-doluluk-orani-adr-revpar-hesaplama",
    baslik: "Otel doluluk oranı, ADR ve RevPAR nasıl hesaplanır? Örneklerle anlatım",
    ozet: "Doluluk oranı, ortalama oda fiyatı (ADR) ve RevPAR formülleri 20 odalı bir otel örneğiyle. Hangi rakam neyi gösterir, fiyat kararı nasıl verilir?",
    resim: "/ekran/rapor-doluluk.webp",
    etiketler: ["Raporlar", "Gelir yönetimi", "Rehber"],
    videolar: ["raporlar", "fiyatlar", "rakip-fiyat-analizi"],
    icerik: `"Otel dolu ama para kalmıyor" cümlesinin cevabı genellikle üç rakamda saklıdır: **doluluk oranı**, **ADR** ve **RevPAR**. Üçünü de bir kâğıt kalemle hesaplayabilirsiniz.

## Formüller
| Rakam | Formül | Neyi gösterir? |
| Doluluk oranı | Satılan oda ÷ satılabilir oda × 100 | Odalarınızın ne kadarı dolu |
| ADR (ortalama oda fiyatı) | Oda geliri ÷ satılan oda | Bir odayı ortalama kaça sattınız |
| RevPAR | Oda geliri ÷ satılabilir oda | Boş odalar dahil, oda başına ne kazandınız |

RevPAR'ı **ADR × doluluk oranı** ile de bulabilirsiniz; sonuç aynıdır.

## Örnek: 20 odalı bir otelin bir haftası
Otelin 20 odası var ve hepsi satışa açık. Bir haftada satılabilir oda sayısı 20 × 7 = **140 oda-gece** eder. O hafta 98 oda-gece satılmış ve odalardan 294.000 TL gelir elde edilmiş olsun.
- Doluluk: 98 ÷ 140 = **%70**
- ADR: 294.000 ÷ 98 = **3.000 TL**
- RevPAR: 294.000 ÷ 140 = **2.100 TL**

## Neden yalnız doluluğa bakmak yanıltır?
Aynı otel ertesi hafta fiyatı kırıp daha çok oda satsın:
| | 1. hafta | 2. hafta |
| Satılan oda-gece | 98 | 126 |
| Doluluk | %70 | %90 |
| ADR | 3.000 TL | 2.200 TL |
| Oda geliri | 294.000 TL | 277.200 TL |
| RevPAR | 2.100 TL | 1.980 TL |

İkinci hafta otel daha dolu görünür ama geliri 16.800 TL daha azdır. Üstelik 28 oda-gece fazladan temizlik, çamaşır ve kahvaltı masrafı vardır. RevPAR bu farkı tek rakamda gösterir.

## Hesaplarken yapılan hatalar
- **Arızalı odayı unutmak.** Tadilattaki odayı satılabilir saymak doluluğu olduğundan düşük gösterir. Hangi yöntemi seçerseniz seçin, her ay aynısını kullanın.
- **Restoran gelirini karıştırmak.** ADR ve RevPAR yalnız oda geliriyle hesaplanır.
- **KDV'li ve KDV'siz tutarı karıştırmak.** Karşılaştırmanın anlamlı olması için hep aynı yöntemi kullanın.
- **Komisyonu görmezden gelmek.** Online siteden 3.000 TL'ye satılan oda, komisyon %15 ise size 2.550 TL bırakır.

## Bu rakamlarla nasıl karar verirsiniz?
- **Doluluk yüksek, ADR düşük:** Fiyatınız talebin altında kalmış olabilir. Önce hafta sonu ve bayram fiyatlarını artırmayı deneyin.
- **Doluluk düşük, ADR yüksek:** Hafta içi için en az gece şartını gevşetin ya da uzun konaklamaya avantaj verin.
- **İkisi de düşük:** Sorun fiyatta değil, görünürlüktedir. Fotoğraflara, yorumlara ve satış kanallarına bakın.
- **Geçen yılla karşılaştırın.** Ağustosu temmuzla değil, geçen yılın ağustosuyla kıyaslayın.

Portisoft'ta doluluk ve ortalama oda fiyatı gece gece, geçen yılla karşılaştırmalı olarak raporlanır. Nasıl göründüğünü [raporlar videosunda](/egitim-videolari/raporlar) izleyebilir, fiyatları toplu değiştirmek için [fiyat ve müsaitlik videosuna](/egitim-videolari/fiyatlar) bakabilirsiniz.`,
    sss: [
      { s: "Doluluk oranı nasıl hesaplanır?", c: "Satılan oda sayısını satılabilir oda sayısına bölüp 100 ile çarpın. 20 odanın 14'ü doluysa doluluk oranı %70'tir." },
      { s: "Otelcilikte ADR ne demek?", c: "ADR (Average Daily Rate), satılan oda başına ortalama gecelik fiyattır. Oda gelirinin satılan oda sayısına bölünmesiyle bulunur." },
      { s: "ADR ile RevPAR arasındaki fark nedir?", c: "ADR yalnız satılan odaların ortalama fiyatıdır. RevPAR boş odaları da hesaba katar, bu nedenle ADR'den yüksek olamaz." },
      { s: "İyi bir doluluk oranı yüzde kaçtır?", c: "Tek bir doğru rakam yoktur; bölgeye, sezona ve tesis türüne göre değişir. Kendi geçen yılınızla ve RevPAR'ınızla karşılaştırmak daha sağlıklı sonuç verir." },
    ],
  }),

  m(8, {
    slug: "otelde-gun-sonu-nasil-yapilir",
    baslik: "Otelde gün sonu (night audit) nasıl yapılır? Adım adım kontrol listesi",
    ozet: "Otel gün sonu işlemi: açık giriş-çıkışlar, kasa sayımı, vardiya teslimi, KBS kontrolü ve günü kapatma. Küçük oteller için yazdırılabilir kontrol listesi.",
    resim: "/ekran/gunsonu.webp",
    etiketler: ["Gün sonu", "Kasa", "Ön büro"],
    videolar: ["kasa-ve-gun-sonu", "check-out", "gunluk-kontrol-listesi"],
    icerik: `**Gün sonu** (night audit), otelde o günün işlerinin kontrol edilip kapatılması ve programın ertesi güne geçirilmesidir. Büyük otellerde bunu gece denetçisi yapar. Küçük bir otelde ise akşam vardiyasındaki kişi on dakikada bitirebilir; yeter ki sıra belli olsun.

## Gün sonu neden önemli?
- Kasadaki fark **aynı gün** bulunur. Üç gün sonra kimse 500 liranın nereye gittiğini hatırlamaz.
- Çıkışı yapılmamış oda ertesi gün dolu görünmez, satış kaçmaz.
- Bildirilmemiş misafir kalmaz.
- Doluluk ve gelir raporları doğru çıkar.

## Adım adım gün sonu
### 1. Açık işleri kapatın
Bugün gelmesi gereken herkes geldi mi? Gelmeyenleri arayın, sonra "gelmedi" (no show) ya da iptal olarak işleyin. Bugün çıkması gerekip hâlâ görünen misafirin ya çıkışını yapın ya da konaklamasını uzatın.

### 2. Folyoları kontrol edin
Çıkış yapanların bakiyesi sıfır mı? Restoran, minibar ve transfer gibi ekstralar odanın hesabına yazıldı mı?

### 3. Kasayı sayın
Önce parayı sayın, sonra ekrandaki rakama bakın. Sırayı tersine çevirirseniz sayım kendiliğinden ekrandaki rakama benzer.

**Kasa = devreden nakit + nakit tahsilat + kasaya giriş − gider − bankaya yatan**

Örnek: 2.000 TL devir, 14.500 TL nakit tahsilat, 1.200 TL gider ve bankaya yatırılan 10.000 TL varsa kasada 5.300 TL olmalıdır.

### 4. Kartı ve havaleyi ayrı kontrol edin
POS cihazının gün sonu toplamı ile programdaki kart tahsilatı aynı olmalı. Havaleleri banka hareketinden doğrulayın; bu tutarlar nakit kasaya girmez.

### 5. KBS bildirimlerini kontrol edin
Bugün giriş yapan herkes bildirildi mi, kimlik bilgisi eksik kalan var mı? Ayrıntısı için [KBS rehberine](/blog/kbs-kimlik-bildirim-sistemi-nedir) bakın.

### 6. Raporu alın ve günü kapatın
Günün özetini yazdırın ya da dosya olarak saklayın, kasa teslim fişini imzalatın ve programda günü kapatın.

## Yazdırılabilir kontrol listesi
- Gelmeyen rezervasyonlar işlendi
- Çıkışı geçen misafir kalmadı
- Açık adisyon yok
- Nakit sayıldı, fark yazıldı
- POS toplamı programla aynı
- Havaleler doğrulandı
- KBS'de bekleyen kayıt yok
- Yarın gelecekler listesi yazdırıldı
- Kasa teslim fişi imzalandı
- Gün kapatıldı

## Kasada fark çıkarsa
Önce ödeme türüne bakın: en sık neden, kartla alınan ödemenin nakit girilmesidir. Sonra gün içindeki giderleri kontrol edin; fişi yazılmamış bir market alışverişi olabilir. Bulamadığınız farkı gizlemeyin, açıklamasıyla kaydedin. Fark aynı vardiyada tekrarlanıyorsa konuşulması gereken bir konu vardır.

## Vardiyalı çalışıyorsanız
Tek kasayı üç kişi kullanıyorsa farkın kimden kaynaklandığı bilinmez. Her kullanıcı kendi aldığı ödemeden sorumlu olsun ve vardiyası bitince kasasını teslim etsin.

Portisoft'ta gün sonu ekranı açık işleri kendisi listeler, her kullanıcının kasasını ayrı kapatır ve unutulursa akşam hatırlatır. Tamamını [kasa ve gün sonu videosunda](/egitim-videolari/kasa-ve-gun-sonu) görebilir, [demo otelde](/demo-otel) kendiniz deneyebilirsiniz.`,
    sss: [
      { s: "Gün sonu saat kaçta yapılır?", c: "Çoğu otelde son girişlerden sonra, gece 23.00 ile 02.00 arasında yapılır. Önemli olan her gün aynı düzende yapılmasıdır." },
      { s: "Night audit ne demek?", c: "Gece denetimi demektir. Otelde günün hesaplarının kontrol edilip iş gününün kapatılması işlemidir; Türkçede gün sonu denir." },
      { s: "Gün sonu alınmazsa ne olur?", c: "Açık kalan giriş ve çıkışlar ertesi günün listesini bozar, kasa farkının nedeni bulunamaz ve raporlar yanlış çıkar." },
    ],
  }),

  m(7, {
    slug: "komisyonsuz-otel-rezervasyonu",
    baslik: "Komisyonsuz otel rezervasyonu nasıl alınır? Doğrudan satışı artırmanın 8 yolu",
    ozet: "Küçük otel ve pansiyonlar için doğrudan rezervasyon rehberi: web sitesi, rezervasyon motoru, Google İşletme Profili, WhatsApp ve tekrar gelen misafir.",
    resim: "/video-kapak/N11-web-rezervasyon-motoru.jpg",
    etiketler: ["Online satış", "Doluluk", "Pazarlama"],
    videolar: ["web-rezervasyon-motoru", "misafir-mesajlari", "satis-kanallari"],
    icerik: `Online satış siteleri yeni misafir bulmak için değerlidir, ama her rezervasyondan pay alır. Amaç bu siteleri bırakmak değil, sizi zaten tanıyan misafirin **doğrudan sizden** rezervasyon yapmasını sağlamaktır.

## Önce rakamı görün
Örnek olarak komisyonun %15 olduğunu düşünelim. Yılda 1.000 geceyi geceliği 3.000 TL'den online sitelerden satan bir tesis:
- Toplam satış: 3.000.000 TL
- Komisyon: **450.000 TL**
- Bu gecelerin yalnız beşte biri doğrudan gelseydi: **90.000 TL** otelde kalırdı

Kendi komisyon oranınızı ve gece sayınızı koyarak aynı hesabı yapın. Hangi kanalın ne getirdiğini görmek için her rezervasyonun kanalını kaydetmeniz gerekir.

## 1. Google İşletme Profili'ni eksiksiz doldurun
Otelinizin adını arayan kişi önce haritadaki kartınızı görür. Telefon, web sitesi, güncel fotoğraflar ve doğru konum burada olmalı. Ücretsizdir ve çoğu küçük tesis için en hızlı sonuç veren adımdır.

## 2. Web sitenizde fiyat ve müsaitlik gösterin
"Fiyat için arayın" yazan site, misafiri fiyatı gösteren siteye geri gönderir. Sitenize bir **rezervasyon motoru** koyduğunuzda misafir tarihini seçer, boş odayı ve fiyatı görür, rezervasyonunu gece yarısı bile yapar.

## 3. Doğrudan gelene küçük bir avantaj verin
Geç çıkış, ücretsiz otopark, karşılama ikramı ya da oda yükseltme gibi avantajlar komisyondan ucuza gelir. Fiyat farkı yapacaksanız satış siteleriyle olan sözleşmenizdeki fiyat şartlarını önce okuyun.

## 4. Telefonu ve WhatsApp'ı satış kanalı gibi yönetin
Hızlı cevap veren kazanır. Hazır mesajlarınız olsun: fiyat, konum, iptal koşulu. Telefonda "düşünüp arayacağım" diyene opsiyon verin ve süresi dolmadan siz arayın.

## 5. Kalan misafiri geri çağırın
En ucuz rezervasyon, daha önce kalmış misafirinkidir. Çıkıştan sonra teşekkür edin, sezon açılmadan önce haber verin. Tanıtım mesajı göndermek için misafirin **önceden onayını** almanız gerektiğini unutmayın.

## 6. Yorum isteyin
Memnun ayrılan misafir çoğu zaman yorum yazmayı akıl etmez. Çıkıştan bir gün sonra gönderilen kısa bir bağlantı yeter. Olumsuz yorumlara da sakin ve kısa cevap verin; o cevabı asıl okuyanlar gelecekteki misafirlerinizdir.

## 7. Bölgenizi anlatan içerik yazın
"Avşa'da sakin plajlar" ya da "Çocukla nereye gidilir?" gibi yazılar, otel aramadan önce tatil yeri araştıran kişiyi sitenize getirir. Ayda bir iyi yazı, her gün paylaşılan bir görselden daha uzun ömürlüdür.

## 8. Otelinizin adını reklamla koruyun
Adınızı aratan misafirin karşısına satış sitelerinin reklamı çıkabilir. Kendi adınız için verilen küçük bütçeli bir Google reklamı, bu misafiri sitenize getirmenin uygun yollarından biridir.

## Nereden başlamalı?
İlk hafta Google profilinizi tamamlayın ve yorum istemeye başlayın. İlk ay sitenize rezervasyon motorunu ekleyin. Sonra her ay doğrudan gelen rezervasyonların payına bakın ve yalnız bu oranı büyütmeye çalışın.

Portisoft'un [web rezervasyon motoru](/ek-moduller) sitenize bir bağlantıyla eklenir; gelen rezervasyon oda planına kendiliğinden düşer. Web siteniz yoksa ya da eskidiyse [web tasarım](/web-tasarim) sayfamıza bakın. Online siteleri de birlikte yönetmek için [kanal yöneticisi nedir](/blog/kanal-yoneticisi-nedir) yazımızı okuyun.`,
    sss: [
      { s: "Online satış sitelerinden tamamen çıkmalı mıyım?", c: "Genellikle hayır. Bu siteler sizi tanımayan misafiri getirir. Hedef, ikinci kez gelen ve adınızı bilen misafirin doğrudan size ulaşmasıdır." },
      { s: "Rezervasyon motoru nedir?", c: "Web sitenizde misafirin tarih seçip boş odayı ve fiyatı görerek kendi başına rezervasyon yaptığı ekrandır." },
      { s: "Kendi sitemden online ödeme alabilir miyim?", c: "Evet. Portisoft'un rezervasyon motorunda otelde ödeme, kapora ya da tamamını online ödeme seçenekleri vardır; online ödeme için iyzico veya PayTR hesabı gerekir." },
    ],
  }),

  m(6, {
    slug: "excel-ile-otel-rezervasyon-takibi",
    baslik: "Excel otel rezervasyon takip programı: çizelge nasıl yapılır, ne zaman yetmez?",
    ozet: "Pansiyon ve küçük oteller için Excel rezervasyon takip çizelgesi: hangi sütunlar olmalı, çakışma nasıl bulunur, Excel'den otel programına ne zaman geçilir?",
    resim: "/ekran/rezervasyon.webp",
    etiketler: ["Excel", "Rezervasyon", "Pansiyon programı"],
    videolar: ["yeni-rezervasyon", "oda-tipleri-ve-odalar", "room-plan"],
    icerik: `Birkaç odalı bir pansiyonda iyi kurulmuş bir Excel ya da Google Tablolar dosyası, rezervasyon defterinden çok daha iyidir. Bu yazıda çizelgeyi nasıl kuracağınızı ve hangi noktada yetersiz kalacağını anlatıyoruz.

## Çizelgede olması gereken sütunlar
Her rezervasyon **tek satır** olsun. Odaları yan yana, günleri alt alta yazıp hücre boyamak ilk bakışta güzel durur ama toplam almayı ve aramayı imkânsız hâle getirir.
| Sütun | Örnek | Neden gerekli? |
| A: Oda | 104 | Çakışma kontrolü |
| B: Giriş | 10.07.2027 | Tarih biçiminde yazın |
| C: Çıkış | 13.07.2027 | Tarih biçiminde yazın |
| D: Misafir | Ad soyad | Arama |
| E: Telefon | 05xx | Teyit için |
| F: Gecelik fiyat | 3.000 | Toplam hesabı |
| G: Kapora | 2.000 | Kalan hesabı |
| H: Kanal | Telefon | Komisyon takibi |
| I: Durum | Kesin / Opsiyon / İptal | Yalnız geçerli kayıtları saymak |

## İşinizi görecek üç formül
Formüller Türkçe Excel içindir ve ikinci satıra yazılır, sonra aşağı doğru çekilir.

**Gece sayısı:** =C2-B2

**Kalan ödeme:** =(C2-B2)*F2-G2

**Çakışma uyarısı:** =EĞER(I2="İptal";"";EĞER(ÇOKEĞERSAY(A:A;A2;B:B;"<"&C2;C:C;">"&B2;I:I;"<>İptal")>1;"ÇAKIŞMA";""))

Son formül, aynı odada tarihleri birbirine değen başka bir geçerli kayıt varsa uyarır. Bir misafirin çıktığı gün diğerinin girmesi çakışma sayılmaz.

## Dosyayı korumak için
- Dosyayı bulutta tutun; tek bilgisayarda duran dosya, bilgisayarla birlikte gider.
- Haftada bir tarihli kopya alın.
- Dosyaya **T.C. kimlik numarası yazmayın.** Herkesin açabildiği bir çizelge kimlik bilgisi için uygun yer değildir.
- Durum sütununda açılır liste kullanın; "iptal", "İptal" ve "iptl" ayrı ayrı yazılırsa formül çalışmaz.

## Excel ne zaman yetmez?
Aşağıdakilerden ikisi size uyuyorsa çizelge artık zaman kazandırmıyor, zaman alıyordur:
- Aynı dosyayı iki kişi birden değiştiriyor
- Telefondan bakmak zor geliyor
- Kimlik bildirimini ayrıca elle yapıyorsunuz
- Kasa ve kapora başka bir dosyada
- Oda değişimi olunca birkaç satırı elle düzeltiyorsunuz
- Online sitelerden gelen rezervasyonları kopyalıyorsunuz

Excel çakışmayı siz yazdıktan **sonra** gösterir. Otel programı ise dolu odaya rezervasyon girilmesini baştan engeller.

## Excel'den otel programına geçiş
İyi haber: düzgün tutulmuş bir çizelge, geçişi çok kolaylaştırır. Her rezervasyon tek satırdaysa dosyanız olduğu gibi aktarılabilir. Portisoft'ta gelecek rezervasyonlarınızı Excel ya da CSV dosyasından biz aktarırız, bunun için ücret almayız.

Önce [demo otelde](/demo-otel) oda planının nasıl çalıştığına bakın. Küçük tesisler için hazırladığımız [pansiyon programı](/cozumler/pansiyon-programi) sayfası ve [ücretsiz otel programı](/blog/ucretsiz-otel-programi) yazımız da karar vermenize yardımcı olur.`,
    sss: [
      { s: "Excel'de otel rezervasyon takibi ücretsiz mi?", c: "Google Tablolar ve Excel'in web sürümü ücretsiz kullanılabilir. Küçük bir pansiyon için başlangıçta yeterli olur." },
      { s: "Excel'de aynı odanın iki kez satıldığını nasıl anlarım?", c: "Oda, giriş ve çıkış sütunlarını karşılaştıran ÇOKEĞERSAY formülü aynı tarihlerdeki ikinci kaydı gösterir. Formülü yazının içinde bulabilirsiniz." },
      { s: "Excel dosyamı otel programına aktarabilir miyim?", c: "Evet. Portisoft'ta rezervasyon ve oda listeleri Excel ya da CSV dosyasından aktarılabilir; aktarımı ekibimiz ücretsiz yapar." },
    ],
  }),
  m(16, {
    slug: "pansiyon-otel-acmak-icin-gerekenler",
    baslik: "Pansiyon veya otel açmak için gerekenler: belgeler ve adımlar (2027)",
    ozet: "Pansiyon, butik otel ya da apart açmak için gerekli belgeler: belediye ruhsatı, itfaiye raporu, turizm işletmesi belgesi süresi, KBS, TGA ve açılış listesi.",
    resim: "/video-kapak/01-otel-bilgileri.jpg",
    etiketler: ["Mevzuat", "Pansiyon açmak", "Rehber"],
    videolar: ["otel-bilgileri", "oda-tipleri-ve-odalar", "kbs-jandarma-bildirimi"],
    icerik: `Pansiyon ya da otel açmak için iki ana izin gerekir: yetkili idareden (belediye ya da il özel idaresi) **işyeri açma ve çalışma ruhsatı**, ardından Kültür ve Turizm Bakanlığı'ndan **turizm işletmesi belgesi**. Bunların yanında itfaiye raporu, vergi kaydı ve kimlik bildirim sistemi kaydı vardır. Sıra önemlidir; önce yerin uygunluğunu öğrenin, sonra para harcayın.

## Önce tesis türünüzü belirleyin
Turizm işletmesi belgesinde her türün oda şartı farklıdır:
| Tür | Oda sayısı | Kısaca |
| Pansiyon | 5 – 25 | Yönetimi basit, sınıfsız tesis |
| Butik otel | 10 – 60 | Mimarisi ve hizmetiyle özgün tesis |
| Apart otel | En az 10 | Mutfaklı birimler |
| 1 yıldızlı otel | En az 10 | Yıldız arttıkça şartlar artar |
| Kırsal turizm tesisi | En az 5 | Köy evi, çiftlik evi, yayla evi |

## Adım adım açılış
### 1. Binanın uygun olduğunu öğrenin
Kira sözleşmesini imzalamadan önce ruhsat birimine gidin. Yapı kullanma izninin (iskân) konaklamaya uygun olup olmadığını ve imar durumunu sorun. En pahalı hata, uygun olmayan binaya tadilat yapmaktır.

### 2. Vergi kaydını açın
Şahıs ya da şirket olarak mükellefiyet açtırın. Konaklama vergisi de ödeyeceğinizi muhasebecinize baştan söyleyin; ayrıntısı [konaklama vergisi](/blog/konaklama-vergisi-2027) yazımızda.

### 3. İtfaiye raporunu alın
Konaklama tesislerinde yangın güvenliği artık en sıkı denetlenen konudur. Raporu olmayan tesislere tanınan son süre 31 Mayıs 2026'da doldu; rapor sunamayan işyeri faaliyetten men edilir, ruhsatı iptal edilir. Tadilat planını itfaiyenin istediklerini öğrendikten sonra yapın.

### 4. İşyeri açma ve çalışma ruhsatını alın
İstenen evrak ilden ile değişir, ama listede genellikle şunlar bulunur:
- Tapu ya da kira sözleşmesi
- Yapı kullanma izin belgesi
- İtfaiye raporu
- Vergi levhası
- Binanın krokisi, gerekiyorsa kat maliklerinin onayı

### 5. Turizm işletmesi belgesine başvurun
Başvuru **yalnız e-Devlet üzerinden** yapılır. Ruhsatın yanında geçerli Sürdürülebilirlik Programı belgesi, ortak alanda müzik çalıyorsanız müzik lisansı belgesi de istenir.

**Süre:** Ruhsat tarihinden itibaren **altı ay** içinde belgeyi almanız gerekir. 18 Aralık 2026'da Meclis'e sunulan bir kanun teklifi bu süreyi bir yıla çıkarmayı öngörüyor; yazının tarihinde teklif henüz yasalaşmamıştı. Süre başvuru için değil belgeyi almak içindir, bu yüzden son aya bırakmayın.

### 6. KBS kaydını yaptırın
İlk misafirden önce kimlik bildirimini yapabiliyor olmalısınız. Tesisiniz polis bölgesindeyse emniyete, jandarma bölgesindeyse karakola başvurun. [Jandarma KBS girişi](/blog/jandarma-kbs-girisi) yazımız adımları anlatıyor.

### 7. TGA veri bildirimine hazırlanın
Konaklama tesisleri her ay doluluk verisi bildirir. Nasıl yapıldığını [TGA veri bildirimi](/blog/tga-veri-bildirimi-nedir) yazımızda bulabilirsiniz.

## "Basit konaklama belgesi" alabilir miyim?
Yeni açılan tesisler için **hayır.** Bu belge, ruhsatını 28 Temmuz 2021'den önce almış tesislere geçiş çözümü olarak verildi ve yeni başvuru alınmıyor. İnternetteki birçok eski yazı hâlâ bu belgeyi anlatır, dikkat edin.

Basit konaklama belgeli bir tesisi **devralmayı** düşünüyorsanız daha da dikkatli olun: 26 Ağustos 2026'dan beri bu belge, miras ve ölüme bağlı tasarruf dışında devredilemiyor. Devir parasını ödemeden önce il kültür ve turizm müdürlüğüne sorun.

## Evimi günlük kiraya versem?
Tek bir daireyi ya da evi kısa süreli kiralamak pansiyonculuk değildir, ayrı kurala bağlıdır. 100 günden kısa kiralamalar için **turizm amaçlı konut izin belgesi** gerekir; başvuru e-Devlet'ten yapılır ve kiralamaya belge alınmadan başlanamaz.

## Bütçede unutulan kalemler
- Yangın algılama, kaçış ve söndürme donanımı
- Sürdürülebilirlik belgesi denetimi ve yıllık müzik lisansı
- Belge ücretleri ve harçlar (her yıl değişir)
- Çarşaf ve havluda oda başına en az üç takım
- İlk yardım eğitimi alan personel
- Fotoğraf çekimi, web sitesi ve ilk sezonun reklamı

## Açılıştan bir ay önce
1. Odaları numaralandırın, oda tiplerini ve fiyatları belirleyin.
2. Otel programınızı kurun, bir hafta deneme kaydıyla çalışın.
3. KBS'ye girip tesisinizin ve yetkinizin göründüğünü kontrol edin.
4. Google İşletme Profilinizi açın; onay zaman alabilir.
5. İptal, giriş saati ve kapora koşullarını yazılı hâle getirin.

Portisoft'ta oda tiplerinizi ve odalarınızı biz tanımlarız, kurulum ücreti yoktur. Yeni açılan küçük tesisler için [pansiyon programı](/cozumler/pansiyon-programi) sayfasına ve [fiyatlara](/fiyatlar) bakabilirsiniz.

*Bu yazı 23 Aralık 2026 tarihli bilgilerle hazırlanmış genel bir rehberdir. Başvurudan önce belediyenizden ve il kültür ve turizm müdürlüğünden güncel listeyi alın.*

## Kaynaklar
- [Doğrudan turizm işletmesi belgesi talebi, Kültür ve Turizm Bakanlığı](https://yigm.ktb.gov.tr/TR-456732/dogrudan-turizm-isletmesi-belgesi-talebi.html)
- [Turizm tesisi tür ve sınıfları, Kültür ve Turizm Bakanlığı](https://yigm.ktb.gov.tr/TR-456751/turizm-tesisi-tur-ve-siniflari.html)
- [Basit konaklama turizm işletmesi belgesi, Kültür ve Turizm Bakanlığı](https://yigm.ktb.gov.tr/TR-456750/basit-konaklama-turizm-isletmesi-belgesi.html)
- [Altı aylık belge süresi, Muğla Ticaret ve Sanayi Odası](https://www.mutso.org.tr/duyurular/2634-sayili-kanunda-yapilan-degisiklikler/)
- [Süreyi bir yıla çıkaran kanun teklifi, Bloomberg HT](https://www.bloomberght.com/turizme-ve-sinema-filmlerine-iliskin-kanun-teklifi-tbmm-de-3798250)
- [İtfaiye raporu ve ruhsat iptali, Alomaliye](https://www.alomaliye.com/2026/01/10/konaklama-tesislerinde-yangin-uygunlugu-itfaiye-raporu-sunulamazsa-ruhsat-iptali-ve-kapatma/)
- [Basit konaklama belgesinin devri, Alomaliye](https://www.alomaliye.com/2026/08/26/basit-konaklama-ve-plaj-isletmeleri-yonetmeliginde-degisiklik/)`,
    sss: [
      { s: "Pansiyon açmak için kaç oda gerekir?", c: "Turizm işletmesi belgeli pansiyonlarda oda sayısı 5 ile 25 arasındadır. Butik otel için en az 10 oda gerekir." },
      { s: "Pansiyon açmak için nereye başvurulur?", c: "Önce işyeri açma ve çalışma ruhsatı için belediyeye, belediye sınırı dışındaysanız il özel idaresine başvurulur. Ruhsattan sonra turizm işletmesi belgesi başvurusu e-Devlet üzerinden Kültür ve Turizm Bakanlığı'na yapılır." },
      { s: "Turizm işletmesi belgesi ne kadar sürede alınmalı?", c: "Aralık 2026 itibarıyla ruhsat tarihinden sonra altı ay içinde. Süreyi bir yıla çıkaran kanun teklifi Meclis'e sunuldu; güncel durumu başvurudan önce kontrol edin." },
      { s: "Pansiyon açmak ne kadara mal olur?", c: "Tek bir rakam vermek yanıltıcı olur. Maliyeti en çok binanın durumu, yangın güvenliği eksikleri ve oda sayısı belirler. Önce itfaiye ve belediyeden eksik listesini alıp teklifleri ona göre toplayın." },
    ],
  }),

  m(5, {
    slug: "jandarma-kbs-girisi",
    baslik: "Jandarma KBS girişi nasıl yapılır? Oteller için adım adım kullanım",
    ozet: "Jandarma KBS'ye e-Devlet ile giriş, misafir ekleme, çıkış yapma, personele yetki verme ve web servis şifresi alma. Sık görülen hatalar ve çözümleri.",
    resim: "/video-kapak/14-kbs-jandarma-bildirimi.jpg",
    etiketler: ["KBS", "Mevzuat", "Ön büro"],
    videolar: ["kbs-jandarma-bildirimi", "check-in", "check-out"],
    icerik: `Tesisiniz jandarma bölgesindeyse misafirlerinizi **Jandarma KBS** üzerinden bildirirsiniz. Giriş, tesis şifresiyle değil **kişinin kendi e-Devlet şifresiyle** yapılır. Bu yazıda ilk girişten otel programı bağlantısına kadar adımları sırayla anlatıyoruz.

## Jandarma mı, emniyet mi?
Hangi sisteme bağlı olduğunuzu tesisin adresi belirler. Şehir merkezleri genellikle polis, köy ve birçok kıyı bölgesi jandarma sorumluluğundadır. Emin değilseniz en yakın karakola sorun. İki sistem birbirinden ayrıdır; birine yaptığınız bildirim diğerine geçmez.

## KBS'ye ilk giriş
1. e-Devlet'te "Kimlik Bildirim Sistemi" hizmetini ya da jandarma.gov.tr/kbs adresini açın.
2. "Yetkili Girişi"ne basın, T.C. kimlik numaranız ve e-Devlet şifrenizle girin.
3. Yetkili olduğunuz tesisi listeden seçin.
4. "İletişim Bilgileri" bölümünü doldurun.
5. "Tesis Bilgisi" ekranında kapasite ve adresin doğru olduğunu kontrol edin.

Listede tesisiniz yoksa henüz yetkilendirilmemişsinizdir. Tesis yetkilisini yalnız sorumlu jandarma karakolu tanımlar.

## Misafir girişi bildirme
1. Soldaki menüden "Konaklayanlar"ı açın, "Yeni Ekle"ye basın.
2. Misafirin türünü seçin: T.C. vatandaşı, yabancı kimlik numarası olan yabancı ya da yabancı.
3. T.C. vatandaşında kimlik numarasını yazıp "Ara" deyin, gelen adı kimlikle karşılaştırın. Pasaportla gelen yabancıda bilgileri elle girin.
4. Oda numarasını, giriş tarihini, varsa araç plakasını ve telefonu yazın.
5. "Kaydet Gönder"e basın.

Odada kalmayan günübirlik misafir için konaklama şeklini "günübirlik" seçin; oda numarası istenmez.

## Çıkış bildirme
Listede misafirin satırındaki "Çıkış Yap" bağlantısına basın, çıkış nedenini ve saatini seçip onaylayın. Çıkışı unutulan misafir, sistemde hâlâ tesisinizde kalıyor görünür. Denetimde en sık karşılaşılan eksiklerden biri budur.

## Personele yetki verme
Resepsiyonistin sizin e-Devlet şifrenizi kullanması gerekmez, kullanmamalıdır da. "Yetkili Kullanıcı" menüsünden çalışanı T.C. kimlik numarasıyla ekleyin ve yetkisini seçin: yalnız konaklayan, yalnız personel ya da ikisi. İşten ayrılan kişi silinmez, durumu **pasif** yapılır. Bunu ayrıldığı gün yapın.

## Web servis şifresi nasıl alınır?
Bildirimi otel programından otomatik göndermek için **web servis** bağlantısı gerekir:
1. Yetkili kişi KBS'ye kendi e-Devlet şifresiyle bir kez girer.
2. "Web Servis İşlemleri" menüsünü açar.
3. Programın kullanacağı sabit IP adresini ve belirlediği şifreyi yazar.
4. Otel programına tesis kodu, T.C. kimlik numarası ve **bu yeni şifre** girilir.

En sık karıştırılan nokta şudur: programa e-Devlet şifresi değil, web servis şifresi yazılır. IP, kimlik numarası ve şifreden biri uyuşmazsa bildirim gitmez.

## Sık görülen sorunlar
| Sorun | Olası neden | Ne yapmalı? |
| Tesis listede yok | Yetki tanımlanmamış | Sorumlu karakola başvurun |
| "Konaklayanlar" menüsü görünmüyor | Yetki türü eksik | Tesis yetkilisi ya da karakol düzeltir |
| Kayıt düzeltilemiyor | Alan kilitli | Kaydı silip yeniden ekleyin |
| Giriş tarihi kabul edilmiyor | 72 saatten eski | Karakolla görüşün |
| Çıkış tarihi kabul edilmiyor | 3 günden eski | Karakolla görüşün |
| Programdan bildirim gitmiyor | IP ya da şifre farklı | Web Servis İşlemleri'ndeki bilgiyi karşılaştırın |

## Bildirimi otomatik yapmak
Jandarma bölgesindeki tesislerde Portisoft'a web servis bilgileri bir kez girilir; otomatik bildirim açıldığında giriş ve çıkışlar kendiliğinden gönderilir. Kimliği eksik ya da bildirilememiş misafir ayrı listede görünür. Emniyet bölgesinde bildirim, resepsiyon bilgisayarındaki tarayıcı eklentisiyle yapılır. Ayrıntılar [KBS bildirim programı](/cozumler/kbs-bildirim-programi) sayfamızda.

Yükümlülüğün kendisi için [KBS nedir](/blog/kbs-kimlik-bildirim-sistemi-nedir), kimlik fotokopisi konusunda [KVKK kararı](/blog/otelde-kimlik-fotokopisi-yasak-mi) yazılarımıza bakın.

*Ekran ve menü adları Jandarma'nın yayımladığı kılavuza göredir; sistem güncellendikçe küçük farklar olabilir.*

## Kaynaklar
- [KBS Tesis kullanım kılavuzu, Jandarma Genel Komutanlığı (PDF)](https://www.jandarma.gov.tr/kurumlar/jandarma.gov.tr/Jandarma/Uygulamalar/KBS/KBS_Tesis_2_Uygulama_TD.pdf)
- [KBS Tesis yenilikleri, Jandarma Genel Komutanlığı (PDF)](https://www.jandarma.gov.tr/kurumlar/jandarma.gov.tr/Jandarma/Uygulamalar/KBS/KBS_Tesis_2_Yenilikler.pdf)`,
    sss: [
      { s: "Jandarma KBS'ye hangi şifreyle girilir?", c: "Kişinin kendi T.C. kimlik numarası ve e-Devlet şifresiyle girilir. Tesis için ortak bir kullanıcı adı ve şifre yoktur." },
      { s: "KBS web servis şifresi nedir?", c: "Otel programının KBS'ye bağlanırken kullandığı ayrı şifredir. KBS içindeki Web Servis İşlemleri menüsünden, sabit IP adresiyle birlikte tanımlanır." },
      { s: "Geçmiş tarihli misafir girişi bildirilebilir mi?", c: "Kılavuza göre giriş tarihi en fazla 72 saat, çıkış tarihi en fazla 3 gün geriye yazılabilir. Daha eskisi için sorumlu karakola başvurulur. Bildirimi yine de misafir girer girmez yapın." },
      { s: "Kendi personelimi de bildirmem gerekir mi?", c: "Evet. Oteller ve pansiyonlar hem konaklayanları hem çalışanları bildirir. Çalışanlar için ayrı bir menü vardır." },
    ],
  }),

  m(4, {
    slug: "tga-veri-bildirimi-nedir",
    baslik: "TGA veri bildirimi nedir? Oteller için Merkezi Turizm Veri Tabanı rehberi",
    ozet: "Konaklama tesisleri için TGA veri bildirimi: kimler yapar, hangi veriler gider, ayın 15'i kuralı, elle giriş ve otel programından API ile gönderim.",
    resim: "/video-kapak/N07-tga-turizm-bildirimi.jpg",
    etiketler: ["TGA", "Mevzuat", "Raporlar"],
    videolar: ["tga-turizm-bildirimi", "raporlar", "otel-bilgileri"],
    icerik: `**TGA veri bildirimi**, konaklama tesislerinin doluluk ve misafir sayılarını **Merkezi Turizm Veri Tabanı**'na aktarmasıdır. Kültür ve Turizm Bakanlığı'nın 16 Nisan 2026 tarihli ve 2026/1 sayılı genelgesiyle zorunlu hâle geldi. Sistemi Türkiye Turizm Tanıtım ve Geliştirme Ajansı (TGA) yürütür.

## Kimler bildirim yapar?
Genelge konaklama tesislerini ve bu tesislere program sağlayan yazılım firmalarını kapsar. Küçük tesisler için ayrı bir muafiyet belirtilmemiştir; pansiyonunuz varsa kendinizi kapsam dışında saymadan önce il kültür ve turizm müdürlüğüne sorun.

## Hangi veriler gider?
Misafirin adı, kimlik numarası ya da telefonu **gitmez**. Yalnız toplam sayılar bildirilir:
| Veri | Açıklama |
| Giriş yapan misafir | Ülke ülke, hafta içi ve hafta sonu ayrı |
| Geceleme | Kişi sayısı × gece |
| Satılan oda-gece | Oda sayısı × gece |
| Ortalama oda fiyatı | Euro olarak, vergiler ve kahvaltı hariç |
| Açık gün sayısı | Tesisin o ay kaç gün açık olduğu |
| Oda ve yatak sayısı | Tesis kapasitesi |

İptal edilen ve gelmeyen rezervasyonlar sayılmaz. Rapor, gerçekleşen konaklamaları gösterir.

**Geceleme ile oda-geceyi karıştırmayın.** İki kişi bir odada üç gece kaldıysa 6 geceleme, 3 oda-gece eder.

## Ne zamana kadar?
- Elle giriş yapan tesisler bir ayın verisini izleyen ayın **15'ine kadar** gönderir.
- Genelge otomatik bağlanan tesisler için günlük aktarım öngörür. TGA'nın yayımladığı güncel servis dokümanı ise aylık rapor biçimindedir.
- Sisteme geçiş için verilen tarih 15 Mayıs 2026'ydı ve 2025 yılı verisinin de bir defada aktarılması istendi. Hâlâ başlamadıysanız geciktirmeden başlayın.

## Elle nasıl girilir?
Otel programı olmayan ya da programı API desteklemeyen tesisler verilerini TGA'nın tesis portalından (tesis-kunye.tga.gov.tr) kendileri yazar. Başlamadan önce o ay için ülke ülke giriş, geceleme ve oda-gece sayılarını, ortalama oda fiyatını ve açık gün sayısını hazırlayın. Gönderdiğiniz rakamların bir kopyasını da saklayın.

Defterle çalışıyorsanız en zor kısım ülke ve hafta içi ayrımıdır. Ay sonunda geriye dönüp saymak yerine her girişte uyruğu yazın.

## Programdan otomatik göndermek
Otel programınız destekliyorsa rapor **API** ile gider. Bunun için tesisinize ait bir API anahtarı gerekir. Anahtar şifre gibidir; e-posta ya da WhatsApp grubunda paylaşmayın.

Portisoft'ta tesis bilgileri ve anahtar bir kez girilir. Program her ayın 2'sinde geçen ayın raporunu konaklama kayıtlarından hesaplayıp gönderir. Göndermeden önce ay ay özeti görebilir, programı kullanmadan önceki ayları elle girebilirsiniz. Adımlar [TGA bildirimi videosunda](/egitim-videolari/tga-turizm-bildirimi).

## Sık yapılan hatalar
- **Kapalı ayı boş bırakmak.** Kışın kapalıysanız o ay için açık gün sayısı sıfır olan rapor gönderilir.
- **Uyruğu boş geçmek.** Ülkesi yazılmayan misafir raporu eksik bırakır.
- **Fiyatı vergili yazmak.** Ortalama fiyattan KDV ve konaklama vergisi çıkarılır.
- **Düzeltmede yalnız değişen satırı göndermek.** API'de düzeltme için o ayın bütün verisi yeniden gönderilir, son gönderim geçerli olur.

## TGA bildirimi KBS'nin yerine geçer mi?
Hayır. **KBS** misafirin kimliğini kolluğa bildirir ve her girişte yapılır. **TGA** isimsiz istatistiktir. Biri diğerinin yerine geçmez. Turizm payı beyanı da bunlardan ayrı bir yükümlülüktür.

KBS tarafı için [jandarma KBS girişi](/blog/jandarma-kbs-girisi) yazımıza, doluluk hesabı için [doluluk oranı, ADR ve RevPAR](/blog/otel-doluluk-orani-adr-revpar-hesaplama) yazımıza bakabilirsiniz.

*Bu yazı 23 Aralık 2026 tarihli bilgilerle hazırlanmıştır. Güncel şartlar için TGA'nın tesis entegrasyon sayfasını kontrol edin.*

## Kaynaklar
- [2026/1 sayılı genelge metni, Alomaliye](https://www.alomaliye.com/2026/05/21/merkezi-turizm-veri-tabaninin-kullanilmasi-hakkinda-genelge/)
- [Merkezi Turizm Veri Tabanı duyurusu, Çanakkale İl Kültür ve Turizm Müdürlüğü](https://canakkale.ktb.gov.tr/TR-450550/merkezi-turizm-veri-tabani.html)
- [Tesis aylık rapor servis dokümanı, TGA](https://tesis-entegrasyon.tga.gov.tr/docs)
- [Tesis entegrasyon sayfası, TGA](https://tga.gov.tr/tesis-entegrasyon)`,
    sss: [
      { s: "TGA veri bildirimi zorunlu mu?", c: "Evet. 2026/1 sayılı genelge konaklama tesislerinin verilerini Merkezi Turizm Veri Tabanı'na aktarmasını resmî bir zorunluluk olarak tanımlar." },
      { s: "TGA veri girişi ayın kaçına kadar yapılır?", c: "Elle giriş yapan tesisler verilerini her ayın 15'ine kadar gönderir." },
      { s: "Otel programım yoksa TGA bildirimi yapabilir miyim?", c: "Evet. Veriler TGA'nın tesis portalından elle de girilebilir." },
      { s: "Misafirlerin kimlik bilgileri TGA'ya gidiyor mu?", c: "Hayır. Yalnız ülke bazında toplam misafir, geceleme, oda-gece ve ortalama fiyat gibi sayılar bildirilir." },
    ],
  }),
];
