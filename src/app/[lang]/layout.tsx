import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { LOCALES, resolveLocale, type Locale } from "@/I18n";
import NavigationHeader from "@/Sections/NavigationHeader";
import Footer from "@/Sections/Footer";
import JsonLd from "@/Components/JsonLd";
import Box from "@/Components/Box";
import RootDocument, { BASE_METADATA, ROOT_VIEWPORT } from "../RootDocument";

export function generateStaticParams(): readonly { readonly lang: Locale }[] {
  return LOCALES.map((lang) => ({ lang }));
}

/** Başlık, açıklama ve paylaşım etiketlerini her sayfa kendi generateMetadata'sıyla verir */
export const metadata: Metadata = BASE_METADATA;
export const viewport: Viewport = ROOT_VIEWPORT;

interface LangLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly lang: string }>;
}

/**
 * Dil rotasının ([lang]) kök şablonu: <html lang> her dil için sunucuda doğru yazılır.
 * Üst gezinme çubuğu (NavigationHeader), JSON-LD şemaları, ana içerik konteyneri ve alt bilgiyi (Footer) render eder.
 */
export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params;
  const currentLocale = resolveLocale(lang);

  return (
    <RootDocument lang={currentLocale}>
      <Box className="flex min-h-screen flex-col bg-surface text-on-surface font-body-md antialiased selection:bg-primary/20 selection:text-primary relative">
          <JsonLd lang={currentLocale} />
        <NavigationHeader currentLocale={currentLocale} />
        <Box as="main" id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </Box>
        <Footer currentLocale={currentLocale} />
      </Box>
    </RootDocument>
  );
}
