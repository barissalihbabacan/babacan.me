"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { DIRECTORY_ORDER, PROJECT_DATA, isStudioProject, type ProjectData } from "@/Data/projectsData";
import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import Box from "@/Components/Box";
import Heading from "@/Components/Heading";
import List from "@/Components/List";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";
import { FontSize, HeadingVariant, LayoutWidth, TextVariant } from "@/DesignSystem";
import ProjectTile from "./ProjectTile";
import LeaderRow from "./LeaderRow";

/** Adresteki `?filter=` değerleri; ana sayfadaki okuma satırları `garage` ve `shipped` ile buraya bağlanır */
export const FILTERS = ["all", "garage", "shipped"] as const;
export type FilterCategory = (typeof FILTERS)[number];

const MATCHES: Record<FilterCategory, (project: ProjectData) => boolean> = {
  all: () => true,
  garage: isStudioProject,
  shipped: (project) => Boolean(project.shipped),
};

const ALL_PROJECTS = Object.values(PROJECT_DATA);
const COUNTS: Record<FilterCategory, number> = {
  all: ALL_PROJECTS.length,
  garage: ALL_PROJECTS.filter(MATCHES.garage).length,
  shipped: ALL_PROJECTS.filter(MATCHES.shipped).length,
};

/** Okuma satırlarının sırası ana sayfadaki okumayla aynıdır */
const READOUT_ORDER: readonly FilterCategory[] = ["garage", "shipped", "all"];

const isFilter = (value: string | null): value is FilterCategory =>
  value !== null && (FILTERS as readonly string[]).includes(value);

interface FilterSyncProps {
  readonly onChange: (filter: FilterCategory) => void;
}

/**
 * Adresteki `?filter=` değerini filtre durumuna aktarır. `useSearchParams` statik dışa aktarımda kendi Suspense
 * sınırını istemcide çizilmeye bırakır; bu yüzden yalnızca bu boş bileşen sınırın içindedir ve proje listesi
 * statik HTML'de eksiksiz ("Tümü" filtresiyle) üretilir. Tanınmayan değer adresten sessizce silinir.
 */
function FilterSync({ onChange }: FilterSyncProps) {
  const param = useSearchParams().get("filter");

  useEffect(() => {
    if (isFilter(param)) {
      onChange(param);
      return;
    }
    onChange("all");
    if (param !== null) window.history.replaceState(window.history.state, "", window.location.pathname);
  }, [param, onChange]);

  return null;
}

interface ProjectsDirectoryViewProps {
  readonly currentLocale: Locale;
}

/**
 * Projeler sayfası (ekran duvarı): Doto başlık ve tek cümlelik giriş, ana sayfadaki okumanın aynısı olan filtre
 * satırları, altında her projenin kendi ekranıyla durduğu kart ızgarası. Sıra `DIRECTORY_ORDER`'dır.
 */
export default function ProjectsDirectoryView({ currentLocale }: ProjectsDirectoryViewProps) {
  const { nav, projects, projectsPage } = UI_DICTIONARY;
  const [filter, setFilter] = useState<FilterCategory>("all");

  const selectFilter = (next: FilterCategory): void => {
    setFilter(next);
    const url = next === "all" ? window.location.pathname : `${window.location.pathname}?filter=${next}`;
    window.history.replaceState(window.history.state, "", url);
  };

  const keys = DIRECTORY_ORDER.filter((key) => MATCHES[filter](PROJECT_DATA[key]));
  const count = COUNTS[filter];
  const readoutLabels: Record<FilterCategory, string> = {
    garage: projects.index.garage[currentLocale],
    shipped: projects.index.shipped[currentLocale],
    all: projects.index.all[currentLocale],
  };

  return (
    <Box className="pt-24 pb-20 max-w-container-max mx-auto px-margin-desktop min-h-screen">
      <Suspense fallback={null}>
        <FilterSync onChange={setFilter} />
      </Suspense>

      {/* px-6: içerik, her sayfada aynı iç boşluğu alan üst menüdeki logoyla hizalanır */}
      <Box className="px-6">
        <Box
          as="nav"
          aria-label={nav.breadcrumb[currentLocale]}
          className="mb-8 font-label-mono text-label-xs text-on-surface-variant flex items-center gap-2"
        >
          <TextLink
            href={`/${currentLocale}`}
            className="inline-flex items-center min-h-9 hover:text-primary transition-colors duration-(--motion-fast-val)"
          >
            {projectsPage.breadcrumbHome[currentLocale]}
          </TextLink>
          <Text as="span" aria-hidden="true">/</Text>
          <Text as="span" aria-current="page" className="text-on-surface">
            {projectsPage.title[currentLocale]}
          </Text>
        </Box>

        <Box as="header" className="mb-12">
          <Heading level={1} variant={HeadingVariant.PageTitle} className="mb-6" style={{ fontSize: FontSize.SectionTitleFluid }}>
            {projectsPage.title[currentLocale]}
          </Heading>
          <Text variant={TextVariant.Lead} style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
            {projectsPage.lead[currentLocale]}
          </Text>
        </Box>

        {/* Filtre: ana sayfadaki okumanın aynısı; seçili satırın çizgisi düzleşir */}
        <Box
          role="group"
          aria-label={projectsPage.filterLabel[currentLocale]}
          className="grid grid-cols-1 lg:grid-cols-3 gap-x-10 font-label-mono text-label-sm"
        >
          {READOUT_ORDER.map((id) => (
            <LeaderRow
              key={id}
              label={readoutLabels[id]}
              value={COUNTS[id]}
              pressed={filter === id}
              onPress={() => selectFilter(id)}
            />
          ))}
        </Box>

        <Text className="sr-only" aria-live="polite">
          {`${count} ${count === 1 ? projectsPage.showingOne[currentLocale] : projectsPage.showing[currentLocale]}`}
        </Text>

        <List className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {keys.map((key) => (
            <ProjectTile key={key} projectKey={key} lang={currentLocale} />
          ))}
        </List>
      </Box>
    </Box>
  );
}
