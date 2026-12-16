import Link from "next/link";
import { talepler } from "@/lib/veri";
import { OnayliDugme } from "@/components/onayli-dugme";
import { talepEylemi } from "../../eylemler";

const TUR: Record<string, string> = { demo: "Demo", reklam: "Demo (reklam)", deneme: "Deneme", iletisim: "İletişim", web: "Web sitesi" };

/** Sitedeki formlardan gelen talepler; turler verilirse yalnız o türler (ör. demo talepleri) */
export async function TalepListesi({ baslik, turler, aciklama, yol, cop = false }: { baslik: string; turler?: string[]; aciklama?: React.ReactNode; yol: string; cop?: boolean }) {
  const uygun = (x: { tur: string }) => !turler || turler.includes(x.tur);
  const l = (await talepler(cop)).filter(uygun);
  const copSayisi = cop ? l.length : (await talepler(true)).filter(uygun).length;
  return (
    <>
      <div className="yon-baslik">
        <h1>{cop ? `${baslik} · Çöp kutusu` : baslik}</h1>
        {cop ? <Link className="btn btn-ince" href={yol}>Listeye dön</Link> : copSayisi > 0 && <Link className="btn btn-ince" href={`${yol}?cop=1`}>Çöp kutusu ({copSayisi})</Link>}
      </div>
      {cop && <p style={{ color: "#5b6b75", marginTop: -8 }}>Silinen talepler burada durur; &quot;Geri al&quot; ile listeye dönerler.</p>}
      {aciklama && <p style={{ color: "#5b6b75", marginTop: -8 }}>{aciklama}</p>}
      {l.length === 0 ? (
        <div className="bos-kutu">{cop ? "Çöp kutusu boş." : "Henüz talep yok."}</div>
      ) : (
        <table className="tablo">
          <thead><tr><th>Tarih</th><th>Kişi</th><th>İşletme</th><th>Mesaj</th><th>Kaynak</th><th></th></tr></thead>
          <tbody>
            {l.map((x) => (
              <tr key={x.id} className={x.okundu ? "" : "yeni"}>
                <td style={{ whiteSpace: "nowrap" }}>
                  {new Date(x.tarih).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" })}
                  <br /><small>{TUR[x.tur]}</small>
                </td>
                <td>
                  <b>{x.ad}</b><br />
                  <a href={`tel:${x.telefon}`}>{x.telefon}</a>
                  {x.eposta && <><br /><a href={`mailto:${x.eposta}`}>{x.eposta}</a></>}
                </td>
                <td>{x.isletme}{x.odaSayisi && <><br /><small>{x.odaSayisi} oda</small></>}</td>
                <td style={{ maxWidth: 320, whiteSpace: "pre-wrap" }}>{x.mesaj}</td>
                <td><small>{x.sayfa}{x.kaynak && <><br />{x.kaynak}</>}</small></td>
                <td>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {(cop
                      ? [["geri", "Geri al", ""], ["kalici", "Kalıcı sil", `${x.ad} adlı talep kalıcı olarak silinsin mi? Bu işlem geri alınamaz.`]]
                      : [[x.okundu ? "yeni" : "okundu", x.okundu ? "Okunmadı yap" : "Okundu", ""], ["sil", "Sil", `${x.ad} adlı talep silinsin mi? Çöp kutusundan geri alabilirsiniz.`]]
                    ).map(([islem, ad, soru]) => (
                      <form key={islem} action={talepEylemi}>
                        <input type="hidden" name="id" value={x.id} />
                        <input type="hidden" name="islem" value={islem} />
                        {soru ? <OnayliDugme className="btn btn-sil" soru={soru}>{ad}</OnayliDugme> : <button className="btn btn-ince">{ad}</button>}
                      </form>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
