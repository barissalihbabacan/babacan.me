"use client";

import { useState, useEffect } from "react";
import CustomGithubCalendar from "./CustomGithubCalendar";
import { loadGithubData, type GithubData } from "@/Utils/githubData";
import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { PROJECT_DATA, type ProjectKey } from "@/Data/projectsData";
import Icon from "@/Components/Icon";
import Box from "@/Components/Box";
import RevealSection from "@/Components/RevealSection";
import Heading from "@/Components/Heading";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";
import List from "@/Components/List";
import ListItem from "@/Components/ListItem";
import GithubActivityContributionsGlyph from "@/Components/GithubActivityContributionsGlyph";
import GithubActivityExternalGlyph from "@/Components/GithubActivityExternalGlyph";
import LatinText from "@/Components/LatinText";
import { FontSize, HeadingVariant, TextVariant } from "@/DesignSystem";

// Dil histogramı: her dil kendi satırında, payı bu kadar kare üzerinden doldurulur (kare başına %2)
const LANGUAGE_CELLS = 50;
const LANGUAGE_CELL_KEYS = Array.from({ length: LANGUAGE_CELLS }, (_, i) => i);

// Kodu herkese açık projeler; kartları Projeler bölümünde, burada repo linkleri yer alır
const OPEN_SOURCE: readonly ProjectKey[] = ["osmos", "mythos"];

export interface GithubActivityProps {
  readonly currentLocale: Locale;
}

