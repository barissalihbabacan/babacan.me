import localFont from "next/font/local";
import { Doto } from "next/font/google";

/**
 * Yerel olarak barındırılan (self-hosted) Inter değişken yazı tipi.
 * GDPR (KVKK / DSGVO) gereği hiçbir dış Google sunucusuna istek atılmaz.
 */
export const inter = localFont({
  src: "../Fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
});

/**
 * Yerel olarak barındırılan JetBrains Mono yazı tipi.
 */
export const jetbrainsMono = localFont({
  src: [
    {
      path: "../Fonts/JetBrainsMono-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../Fonts/JetBrainsMono-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/**
 * Nokta matris başlık yazı tipi (point cloud dilindeki görünen başlıklar).
 * next/font/google dosyaları derleme zamanında indirip siteyle birlikte sunar;
 * ziyaretçinin tarayıcısı Google sunucularına istek atmaz.
 */
export const doto = Doto({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  variable: "--font-doto",
  display: "swap",
});
