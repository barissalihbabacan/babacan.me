import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Colors, DESIGN_TOKENS_CSS } from "@/DesignSystem";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { SITE_NAME, SITE_URL, siteMetadata } from "@/Utils/seo";
import { doto, inter, jetbrainsMono } from "./fonts";

/** Google Tag Manager kapsayıcısı; GA4 verisini GTM iletir (bkz. CLAUDE.md §6). */
const GTM_ID = "GTM-5XX6K3J5";
const GTM_SCRIPT = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","${GTM_ID}");`;
// shortcut: kök şablon [lang] parametresini göremediği için <html lang> yolu okuyarak düzeltilir; JS'siz tarayıcı "tr" görür. Çok köklü şablona geçince kaldır.
// Hareket açıkken nokta matris yazılar el yazısı animasyonu başlayana kadar gizlenir (bkz. TwinkleDots)
const DOT_WRITE_SCRIPT = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-dot-write","");`;
const HTML_LANG_SCRIPT = `document.documentElement.lang=location.pathname.startsWith("/en")?"en":"tr";`;
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...siteMetadata({
    title: UI_DICTIONARY.seo.title.en,
    description: UI_DICTIONARY.seo.description.en,
    shareDescription: UI_DICTIONARY.seo.shareDescription.en,
  }),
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

export const viewport: Viewport = { themeColor: Colors.Background };

interface RootLayoutProps {
  readonly children: ReactNode;
}

/**
 * Next.js kök şablon bileşeni.
 * Yerel olarak barındırılan Inter ve JetBrains Mono yazı tiplerini ve global stilleri bağlar.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${doto.variable} text-(length:--text-root-val) motion-safe:scroll-smooth`}
    >
      <head>
        {/* Tasarım tokenları: globals.css'teki her `--*-val` değişkeni DesignSystem enumlarından gelir */}
        <style dangerouslySetInnerHTML={{ __html: DESIGN_TOKENS_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: HTML_LANG_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: DOT_WRITE_SCRIPT }} />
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
