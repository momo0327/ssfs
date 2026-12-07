import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Sidhuvud } from "@/components/Sidhuvud";
import { Sidfot } from "@/components/Sidfot";
import { forening, webbplats } from "@/content/forening";
import "./globals.css";

/**
 * Archivo är ett variabelt typsnitt med både vikt- och breddaxel.
 * Vi laddar en familj och använder bredden som displaysnitt – det ger
 * webbplatsens karaktär utan att en extra fontfil behöver hämtas.
 */
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(webbplats.url),
  title: {
    default: `${forening.namn} – fotboll för alla`,
    template: `%s | ${forening.kortnamn}`,
  },
  description:
    "SSFS är en ideell fotbollsförening som samlar barn, ungdomar och vuxna. Träningar, lag och gemenskap – öppet för alla oavsett bakgrund.",
  applicationName: forening.kortnamn,
  openGraph: {
    type: "website",
    locale: "sv_SE",
    siteName: forening.namn,
    title: `${forening.namn} – fotboll för alla`,
    description:
      "Ideell fotbollsförening med träningar, lag och gemenskap. Öppet för alla oavsett bakgrund.",
    url: webbplats.url,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E1C17",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sv" className={archivo.variable}>
      <body className="flex min-h-dvh flex-col">
        <a href="#innehall" className="hoppa knapp knapp-primar">
          Hoppa till innehållet
        </a>
        <Sidhuvud />
        <main id="innehall" className="flex-1">
          {children}
        </main>
        <Sidfot />
      </body>
    </html>
  );
}
