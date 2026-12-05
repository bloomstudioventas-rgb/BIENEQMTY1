"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { track } from "@/lib/track";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/** Mide clics a WhatsApp, Mercado Libre y videos en todo el sitio; carga GA4 y Meta Pixel solo si hay ID configurado. */
export default function Tracking() {
  const path = usePathname();
  const first = useRef(true);

  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const h = a.href, label = (a.textContent || "").trim().slice(0, 60), page = location.pathname;
      if (h.includes("wa.me/")) track("whatsapp_click", { page, label });
      else if (h.includes("mercadolibre.")) track("mercadolibre_click", { page, label });
      else if (h.includes("youtube.com/watch")) track("video_click", { page, label });
    };
    document.addEventListener("click", on, { capture: true });
    return () => document.removeEventListener("click", on, { capture: true });
  }, []);

  useEffect(() => {
    // La primera vista la registra el propio script; aquí solo los cambios de página.
    if (first.current) { first.current = false; return; }
    window.fbq?.("track", "PageView");
  }, [path]);

  return (
    <>
      {GA && <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA}');`}</Script>
      </>}
      {PIXEL && <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}</Script>}
    </>
  );
}
