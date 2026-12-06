import type { Metadata, Viewport } from "next";
import Box from "@/Components/Box";
import DocumentTitle from "@/Components/DocumentTitle";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { SITE_NAME } from "@/Utils/seo";
import NotFoundView from "@/Sections/NotFoundView";
import RootDocument, { BASE_METADATA, ROOT_VIEWPORT } from "./RootDocument";

const { notFound } = UI_DICTIONARY;
const TITLES = { tr: `${notFound.label.tr} | ${SITE_NAME}`, en: `${notFound.label.en} | ${SITE_NAME}` } as const;

/**
 * 404 tek bir statik dosyadır (out/404.html) ve hangi dilden gelindiğini bilemez. Varsayılan Türkçedir;
 * adres /en ile başlıyorsa bu script gövde çizilmeden önce <html lang="en"> yapar ve CSS İngilizce sürümü gösterir.
 * Sekme başlığını DocumentTitle yönetir; bu yüzden metadata `title` vermez.
 * JS çalıştırmayan okuyucular Türkçe sürümü görür.
 */
const NOT_FOUND_LANG_SCRIPT = `if(location.pathname.startsWith("/en"))document.documentElement.lang="en";`;

export const metadata: Metadata = {
  ...BASE_METADATA,
  description: notFound.lead.tr,
  robots: { index: false },
};

export const viewport: Viewport = ROOT_VIEWPORT;

/** Hiçbir rotayla eşleşmeyen adreslerin 404 sayfası; site birden çok kök şablon kullandığı için kendi iskeletini taşır. */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="tr" inlineScript={NOT_FOUND_LANG_SCRIPT}>
      <DocumentTitle titles={TITLES} />
      <Box className="[html[lang=en]_&]:hidden">
        <NotFoundView currentLocale="tr" />
      </Box>
      <Box className="hidden [html[lang=en]_&]:block">
        <NotFoundView currentLocale="en" />
      </Box>
    </RootDocument>
  );
}
