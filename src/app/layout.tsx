import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Reveals from "@/components/Reveals";
import JsonLd from "@/components/JsonLd";
import WhatsAppFab from "@/components/WhatsAppFab";
import Fx from "@/components/Fx";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE } from "@/lib/site";
import { WA } from "@/lib/data";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "BieneqMty · El segundo corazón del caballo", template: "%s · BieneqMty" },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { siteName: SITE.name, locale: "es_MX", type: "website" },
  twitter: { card: "summary_large_image" },
  keywords: ["podología equina", "barefoot", "casco equino", "Monterrey", "recorte natural", "herrado", "clínica barefoot", "José Manuel Luna"],
};

const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#negocio`,
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  image: `${SITE.url}/opengraph-image.jpg`,
  logo: `${SITE.url}/logo.png`,
  telephone: `+${WA}`,
  address: { "@type": "PostalAddress", addressLocality: "Monterrey", addressRegion: "Nuevo León", addressCountry: "MX" },
  areaServed: "MX",
  founder: { "@type": "Person", name: "José Manuel Luna" },
  sameAs: [SITE.instagram, SITE.youtube, SITE.facebook],
};
export const viewport: Viewport = { themeColor: "#0b2618" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <JsonLd data={BUSINESS} />
        <Nav />
        <CartDrawer />
        <main id="contenido">{children}</main>
        <Footer />
        <Reveals />
        <WhatsAppFab />
        <Fx />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
