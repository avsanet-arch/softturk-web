// Değişim işareti: birbirini izleyen iki ok (dönüşüm)
const YOL_UST = "M13 22a11 11 0 0 1 19.4-6.4";
const YOL_ALT = "M35 26a11 11 0 0 1-19.4 6.4";

export function Isaret({ boyut = 36 }: { boyut?: number }) {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="gs-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14b8c4" />
          <stop offset="1" stopColor="#0b4f74" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill="url(#gs-g)" />
      <path d={YOL_UST} stroke="#fff" strokeWidth="4.2" fill="none" strokeLinecap="round" />
      <path d="M35.5 9.5l-.6 8.6-8.4-1.9z" fill="#fff" />
      <path d={YOL_ALT} stroke="#ffd27a" strokeWidth="4.2" fill="none" strokeLinecap="round" />
      <path d="M12.5 38.5l.6-8.6 8.4 1.9z" fill="#ffd27a" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <Isaret />
      <span className="logo-yazi">
        Değ<b>işim</b>
      </span>
    </span>
  );
}
