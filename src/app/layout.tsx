import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Reveals from "@/components/Reveals";
import JsonLd from "@/components/JsonLd";
import WhatsAppFab from "@/components/WhatsAppFab";
import Tracking from "@/components/Tracking";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE } from "@/lib/site";
import { WA } from "@/lib/data";
import "./globals.css";

// Fuentes alojadas en el proyecto (variables): la compilación no depende de descargar Google Fonts.
const sans = localFont({
  src: "./fonts/archivo-latin.woff2", weight: "100 900", style: "normal", variable: "--font-sans", display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }], fallback: ["system-ui", "Arial", "sans-serif"],
});
const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2", weight: "400 500", style: "normal", variable: "--font-mono", display: "swap",
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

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
  founder: { "@type": "Person", name: "José Manuel Luna", url: `${SITE.url}/nosotros` },
  slogan: "El segundo corazón del caballo",
  knowsAbout: ["Podología equina", "Sistema barefoot", "Recorte natural de cascos", "Rehabilitación de cascos", "Biomecánica equina"],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Evaluación de cascos por videollamada" }, price: 1500, priceCurrency: "MXN" },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Clínica presencial de podología equina" } },
  ],
  sameAs: [SITE.instagram, SITE.youtube, SITE.facebook],
};
const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#sitio`,
  url: SITE.url,
  name: SITE.name,
  inLanguage: "es-MX",
  publisher: { "@id": `${SITE.url}/#negocio` },
};
export const viewport: Viewport = { themeColor: "#0b2618" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <JsonLd data={BUSINESS} />
        <JsonLd data={WEBSITE} />
        <Nav />
        <CartDrawer />
        <main id="contenido">{children}</main>
        <Footer />
        <Reveals />
        <WhatsAppFab />
        <Analytics />
        <SpeedInsights />
        <Tracking />
      </body>
    </html>
  );
}
