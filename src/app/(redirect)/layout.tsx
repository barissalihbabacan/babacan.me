import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { siteMetadata } from "@/Utils/seo";
import RootDocument, { BASE_METADATA, ROOT_VIEWPORT } from "../RootDocument";

/**
 * Kök (/) adresin şablonu. Paylaşım botları JS çalıştırmadığı için babacan.me paylaşıldığında
 * kart bu etiketlerden oluşur; metin, x-default olan İngilizce sürümdür.
 */
export const metadata: Metadata = {
  ...BASE_METADATA,
  ...siteMetadata({
    title: UI_DICTIONARY.seo.title.en,
    description: UI_DICTIONARY.seo.description.en,
    shareDescription: UI_DICTIONARY.seo.shareDescription.en,
  }),
};

export const viewport: Viewport = ROOT_VIEWPORT;

interface RedirectLayoutProps {
  readonly children: ReactNode;
}

export default function RedirectLayout({ children }: RedirectLayoutProps) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
