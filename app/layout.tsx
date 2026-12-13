import type { Metadata } from "next";
import { Archivo, Google_Sans_Flex, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import BottomNav from "@/components/BottomNav";
import GlobalTabRail from "@/components/GlobalTabRail";
import SiteChrome from "@/components/SiteChrome";

const googleSansFlex = Google_Sans_Flex({
  subsets: ["latin"],
  variable: "--font-google-sans-flex",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: "900",
  style: "italic",
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Pages set their own title, description and link preview through
// pageMetadata in lib/seo.ts; these are only the fallbacks.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { template: `%s — ${SITE_NAME}`, default: SITE_NAME },
  description: SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${googleSansFlex.variable} ${archivo.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen pb-24">
        <SiteChrome>
          <GlobalTabRail />
        </SiteChrome>
        {children}
        <SiteChrome>
          <BottomNav />
        </SiteChrome>
      </body>
    </html>
  );
}
