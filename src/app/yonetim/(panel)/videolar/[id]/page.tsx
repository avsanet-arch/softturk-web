import { OnayliDugme } from "@/components/onayli-dugme";
import Link from "next/link";
import { PROGRAMLAR } from "@/lib/egitim";
import { notFound } from "next/navigation";
import { videoId } from "@/lib/veri";
import { videoKaydetEylemi, videoSilEylemi } from "../../../eylemler";
import { EylemFormu, ResimSec } from "@/components/yonetim-istemci";

const BOLUMLER = ["Başlangıç", "Günlük işler", "Kasa ve raporlar", "Resmî bildirimler", "Misafir iletişimi", "Restoran", "Ek modüller"];

export default async function VideoDuzenle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const v = id === "yeni" ? null : await videoId(id);
  if (id !== "yeni" && !v) notFound();
  return (
    <>
      <div className="yon-baslik">
        <h1>{v ? "Videoyu düzenle" : "Yeni video"}</h1>
        <Link href="/yonetim/videolar" className="btn btn-ince">Listeye dön</Link>
      </div>
      <EylemFormu eylem={videoKaydetEylemi}>
        <input type="hidden" name="id" value={v?.id ?? ""} />
        <fieldset>
          <legend>Video</legend>
          <label>Başlık *<input className="girdi" name="baslik" defaultValue={v?.baslik} required maxLength={120} /></label>
          <label>Kısa açıklama<textarea className="girdi" name="aciklama" defaultValue={v?.aciklama} maxLength={400} style={{ minHeight: 70 }} /></label>
          <div className="satir">
            <label>Bölüm
              <input className="girdi" name="bolum" defaultValue={v?.bolum ?? "Günlük işler"} list="bolumler" />
              <datalist id="bolumler">{BOLUMLER.map((b) => <option key={b} value={b} />)}</datalist>
            </label>
            <label>Program
              <select className="girdi" name="program" defaultValue={v?.program ?? ""}>
                <option value="">Bölüme göre (Restoran → restoran, diğerleri otel)</option>
                {PROGRAMLAR.map((p) => <option key={p.kod} value={p.kod}>{p.ad}</option>)}
              </select>
            </label>
            <label>Süre <small>Örn. 3:40</small><input className="girdi" name="sure" defaultValue={v?.sure} maxLength={10} /></label>
          </div>
          <label>YouTube bağlantısı <small>https://youtu.be/… Doluysa bu oynatılır.</small><input className="girdi" name="youtube" defaultValue={v?.youtube} placeholder="https://youtu.be/" /></label>
          <label>Video dosyası adresi <small>YouTube yoksa kullanılır. Örn. /video/03-room-plan.mp4</small><input className="girdi" name="mp4" defaultValue={v?.mp4} /></label>
        </fieldset>
        <fieldset>
          <legend>Video sayfası <small style={{ fontWeight: 400 }}>(arama motorları için)</small></legend>
          <label>Sayfa adresi <small>/egitim-videolari/… Boşsa dosya adından oluşur, ör. room-plan</small><input className="girdi" name="slug" defaultValue={v?.slug} maxLength={80} /></label>
          <label>Sayfa metni <small>Boşsa hazır anlatım metni kullanılır. ## başlık, - madde, 1. adım, **kalın**, [bağlantı](/adres)</small><textarea className="girdi" name="metin" defaultValue={v?.metin} style={{ minHeight: 220 }} /></label>
        </fieldset>
        <fieldset>
          <legend>Kapak resmi <small style={{ fontWeight: 400 }}>(boşsa YouTube kapağı)</small></legend>
          <ResimSec mevcut={v?.resim ?? ""} />
        </fieldset>
        <fieldset>
          <legend>Yayın</legend>
          <label>Sıra <small>Küçük sayı önce gösterilir</small><input className="girdi" name="sira" type="number" defaultValue={v?.sira ?? 50} /></label>
          <label className="kutu-satir"><input type="checkbox" name="yayinda" defaultChecked={v?.yayinda ?? true} /> Sitede yayında</label>
          <label className="kutu-satir"><input type="checkbox" name="oneCikan" defaultChecked={v?.oneCikan ?? false} /> Ana sayfada göster</label>
        </fieldset>
      </EylemFormu>
      {v && (
        <form action={videoSilEylemi} style={{ marginTop: 24 }}>
          <input type="hidden" name="id" value={v.id} />
          <OnayliDugme className="btn btn-sil" soru="Bu video silinsin mi? Bu işlem geri alınamaz.">Bu videoyu sil</OnayliDugme>
        </form>
      )}
    </>
  );
}
