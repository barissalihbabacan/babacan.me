"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import Box from "@/Components/Box";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";
import TwinkleDots from "@/Components/TwinkleDots";
import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";

export interface FooterProps {
  readonly currentLocale: Locale;
}

const LINK_CLASS =
  "hover:text-primary inline-flex items-center min-h-9 transition-colors duration-(--motion-fast-val)";

/** Header ile aynı çubuksuz HUD satırı: solda Doto monogram, sağda `·` ile ayrılmış mono bağlantılar */
export default function Footer({ currentLocale }: FooterProps) {
  const isTr = currentLocale === "tr";
  const { nav } = UI_DICTIONARY;
  // Ana sayfada İletişim bölümü footer'ın hemen üstündedir; oraya giden bağlantı yalnızca diğer sayfalarda gösterilir
  const isHome = (usePathname() || `/${currentLocale}`) === `/${currentLocale}`;
  const links = [
    { href: `/${currentLocale}/${isTr ? "projeler" : "projects"}`, label: nav.projects[currentLocale] },
    { href: `/cv/Baris_Salih_Babacan_CV_${isTr ? "TR" : "EN"}.pdf`, label: "CV", download: true },
    ...(isHome ? [] : [{ href: `/${currentLocale}#contact`, label: nav.contact[currentLocale] }]),
  ];

  return (
    <Box as="footer" className="pt-8 pb-8">
      <Box className="max-w-container-max mx-auto px-margin-desktop">
        <Box className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-label-mono text-label-sm">
          {/* Header'daki Doto monogram; görününce yazılır */}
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

          <Box
            as="nav"
            aria-label={nav.footer[currentLocale]}
            className="flex flex-wrap items-center gap-3 text-on-surface-variant"
          >
            {links.map((link, i) => (
              <Fragment key={link.href}>
                {i > 0 ? (
                  <Text as="span" aria-hidden="true">
                    ·
                  </Text>
                ) : null}
                <TextLink className={LINK_CLASS} href={link.href} download={link.download}>
                  {link.label}
                </TextLink>
              </Fragment>
            ))}
            <Text as="span" aria-hidden="true">
              ·
            </Text>
            <Text as="span">© 2026</Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