export default function GithubActivity({ currentLocale }: GithubActivityProps) {
  const isTr = currentLocale === "tr";
  const { github } = UI_DICTIONARY;
  const [data, setData] = useState<GithubData | null>(null);

  useEffect(() => {
    void loadGithubData().then((res) => {
      if (res) setData(res);
    });
  }, []);

  const languages = data?.languages ?? {};
  const langEntries = Object.entries(languages).sort((a, b) => b[1] - a[1]);
  const totalBytes = langEntries.reduce((acc, [, bytes]) => acc + bytes, 0);
  // Tek ondalık ve rakam genişliğinde boşlukla (U+2007) 4 karaktere tamamlanır; sütunda % ve virgüller hizalanır
  const formatShare = (bytes: number): string => {
    const value = ((bytes / totalBytes) * 100)
      .toLocaleString(isTr ? "tr-TR" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
      .padStart(4, " ");
    return isTr ? `%${value}` : `${value}%`;
  };

  return (
    <RevealSection
      id="opensource"
      className="relative min-h-screen border-t border-dotted border-on-surface/25 py-section-y overflow-hidden"
    >
      <Box className="max-w-container-max mx-auto px-margin-desktop relative z-10">
        <Box className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-vh-4">
          <Box className="flex-1">
            <Box className="flex items-center gap-4 mb-4">
              <Text as="span" variant={TextVariant.Label} className="text-label-xs text-on-surface-variant">
                <LatinText text={github.sectionLabel[currentLocale]} />
              </Text>
              <Box className="flex-1 border-t border-dotted border-on-surface/25 max-w-xs" />
            </Box>
            <Heading
              level={2}
              variant={HeadingVariant.Scan}
              className="mb-2"
              style={{ fontSize: FontSize.SectionTitleFluid }}
            >
              {github.title[currentLocale]}
            </Heading>
            <Box className="font-label-mono text-xs text-on-surface-variant flex items-center gap-2">
              <GithubActivityContributionsGlyph />
              {github.contributionsLabel[currentLocale]}
            </Box>
          </Box>
          <TextLink
            href="https://github.com/barissalihbabacan"
            external
            className="flex items-center gap-2 font-label-mono text-xs text-on-surface-variant hover:text-primary transition-colors border border-on-surface/10 hover:border-primary/50 px-4 py-2"
          >
            <Text as="span">github.com/barissalihbabacan</Text>
            <GithubActivityExternalGlyph />
          </TextLink>
        </Box>

        <Box className="flex flex-col gap-8">
          <Box className="space-y-8">
            <Box>
              <Heading level={3} variant={HeadingVariant.Eyebrow} className="text-label-xs text-on-surface-variant mb-3">
                {github.featured[currentLocale]}
              </Heading>
              <List className="flex flex-wrap gap-3">
                {OPEN_SOURCE.map((slug) => {
                  const url = PROJECT_DATA[slug]?.githubUrl ?? "";
                  return (
                    <ListItem key={slug}>
                      <TextLink
                        href={url}
                        external
                        aria-label={`${url.replace("https://github.com/", "")} — ${github.viewRepo[currentLocale]}`}
                        className="inline-flex items-center gap-2 min-h-9 px-3 border border-on-surface/10 hover:border-primary/60 font-label-mono text-xs text-on-surface hover:text-primary transition-colors duration-(--motion-fast-val) ease-(--ease-out-expo-val) hover:bg-card-hover-bg"
                      >
                        <Text as="span" lang="en">{url.replace("https://github.com/", "")}</Text>
                        <Icon name="north_east" className="w-3.5 h-3.5 text-on-surface-variant" />
                      </TextLink>
                    </ListItem>
                  );
                })}
              </List>
            </Box>

            <Box className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Box className="p-4 border border-dotted border-on-surface/25">
                <Box className="font-label-mono text-label-xs text-on-surface-variant mb-1">
                  {github.publicRepos[currentLocale]}
                </Box>
                <Box className="text-2xl font-medium text-on-surface font-display-lg tabular-nums">
                  {data?.repoCount !== undefined ? data.repoCount : "—"}
                </Box>
              </Box>

              <Box className="p-4 border border-dotted border-on-surface/25">
                <Box className="font-label-mono text-label-xs text-on-surface-variant mb-1">
                  {github.organizations[currentLocale]}
                </Box>
                <Box className="text-2xl font-medium text-on-surface font-display-lg tabular-nums">
                  {data?.orgCount !== undefined ? data.orgCount : "—"}
                </Box>
              </Box>

              <Box className="p-4 border border-dotted border-on-surface/25">
                <Box className="font-label-mono text-label-xs text-on-surface-variant mb-1">
                  {github.yearContributions[currentLocale]}
                </Box>
                <Box className="text-2xl font-medium text-on-surface font-display-lg tabular-nums">
                  {data?.contributions?.total !== undefined
                    ? data.contributions.total.toLocaleString(isTr ? "tr-TR" : "en-US")
                    : "—"}
                </Box>
              </Box>
            </Box>

            {/* GitHub Katkı Takvimi */}
            <Box className="p-4 sm:p-6 border border-dotted border-on-surface/25">
              <CustomGithubCalendar lang={currentLocale} />
            </Box>

            {/* Dil Dağılımı */}
            {totalBytes > 0 && (
              <Box className="p-4 sm:p-6 border border-dotted border-on-surface/25">
                <Heading level={3} variant={HeadingVariant.Eyebrow} className="text-label-xs text-on-surface-variant mb-4">
                  {github.langDist[currentLocale]}
                </Heading>

                {/* Terminal histogramı: ad · dolu/boş kareler · pay; küçük paylar da en az bir kare alır */}
                <Box className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 text-xs font-label-mono">
                  {langEntries.slice(0, 6).map(([langName, bytes]) => {
                    const filled = Math.max(1, Math.round((bytes / totalBytes) * LANGUAGE_CELLS));
                    return (
                      <Box key={langName} className="contents" title={`${langName}: ${formatShare(bytes)}`}>
                        <Text as="span" className="text-on-surface" lang="en">{langName}</Text>
                        <Box className="flex gap-0.5" aria-hidden="true">
                          {LANGUAGE_CELL_KEYS.map((i) => (
                            // Dar ekranda tek sıradakiler gizlenir: 25 kare kalır, oran değişmez
                            <Box
                              key={i}
                              className={`h-2.5 flex-1 ${i % 2 ? "max-sm:hidden" : ""} ${i < filled ? "bg-primary" : "bg-surface-container-highest"}`}
                            />
                          ))}
                        </Box>
                        <Text as="span" className="text-on-surface-variant tabular-nums whitespace-pre">{formatShare(bytes)}</Text>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </RevealSection>
  );
}
