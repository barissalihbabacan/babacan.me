import type { Metadata } from "next";
import { LOCALES, type Locale } from "@/I18n";

export const SITE_URL = "https://babacan.me";
/** og:site_name; Discord gibi istemciler kart başlığının üstünde gösterir */
export const SITE_NAME = "Barış Salih Babacan";
/** Tüm sayfaların paylaşım görseli (public/og-image.png, 1200×630); boyut verilince önizleme görseli indirmeden yer ayırır */
const OG_IMAGE = { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: SITE_NAME };
const OG_LOCALE: Readonly<Record<Locale, string>> = { tr: "tr_TR", en: "en_US" };

/** Dile göre proje dizini yolu: /tr/projeler, /en/projects */
export function projectsSegment(lang: Locale): string {
  return lang === "tr" ? "projeler" : "projects";
}

interface PageMetadataInput {
  readonly lang: Locale;
  /** Dil önekinden sonraki yol; "" ana sayfa. Her dil için ayrı üretilir. */
  readonly pathFor: (lang: Locale) => string;
  readonly title: string;
  readonly description: string;
  /** Paylaşım kartları için kısa açıklama (≤125 karakter); verilmezse `description` kullanılır */
  readonly shareDescription?: string;
}

/**
 * Bir sayfanın canonical, hreflang, Open Graph ve Twitter etiketlerini tek yerden kurar.
 * Eski Vite sitesindeki head etiketleriyle aynı alanları üretir.
 */
export function pageMetadata({ lang, pathFor, title, description, shareDescription = description }: PageMetadataInput): Metadata {
  const url = localizedUrl(lang, pathFor);

  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangLanguages(pathFor) },
    openGraph: { type: "website", siteName: SITE_NAME, url, title, description: shareDescription, images: [OG_IMAGE], locale: OG_LOCALE[lang] },
    twitter: { card: "summary_large_image", title, description: shareDescription, images: [OG_IMAGE] },
  };
}

function localizedUrl(lang: Locale, pathFor: (lang: Locale) => string): string {
  return `${SITE_URL}/${lang}${pathFor(lang)}`;
}

/** hreflang eşlemesi: her dilin adresi ve x-default olarak İngilizce sürüm */
export function hreflangLanguages(pathFor: (lang: Locale) => string): Record<string, string> {
  return Object.fromEntries([
    ...LOCALES.map((l) => [l, localizedUrl(l, pathFor)]),
    ["x-default", localizedUrl("en", pathFor)],
  ]);
}

interface SiteMetadataInput {
  readonly title: string;
  readonly description: string;
  readonly shareDescription: string;
}

/**
 * Dil öneki olmayan sayfaların (kök yönlendirme ve 404) varsayılan etiketleri; kök şablonda kullanılır.
 * Paylaşım botları JS çalıştırmadığı için babacan.me kök adresi paylaşıldığında kart bu etiketlerden oluşur.
 * Metin, x-default olan İngilizce sürümdür.
 */
export function siteMetadata({ title, description, shareDescription }: SiteMetadataInput): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: SITE_URL,
      title,
      description: shareDescription,
      images: [OG_IMAGE],
      locale: OG_LOCALE.en,
      alternateLocale: [OG_LOCALE.tr],
    },
    twitter: { card: "summary_large_image", title, description: shareDescription, images: [OG_IMAGE] },
  };
}
