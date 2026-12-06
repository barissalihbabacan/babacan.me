import type { ReactNode } from "react";
import { LOCALES, type Locale, type LocalizedText } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { PROJECT_DATA } from "@/Data/projectsData";
import LatinText from "@/Components/LatinText";
import Icon from "@/Components/Icon";
import Button from "@/Components/Button";
import Box from "@/Components/Box";
import Heading from "@/Components/Heading";
import Text from "@/Components/Text";
import LineBreak from "@/Components/LineBreak";
import TextLink from "@/Components/TextLink";
import { ButtonSize, ButtonVariant, FontSize, HeadingVariant, TextVariant } from "@/DesignSystem";

/**
 * Kaydırma göstergesi: nokta matris iki aşağı ok (5 sütun). "X" yanan nokta, "." boşluk.
 * Satırlar yukarıdan aşağı sırayla yanar; okun aktığı izlenimini verir.
 */
const CUE_ROWS = ["X...X", ".X.X.", "..X..", "X...X", ".X.X.", "..X.."] as const;

const SHIPPED_COUNT = Object.values(PROJECT_DATA).filter((p) => p.shipped).length;

interface StableLabelProps {
  readonly text: LocalizedText;
  readonly currentLocale: Locale;
  /** Metinle birlikte ortalanan simge; düğmenin `icon` alanı yerine burada verilir */
  readonly icon?: ReactNode;
}

/**
 * Her dildeki metni aynı hücreye üst üste koyar, yalnızca geçerli dili gösterir. Etiket en uzun dil kadar yer kaplar;
 * böylece dil değişince düğme genişlikleri ve yanlarındaki öğelerin (kaydırma göstergesi) yeri değişmez.
 */
function StableLabel({ text, currentLocale, icon }: StableLabelProps) {
  return (
    <Text as="span" className="grid justify-items-center">
      {LOCALES.map((locale) => (
        <Text
          key={locale}
          as="span"
          aria-hidden={locale === currentLocale ? undefined : true}
          className={`col-start-1 row-start-1 inline-flex items-center gap-(--btn-gap)${locale === currentLocale ? "" : " invisible"}`}
        >
          {text[locale]}
          {icon}
        </Text>
      ))}
    </Text>
  );
}

export interface HeroSectionProps {
  readonly currentLocale: Locale;
}

/**
 * Ana sayfa Hero (Karşılama) bölümü.
 * Grafik yok: nokta matris ad tam genişlikte sahnenin kendisidir; altında solda özet,
 * sağda bir tarama raporu gibi duran değerler.
 */
export default function HeroSection({ currentLocale }: HeroSectionProps) {
  const isTr = currentLocale === "tr";
  const { hero } = UI_DICTIONARY;
  const stats = [
    { value: String(SHIPPED_COUNT), label: hero.stat1_lbl[currentLocale], href: `/${currentLocale}/${isTr ? "projeler" : "projects"}?filter=shipped` },
    { value: hero.stat2_val[currentLocale], label: hero.stat2_lbl[currentLocale] },
    { value: hero.stat3_val[currentLocale], label: hero.stat3_lbl[currentLocale] },
    { value: hero.stat4_val[currentLocale], label: hero.stat4_lbl[currentLocale] },
  ];

  return (
    <Box as="section" id="hero" className="relative min-h-screen flex flex-col overflow-hidden">
      <Box className="relative flex-1 flex flex-col max-w-container-max mx-auto px-margin-desktop w-full py-6 lg:py-8">
        {/* Kadraj köşeleri */}
        <Box className="absolute top-6 left-margin-desktop size-4 border-t border-l border-on-surface/40" aria-hidden="true" />
        <Box className="absolute top-6 right-margin-desktop size-4 border-t border-r border-on-surface/40" aria-hidden="true" />
        <Box className="absolute bottom-6 left-margin-desktop size-4 border-b border-l border-on-surface/40" aria-hidden="true" />
        <Box className="absolute bottom-6 right-margin-desktop size-4 border-b border-r border-on-surface/40" aria-hidden="true" />

        {/* Üst okuma satırı */}
        <Box className="flex flex-wrap items-start justify-between gap-4 pt-20 px-6">
          <Text as="span" variant={TextVariant.Label} className="text-label-sm text-on-surface-variant">
            <LatinText text={hero.roles[currentLocale]} />
          </Text>
        </Box>

        {/* Ad tam genişlikte; altında özet ve değerler */}
        <Box className="mt-auto px-6 pb-8">
          <Heading
            level={1}
            variant={HeadingVariant.Scan}
            dotWriteScale={0.9}
            className="mb-10"
            style={{ fontSize: FontSize.HeroNameFluid }}
          >
            {hero.name.first}
            <LineBreak />
            <Text as="em" className="not-italic text-on-surface-variant">
              {hero.name.last}
            </Text>
          </Heading>

          <Box className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:items-end">
            <Box>
              <Text className="font-body-lg text-on-surface-variant mb-8 max-w-140">
                {hero.subtitle[currentLocale]}
              </Text>

              <Box className="flex flex-wrap gap-4">
                <Button
                  href="#projects"
                  variant={ButtonVariant.Filled}
                  size={ButtonSize.Large}
                >
                  <StableLabel
                    text={hero.viewWork}
                    currentLocale={currentLocale}
                    icon={<Icon name="arrow_forward" className="w-4 h-4" />}
                  />
                </Button>
                <Button href="#contact" variant={ButtonVariant.Muted} size={ButtonSize.Large}>
                  <StableLabel text={hero.getInTouch} currentLocale={currentLocale} />
                </Button>

                {/* Kaydırma göstergesi: butonlarla değerler arasındaki boşluğun ortasında */}
                <Box className="hidden lg:flex flex-1 justify-center">
                  <TextLink
                    href="#projects"
                    className="group flex flex-col items-center gap-2 min-h-9 text-on-surface-variant hover:text-primary transition-colors"
                  >
                    <Text as="span" className="font-label-mono text-label-xs">{hero.scroll[currentLocale]}</Text>
                    <Box
                      className="grid grid-cols-5 gap-0.5 transition-transform group-hover:translate-y-0.5"
                      aria-hidden="true"
                    >
                      {CUE_ROWS.flatMap((row, r) =>
                        [...row].map((cell, c) => (
                          <Box
                            key={`${r}-${c}`}
                            className={cell === "X" ? "size-1 bg-current opacity-50 motion-safe:animate-scroll-cue" : "size-1"}
                            style={
                              cell === "X"
                                ? { animationDelay: `calc(var(--motion-scroll-cue-val) * ${r} / ${CUE_ROWS.length})` }
                                : undefined
                            }
                          />
                        )),
                      )}
                    </Box>
                  </TextLink>
                </Box>
              </Box>
            </Box>

            {/* Okuma değerleri: tarama raporu gibi, noktalı çizgiyle hizalı */}
            <Box className="w-full lg:w-80 font-label-mono text-label-sm">
              {stats.map((stat) => {
                const row = (
                  <>
                    <Text as="span" className="text-on-surface-variant whitespace-pre-line">{stat.label}</Text>
                    <Box className="flex-1 border-b border-dotted border-on-surface/30 mb-1 min-w-6" aria-hidden="true" />
                    <Text as="span" className="text-on-surface tabular-nums text-base">{stat.value}</Text>
                  </>
                );
                return stat.href ? (
                  <TextLink key={stat.value} href={stat.href} className="flex items-end gap-3 py-2 min-h-9 hover:text-primary group">
                    {row}
                  </TextLink>
                ) : (
                  <Box key={stat.value} className="flex items-end gap-3 py-2 min-h-9">
                    {row}
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
