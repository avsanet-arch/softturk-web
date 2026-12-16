import { sayfaMeta } from "@/lib/site";
import { SayfaUst } from "@/components/bolumler";

export const metadata = sayfaMeta({ baslik: "Çerez Politikası", aciklama: "Portisoft web sitesinde kullanılan çerezler ve tercihlerinizi nasıl değiştireceğiniz.", yol: "/cerez-politikasi" });

export default function Cerez() {
  return (
    <>
      <SayfaUst baslik="Çerez Politikası" yol={[{ ad: "Çerez politikası", yol: "/cerez-politikasi" }]} />
      <section className="bolum bolum-beyaz">
        <article className="kap makale">
          <p>Çerezler, ziyaret ettiğiniz sitenin tarayıcınıza kaydettiği küçük metin dosyalarıdır.</p>
          <h2>Kullandığımız çerezler</h2>
          <ul>
            <li><strong>Zorunlu:</strong> Sitenin çalışması için.</li>
            <li><strong>Ölçüm (Google Analytics):</strong> Sitemizin nasıl kullanıldığını anlamak için.</li>
            <li><strong>Reklam (Google Ads):</strong> Reklamlarımızın sonuç verip vermediğini ölçmek için.</li>
          </ul>
          <h2>Çerezleri yönetmek</h2>
          <p>Çerezleri tarayıcınızın ayarlarından istediğiniz zaman silebilir veya engelleyebilirsiniz. Çerezleri engellemeniz sitenin temel işlevlerini etkilemez.</p>
        </article>
      </section>
    </>
  );
}
