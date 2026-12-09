import Link from "next/link";
import { videolar } from "@/lib/veri";
import { videoKapak } from "@/lib/video";

export default async function VideoListesi({ searchParams }: { searchParams: Promise<{ kaydedildi?: string }> }) {
  const [l, { kaydedildi }] = await Promise.all([videolar(true), searchParams]);
  return (
    <>
      <div className="yon-baslik">
        <h1>Videolar</h1>
        <Link href="/yonetim/videolar/yeni" className="btn btn-ana">+ Yeni video</Link>
      </div>
      <p className="uyari" style={{ marginBottom: 16 }}>Videoyu YouTube'a (liste dışı da olabilir) yükleyip bağlantısını yapıştırmanız yeterli. YouTube bağlantısı varsa site onu oynatır, yoksa sunucudaki video dosyasını.</p>
      {kaydedildi && <p className="basari" style={{ marginBottom: 16 }}>Kaydedildi. <a href="/egitim-videolari" target="_blank" rel="noopener">Sitede görün</a></p>}
      {l.length === 0 ? (
        <div className="bos-kutu">Henüz video yok.</div>
      ) : (
        <table className="tablo">
          <thead><tr><th></th><th>Başlık</th><th>Bölüm</th><th>Kaynak</th><th>Durum</th><th>Sıra</th></tr></thead>
          <tbody>
            {l.map((v) => (
              <tr key={v.id}>
                <td>{videoKapak(v) ? <img className="kucuk-resim" src={videoKapak(v)} alt="" /> : null}</td>
                <td><Link href={`/yonetim/videolar/${v.id}`}><b>{v.baslik}</b></Link></td>
                <td>{v.bolum}</td>
                <td>{v.youtube ? "YouTube" : v.mp4 ? "Dosya" : "—"}</td>
                <td>{v.yayinda ? "Yayında" : "Gizli"}{v.oneCikan && <><br /><small>Ana sayfada</small></>}</td>
                <td>{v.sira}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
