import { sayfaMeta } from "@/lib/site";
import { Ikon } from "@/components/ikon";
import { SayfaUst } from "@/components/bolumler";
import { TalepFormu } from "@/components/talep-formu";

export const metadata = sayfaMeta({
  baslik: "Ücretsiz Deneme | Otel Programı 15 Gün Ücretsiz",
  aciklama: "Portisoft otel programını kendi odalarınızla ücretsiz deneyin. Formu doldurun, sizi arayalım, deneme hesabınızı açalım. Kredi kartı gerekmez.",
  yol: "/demo",
});

export default function Demo() {
  return (
    <>
      <SayfaUst baslik="Ücretsiz deneyin" metin="Programı kendi odalarınızla birlikte kuralım ve gösterelim. Formu doldurun ya da WhatsApp'tan yazın, genellikle aynı gün içinde arıyoruz." yol={[{ ad: "Ücretsiz deneme", yol: "/demo" }]} />
      <section className="bolum">
        <div className="kap izgara izgara-2" style={{ gap: 48, alignItems: "start" }}>
          <div>
            <h2>Denemede neler olacak?</h2>
            <div className="izgara" style={{ gap: 18, marginTop: 20 }}>
              {[
                { i: "takvim", b: "Oda planınızı birlikte kuralım", m: "Oda tiplerinizi ve odalarınızı tanımlayıp programı kendi otelinizle görün." },
                { i: "kalkan", b: "KBS ve kasa", m: "Misafir girişinden bildirime, tahsilattan gün sonuna kadar akışı gösterelim." },
                { i: "telefon", b: "Telefonunuza kuralım", m: "Programı telefonunuza uygulama gibi ekleyelim." },
                { i: "bulut", b: "Deneme hesabı", m: "Hiçbir ödeme bilgisi istemeden deneme hesabınızı açalım." },
              ].map((x) => (
                <div key={x.b} className="mini">
                  <div className="ikon-kutu"><Ikon ad={x.i} boyut={20} /></div>
                  <div><h3>{x.b}</h3><p>{x.m}</p></div>
                </div>
              ))}
            </div>
          </div>
          <TalepFormu tur="demo" />
        </div>
      </section>
    </>
  );
}
