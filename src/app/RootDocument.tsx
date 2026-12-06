import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Colors, DESIGN_TOKENS_CSS } from "@/DesignSystem";
import type { Locale } from "@/I18n";
import { SITE_NAME, SITE_URL } from "@/Utils/seo";
import { doto, inter, jetbrainsMono } from "./fonts";
import "./globals.css";

/** Google Tag Manager kapsayıcısı; GA4 verisini GTM iletir (bkz. CLAUDE.md §6). */
const GTM_ID = "GTM-5XX6K3J5";
const GTM_SCRIPT = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","${GTM_ID}");`;
// Hareket açıkken nokta matris yazılar el yazısı animasyonu başlayana kadar gizlenir (bkz. TwinkleDots)
const DOT_WRITE_SCRIPT = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-dot-write","");`;

/** Her kök şablonun paylaştığı meta veriler; sayfa başlığı ve paylaşım etiketleri ayrıca verilir */
export const BASE_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: SITE_NAME }],
  manifest: "/manifest.webmanifest",
  icons: {
    // SVG desteklemeyen tarayıcılar ve otomatik /favicon.ico istekleri için ICO yedeği
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg?v=3", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const ROOT_VIEWPORT: Viewport = { themeColor: Colors.Background };

interface RootDocumentProps {
  /** <html lang> değeri; sunucuda yazılır, JS'siz okuyucular da doğru dili görür */
  readonly lang: Locale;
  /** <head> içinde gövdeden önce çalışan ek satır içi script (örn. 404'te adrese göre dil seçimi) */
  readonly inlineScript?: string;
  readonly children: ReactNode;
}

/**
 * Sitenin üç kök şablonunun ([lang], kök yönlendirme ve global 404) ortak HTML iskeleti.
 * Yerel olarak barındırılan yazı tiplerini, tasarım tokenlarını, global stilleri ve GTM'i bağlar.
 */
export default function RootDocument({ lang, inlineScript, children }: RootDocumentProps) {
  return (
    // motion-safe:scroll-smooth: sayfa içi bağlantılar tarayıcının yerel yumuşak kaydırmasıyla gider; hareketi azaltma açıkken anında atlar.
    // Fare tekerleği ve dokunmatik kaydırma tamamen tarayıcıya bırakılır (JS kaydırma kütüphanesi yok).
    <html
      lang={lang}
      // Satır içi scriptler hidrasyondan önce <html>'i değiştirir (data-dot-write, 404'te lang); bu fark beklenen bir durumdur
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${doto.variable} text-(length:--text-root-val) motion-safe:scroll-smooth`}
    >
      <head>
        {/* Tasarım tokenları: globals.css'teki her `--*-val` değişkeni DesignSystem enumlarından gelir */}
        <style dangerouslySetInnerHTML={{ __html: DESIGN_TOKENS_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: DOT_WRITE_SCRIPT }} />
        {inlineScript ? <script dangerouslySetInnerHTML={{ __html: inlineScript }} /> : null}
        <script dangerouslySetInnerHTML={{ __html: GTM_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased overflow-x-hidden bg-background bg-(image:--dot-field-val) [background-size:var(--dot-field-size-val)_var(--dot-field-size-val)] text-on-surface font-sans select-none">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
