import type { Video } from "@/lib/veri";
import { videoKapak, videoYolu } from "@/lib/video";
import { programKodu } from "@/lib/egitim";
import type { DersOgesi } from "@/components/egitim-listesi";

const kucult = (s: string) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");

export const dersOgesi = (v: Video): DersOgesi => ({
  id: v.id,
  baslik: v.baslik,
  aciklama: v.aciklama,
  bolum: v.bolum || "Diğer",
  program: programKodu(v),
  sure: v.sure,
  kapak: videoKapak(v),
  yol: videoYolu(v),
  ara: kucult(`${v.baslik} ${v.aciklama} ${v.bolum}`),
});
