"use client";
import { useState } from "react";
import Link from "next/link";
import type { Video } from "@/lib/veri";
import { videoKapak, videoYolu, youtubeKimlik } from "@/lib/video";

/** Kapak + oynat düğmesi; tıklanınca aynı yerde oynar (YouTube varsa YouTube, yoksa MP4) */
export function VideoOynatici({ v, buyuk = true }: { v: Video; buyuk?: boolean }) {
  const [acik, setAcik] = useState(false);
  const yt = youtubeKimlik(v.youtube);
  const kapak = videoKapak(v);
  return (
    <div className="video-alan">
      {acik ? (
        yt ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`} title={v.baslik} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <video src={v.mp4} controls autoPlay playsInline preload="metadata" poster={kapak || undefined} />
        )
      ) : (
        <button className={`video-kapak${buyuk ? " video-kapak-buyuk" : ""}`} onClick={() => setAcik(true)} aria-label={`${v.baslik} videosunu oynat`}>
          {kapak ? <img src={kapak} alt={`${v.baslik} videosundan bir ekran`} loading={buyuk ? "eager" : "lazy"} decoding="async" width={640} height={360} /> : <span className="video-bos" />}
          <span className="oynat-dugme" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
          </span>
          {v.sure && <span className="video-sure">{v.sure}</span>}
        </button>
      )}
    </div>
  );
}

/** Video kartı: kapakta oynar, başlık videonun ayrıntılı sayfasına gider */
export function VideoKart({ v }: { v: Video }) {
  const yol = videoYolu(v);
  return (
    <article className="kart video-kart" id={`video-${v.id}`}>
      <VideoOynatici v={v} buyuk={false} />
      <div className="video-govde">
        {v.bolum && <span className="video-bolum">{v.bolum}</span>}
        <h3><Link href={yol}>{v.baslik}</Link></h3>
        {v.aciklama && <p>{v.aciklama}</p>}
        <Link href={yol} className="video-devam">Adım adım anlatım <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
