import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Reveals from "@/components/Reveals";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "BieneqMty · El segundo corazón del caballo", template: "%s · BieneqMty" },
  description: "Podología equina y sistema barefoot en Monterrey con José Manuel Luna: evaluaciones, clínicas, cursos en línea, herramientas y guías.",
  openGraph: { title: "BieneqMty", description: "Podología equina y sistema barefoot en Monterrey.", locale: "es_MX", type: "website" },
};
export const viewport: Viewport = { themeColor: "#0b2618" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Nav />
        <CartDrawer />
        <main>{children}</main>
        <Footer />
        <Reveals />
      </body>
    </html>
  );
}
