"use client";

import { usePathname } from "next/navigation";
import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import Box from "@/Components/Box";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";
import NavigationDownloadGlyph from "@/Components/NavigationDownloadGlyph";
import TwinkleDots from "@/Components/TwinkleDots";

interface NavigationHeaderProps {
  readonly currentLocale: Locale;
}

/**
 * Üst gezinme çubuğu (Navbar) bileşeni.
 * Eski sitedeki özgün tasarımı birebir yansıtır:
 * - "■ babacan.me" monospace marka logosu
 * - Dil değiştirici buton (TR <-> EN)
 * - Doğrudan dil bazlı PDF CV indirme bağlantısı
 */
export default function NavigationHeader({ currentLocale }: NavigationHeaderProps) {
  const pathname = usePathname() || `/${currentLocale}`;
  const targetLocale: Locale = currentLocale === "tr" ? "en" : "tr";
  const { nav, hero } = UI_DICTIONARY;
  // Ana sayfada satır Hero'nun kadraj köşelerinin içine girer; diğer sayfalarda içerikle aynı hizadadır
  const isHome = pathname === `/${currentLocale}`;

  // Mevcut yolun dil önekini hedef dille değiştirir (/tr/... -> /en/...)
  const switchLocalePath = pathname.startsWith(`/${currentLocale}`)
    ? pathname.replace(`/${currentLocale}`, `/${targetLocale}`)
    : `/${targetLocale}`;

  const handleLanguageSwitch = () => {
    try {
      localStorage.setItem("site-lang", targetLocale);
    } catch {
      // localStorage erişim engelleri durumunda sessizce geç
    }
  };

  const cvHref =
    currentLocale === "tr"
      ? "/cv/Baris_Salih_Babacan_CV_TR.pdf"
      : "/cv/Baris_Salih_Babacan_CV_EN.pdf";

  return (
    <>
      <TextLink
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:bg-primary focus:text-surface font-label-mono text-xs"
      >
        {nav.skipToContent[currentLocale]}
      </TextLink>
      {/* Çubuksuz HUD satırı: zemin ve kenarlık yok, Hero'nun kadraj köşelerinin içinde durur */}
      <Box
        as="header"
        className="absolute top-0 left-0 w-full z-50 pt-8"
        aria-label={nav.mainNav[currentLocale]}
      >
        <Box className="max-w-container-max mx-auto px-margin-desktop">
          <Box className={`${isHome ? "px-6" : ""} flex items-center justify-between gap-4 font-label-mono text-label-sm`}>
            {/* Doto monogram; başlıklar gibi birkaç noktası rastgele söner */}
            <TextLink
              href={`/${currentLocale}`}
              aria-label={nav.home[currentLocale]}
              data-dot-host=""
              className="relative font-dot font-bold text-2xl leading-none text-on-surface hover:text-primary inline-flex items-center min-h-9 transition-colors duration-(--motion-fast-val)"
            >
              <Text as="span" aria-hidden="true">
                BSB
              </Text>
              <TwinkleDots />
            </TextLink>

            <Box className="flex items-center gap-3 text-on-surface-variant">
              <TextLink
                href={switchLocalePath}
                onClick={handleLanguageSwitch}
                className="hover:text-primary inline-flex items-center min-h-9 transition-colors duration-(--motion-fast-val)"
                aria-label={nav.switchLang[currentLocale]}
              >
                {currentLocale === "tr" ? "EN" : "TR"}
              </TextLink>
              <Text as="span" aria-hidden="true">
                ·
              </Text>
              <TextLink
                href={cvHref}
                download
                className="hover:text-primary inline-flex items-center justify-end gap-1.5 min-h-9 w-(--nav-cv-link-val) transition-colors duration-(--motion-fast-val)"
              >
                <NavigationDownloadGlyph />
                {hero.downloadCV[currentLocale]}
              </TextLink>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
