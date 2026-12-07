// Portisoft işareti: turuncu kare içinde "P" harfi (kapı / lumboz), koyu nokta anahtar deliği (konaklama).
// Renkler: turuncu #ff9a3d → #e8480c, koyu #1b1f33. Dosyalar: /mnt/project-files/portisoft-logo/
export function Isaret({ boyut = 36 }: { boyut?: number }) {
  return (
    <svg width={boyut} height={boyut} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="ps-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a3d" />
          <stop offset="1" stopColor="#e8480c" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill="url(#ps-g)" />
      <path d="M17 36V12h8.5a8.5 8.5 0 0 1 0 17H17" stroke="#fff" strokeWidth="4.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="25.4" cy="20.5" r="3" fill="#1b1f33" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <Isaret />
      <span className="logo-yazi">
        Porti<b>soft</b>
      </span>
    </span>
  );
}
