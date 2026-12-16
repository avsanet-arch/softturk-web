import { TalepListesi } from "../talepler/liste";

// Sitedeki "Ücretsiz deneyin" / demo formlarını dolduranlar (reklamdan gelenler ve deneme hesabı talepleri dahil)
export default function DemoTalepleri() {
  return (
    <TalepListesi
      baslik="Demo talepleri"
      turler={["demo", "reklam", "deneme"]}
      aciklama={<>Sitede demo veya deneme hesabı isteyenler. Demo programa girip formu dolduranlar <a href="/yonetim/demo-kayitlari">Demo kayıtları</a> sayfasında.</>}
    />
  );
}
