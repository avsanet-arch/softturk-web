import Link from "next/link";
import { ayarlariGetir } from "@/lib/veri";
import { sayfaMeta, yolJsonLd } from "@/lib/site";
import { Ikon } from "@/components/ikon";
import { JsonLd } from "@/components/json-ld";
import { CagriBandi, SayfaUst } from "@/components/bolumler";

export const revalidate = 300;

export const metadata = sayfaMeta({
  baslik: "Ek Modüller | Kanal Yöneticisi, Rezervasyon Motoru, Yapay Zekâ",
  aciklama: "Portisoft ek modülleri: kanal yöneticisi, web sitesi rezervasyon motoru, WhatsApp / SMS, kimlik okuma, yapay zekâ asistanı, acenta portalı, rakip fiyat analizi, restoran, stok, spa, tur ve daha fazlası.",
  yol: "/ek-moduller",
});

export default async function EkModulSayfasi() {
  const a = await ayarlariGetir();
  return (
    <>
      <JsonLd veri={yolJsonLd([{ ad: "Ek modüller", yol: "/ek-moduller" }])} />
      <SayfaUst
        baslik="Ek modüller: ihtiyacınız kadar büyüyün"
        metin="Temel program bir otelin bütün ön büro işini yapar. Daha fazlasına ihtiyacınız olursa ek modülleri tek tıkla açtırın; yalnız kullandığınız modül için ödeyin, istediğiniz zaman kapatın."
        yol={[{ ad: "Ek modüller", yol: "/ek-moduller" }]}
      />
      <section className="bolum">
        <div className="kap">
          <div className="izgara izgara-3">
            {a.ekModuller.map((m) => (
              <div key={m.ad} className="kart modul-buyuk">
                <div className="ikon-kutu"><Ikon ad={m.ikon || "yildiz"} /></div>
                <h2>{m.ad}</h2>
                <p>{m.aciklama}</p>
                <div className="modul-fiyat">{m.fiyat || "Fiyat sorunuz"}</div>
              </div>
            ))}
          </div>
          <p className="fiyat-notu">Modül fiyatları aylıktır{a.fiyatKdv ? `, ${a.fiyatKdv.toLocaleLowerCase("tr")}` : ""}. Deneme süresinde bütün modülleri ücretsiz deneyebilirsiniz.</p>
          <p style={{ textAlign: "center", marginTop: 18 }}><Link href="/fiyatlar" className="btn btn-ince">Paket fiyatları <Ikon ad="ok" boyut={16} /></Link></p>
        </div>
      </section>
      <CagriBandi a={a} baslik="Hangi modüllere ihtiyacınız var?" metin="Tesisinizi anlatın, size uygun paketi ve modülleri birlikte seçelim." />
    </>
  );
}
