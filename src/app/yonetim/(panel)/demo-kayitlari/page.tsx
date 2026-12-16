import Link from "next/link";
import { demoKayitlari } from "@/lib/veri";
import { OnayliDugme } from "@/components/onayli-dugme";
import { demoKayitSilEylemi } from "../../eylemler";

// Demo otel / demo restorana girerken formu dolduranlar (programlar gönderir, bkz. api/demo-kayit)
export default async function DemoKayitlari({ searchParams }: { searchParams: Promise<{ q?: string; program?: string; cop?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().toLocaleLowerCase("tr").slice(0, 100);
  const program = sp.program === "otel" || sp.program === "restoran" ? sp.program : "";
  const cop = sp.cop === "1";
  const hepsi = await demoKayitlari(cop);
  const copSayisi = cop ? hepsi.length : (await demoKayitlari(true)).length;
  const l = hepsi.filter((x) => (!program || x.program === program) && (!q || [x.ad, x.telefon, x.isletme, x.sehir].join(" ").toLocaleLowerCase("tr").includes(q)));
  const simdi = Date.now();
  const etkin = cop ? await demoKayitlari() : hepsi;
  const hafta = etkin.filter((x) => simdi - Date.parse(x.tarih) < 7 * 86400_000).length;
  const gun = etkin.filter((x) => simdi - Date.parse(x.tarih) < 86400_000).length;
  return (
    <>
      <div className="yon-baslik">
        <h1>{cop ? "Demo kayıtları · Çöp kutusu" : "Demo kayıtları"}</h1>
        {cop ? <Link className="btn btn-ince" href="/yonetim/demo-kayitlari">Listeye dön</Link> : copSayisi > 0 && <Link className="btn btn-ince" href="/yonetim/demo-kayitlari?cop=1">Çöp kutusu ({copSayisi})</Link>}
      </div>
      <p style={{ color: "#5b6b75", marginTop: -8 }}>Demo otele ve demo restorana girmeden önce formu dolduran ziyaretçiler. Sitedeki demo talep formları <a href="/yonetim/demo-talepleri">Demo talepleri</a> sayfasında.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", margin: "16px 0" }}>
        {[["Toplam", etkin.length], ["Son 7 gün", hafta], ["Son 24 saat", gun]].map(([a, n]) => (
          <div key={a} className="bos-kutu" style={{ padding: "12px 18px", minWidth: 140, textAlign: "left" }}><b style={{ fontSize: 24 }}>{n}</b><br /><small>{a}</small></div>
        ))}
      </div>
      <form style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        {cop && <input type="hidden" name="cop" value="1" />}
        <input className="girdi" name="q" defaultValue={sp.q ?? ""} placeholder="Ad, telefon, işletme veya şehir" style={{ maxWidth: 320 }} />
        <select className="girdi" name="program" defaultValue={program} style={{ maxWidth: 180 }}>
          <option value="">Tüm demolar</option>
          <option value="otel">Demo otel</option>
          <option value="restoran">Demo restoran</option>
        </select>
        <button className="btn btn-ince">Listele</button>
      </form>
      {l.length === 0 ? (
        <div className="bos-kutu">{cop ? "Çöp kutusu boş." : "Henüz kayıt yok."}</div>
      ) : (
        <table className="tablo">
          <thead><tr><th>Tarih</th><th>Ad soyad</th><th>Telefon</th><th>İşletme</th><th>Şehir</th><th>Demo</th><th></th></tr></thead>
          <tbody>
            {l.slice(0, 1000).map((x) => (
              <tr key={`${x.program}:${x.id}`}>
                <td style={{ whiteSpace: "nowrap" }}>{new Date(x.tarih).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" })}</td>
                <td><b>{x.ad}</b></td>
                <td style={{ whiteSpace: "nowrap" }}><a href={`tel:${x.telefon.replace(/[^\d+]/g, "")}`}>{x.telefon}</a></td>
                <td>{x.isletme}</td>
                <td>{x.sehir}</td>
                <td>{x.program === "restoran" ? "Restoran" : "Otel"}</td>
                <td>
                  <form action={demoKayitSilEylemi}>
                    <input type="hidden" name="program" value={x.program} />
                    <input type="hidden" name="id" value={x.id} />
                    <input type="hidden" name="islem" value={cop ? "geri" : "sil"} />
                    {cop
                      ? <button className="btn btn-ince">Geri al</button>
                      : <OnayliDugme className="btn btn-sil" soru={`${x.ad} adlı kayıt silinsin mi? Çöp kutusundan geri alabilirsiniz.`}>Sil</OnayliDugme>}
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
