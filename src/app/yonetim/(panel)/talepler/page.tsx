import { TalepListesi } from "./liste";

export default async function Talepler({ searchParams }: { searchParams: Promise<{ cop?: string }> }) {
  const cop = (await searchParams).cop === "1";
  return <TalepListesi baslik="Talepler" yol="/yonetim/talepler" cop={cop} aciklama={cop ? undefined : "Sitedeki tüm formlar: demo, deneme, iletişim ve web sitesi teklifleri."} />;
}
