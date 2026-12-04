import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import ProjectCard from "./ProjectCard";
import ProjectRecord from "./ProjectRecord";
import LeaderRow from "./LeaderRow";
import Box from "@/Components/Box";
import RevealSection from "@/Components/RevealSection";
import Heading from "@/Components/Heading";
import Text from "@/Components/Text";
import List from "@/Components/List";
import { FontSize, HeadingVariant, TextVariant } from "@/DesignSystem";
import { PROJECT_DATA, type ProjectKey } from "@/Data/projectsData";
import { projectsSegment } from "@/Utils/seo";

/** Tam kayıt olarak öne çıkan proje */
const LEAD: ProjectKey = "mythos";
/** Altında tek satırlık dizin; Osmos'un yönü henüz netleşmediği için öne çıkarılmaz */
const INDEX: readonly ProjectKey[] = ["sortify", "plus-tv", "qpass", "itrms", "osmos"];

const ALL = Object.values(PROJECT_DATA);
const COUNTS = {
  garage: ALL.filter((p) => p.year.en === "Garage.ist").length,
  shipped: ALL.filter((p) => p.shipped).length,
  all: ALL.length,
};

export interface ProjectsSectionProps {
  readonly currentLocale: Locale;
}

/**
 * Ana sayfa Seçilmiş çalışmalar bölümü: bir öne çıkan kayıt, altında kısa dizin,
 * en sonda Hero'daki gibi noktalı çizgili bir okuma (Garage.ist, yayınlananlar, tümü).
 */
export default function ProjectsSection({ currentLocale }: ProjectsSectionProps) {
  const { projects } = UI_DICTIONARY;
  const base = `/${currentLocale}/${projectsSegment(currentLocale)}`;
  const readout = [
    { label: projects.index.garage[currentLocale], value: COUNTS.garage, href: `${base}?filter=garage` },
    { label: projects.index.shipped[currentLocale], value: COUNTS.shipped, href: `${base}?filter=shipped` },
    { label: projects.index.all[currentLocale], value: COUNTS.all, href: base },
  ];

  return (
    <RevealSection
      id="projects"
      className="relative border-t border-dotted border-on-surface/25 py-section-y overflow-hidden"
    >
      <Box className="max-w-container-max mx-auto px-margin-desktop relative z-10">
        <Box className="flex items-center gap-4 mb-vh-2">
          <Text as="span" variant={TextVariant.Label} className="text-label-xs text-on-surface-variant">
            {projects.sectionLabel[currentLocale]}
          </Text>
          <Box className="flex-1 border-t border-dotted border-on-surface/25" />
        </Box>

        <Heading level={2} variant={HeadingVariant.Scan} className="mb-vh-4" style={{ fontSize: FontSize.SectionTitleFluid }}>
          {projects.title[currentLocale]}
        </Heading>

        <List className="border-b border-dotted border-on-surface/25">
          <ProjectRecord projectKey={LEAD} lang={currentLocale} />
          {INDEX.map((key) => (
            <ProjectCard key={key} projectKey={key} lang={currentLocale} />
          ))}
        </List>

        {/* Geniş ekranda üstteki kayıtla aynı üç sütunda yan yana, dar ekranda alt alta */}
        <Box className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-x-10 font-label-mono text-label-sm">
          {readout.map((row) => (
            <LeaderRow key={row.href} label={row.label} value={row.value} href={row.href} />
          ))}
        </Box>
      </Box>
    </RevealSection>
  );
}
