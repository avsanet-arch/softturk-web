import { TalepListesi } from "../talepler/liste";

// Sitedeki "Ücretsiz deneyin" / demo formlarını dolduranlar (reklamdan gelenler ve deneme hesabı talepleri dahil)
export default async function DemoTalepleri({ searchParams }: { searchParams: Promise<{ cop?: string }> }) {
  const cop = (await searchParams).cop === "1";
  return (
    <TalepListesi
      baslik="Demo talepleri"
      yol="/yonetim/demo-talepleri"
      cop={cop}
      turler={["demo", "reklam", "deneme"]}
      aciklama={cop ? undefined : <>Sitede demo veya deneme hesabı isteyenler. Demo programa girip formu dolduranlar <a href="/yonetim/demo-kayitlari">Demo kayıtları</a> sayfasında.</>}
    />
  );
}
