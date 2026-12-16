import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./site.css";
import { SITE_URL, MARKA } from "@/lib/site";
import { ayarlariGetir } from "@/lib/veri";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--yazi-govde", display: "swap" });
const manrope = Manrope({ subsets: ["latin", "latin-ext"], weight: ["600", "700", "800"], variable: "--yazi-baslik", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const a = await ayarlariGetir();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${MARKA} | Otel ve Pansiyon Programı`, template: `%s | ${MARKA}` },
    description: "Portisoft: otel, motel ve pansiyonlar için web tabanlı otel programı. Oda planı, rezervasyon, otomatik KBS, kasa, raporlar, restoran ve QR menü.",
    applicationName: MARKA,
    icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-icon.png" },
    ...(a.searchConsoleKodu || a.bingKodu
      ? { verification: { ...(a.searchConsoleKodu ? { google: a.searchConsoleKodu } : {}), ...(a.bingKodu ? { other: { "msvalidate.01": a.bingKodu } } : {}) } }
      : {}),
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f5661c" };

export default function KokSablon({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
