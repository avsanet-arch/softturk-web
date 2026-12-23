import type { Ayarlar } from "@/lib/veri";
import { YIL_SONU, indirimli, yilSonuAcik } from "@/lib/fiyat";

/** Yazıların içindeki [[fiyatlar]]: Ayarlar'daki güncel paketler tablo olarak (yıl sonu indirimi açıksa indirimli) */
export function FiyatTablosu({ a }: { a: Ayarlar }) {
  const paketler = a.paketler.filter((p) => p.aylik);
  if (!paketler.length) return null;
  const f = (x?: string) => (x ? (yilSonuAcik() ? indirimli(x, YIL_SONU.oran) : x) : "–");
  const sezon = paketler.some((p) => p.ucAy || p.altiAy);
  return (
    <div className="tablo-kap makale-tablo">
      <table className="karsilastirma">
        <thead>
          <tr><th scope="col">Oda sayısı</th><th scope="col">Aylık</th>{sezon && <><th scope="col">3 ay (sezon)</th><th scope="col">6 ay (sezon)</th></>}<th scope="col">Yıllık</th></tr>
        </thead>
        <tbody>
          {paketler.map((p) => (
            <tr key={p.ad}><th scope="row">{p.odalar || p.ad}</th><td>{f(p.aylik)}</td>{sezon && <><td>{f(p.ucAy)}</td><td>{f(p.altiAy)}</td></>}<td>{f(p.yillik)}</td></tr>
          ))}
        </tbody>
        {a.fiyatKdv && <caption style={{ captionSide: "bottom", padding: "10px 18px", textAlign: "left", color: "var(--soluk)", fontSize: ".88rem" }}>Fiyatlar {a.fiyatKdv}.</caption>}
      </table>
    </div>
  );
}
