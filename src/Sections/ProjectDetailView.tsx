import type { ReactNode } from "react";
import {
  DIRECTORY_ORDER,
  PROJECT_DATA,
  isStudioProject,
  liveLinkLabel,
  projectVisualKind,
  type ProjectKey,
} from "@/Data/projectsData";
import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { projectsSegment } from "@/Utils/seo";
import Box from "@/Components/Box";
import Button from "@/Components/Button";
import Heading from "@/Components/Heading";
import Icon from "@/Components/Icon";
import Img from "@/Components/Img";
import LatinText from "@/Components/LatinText";
import List from "@/Components/List";
import ListItem from "@/Components/ListItem";
import Tag from "@/Components/Tag";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";
import ArchitectureDiagram from "@/Components/ArchitectureDiagram";
import {
  ButtonSize,
  ButtonVariant,
  FontSize,
  HeadingVariant,
  LayoutWidth,
  TagSize,
  TagVariant,
  TextVariant,
} from "@/DesignSystem";
import ProjectScreenshots from "./ProjectScreenshots";
import ProjectTile from "./ProjectTile";
import LeaderRow from "./LeaderRow";

/** Gövde paragrafı: uzun metin için Body Medium (16px) */
const PROSE_CLASS = "font-body-md text-on-surface-variant text-base leading-relaxed";

interface DetailSectionProps {
  readonly id: string;
  readonly title: string;
  readonly children: ReactNode;
}

/** Gövdedeki bir bölüm: üstte küçük mono başlık, altında okuma genişliğinde metin */
function DetailSection({ id, title, children }: DetailSectionProps) {
  return (
    <Box as="section" aria-labelledby={id} className="flex flex-col gap-4" style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
      <Heading id={id} level={2} variant={HeadingVariant.Eyebrow} className="text-label-sm text-on-surface-variant">
        {title}
      </Heading>
      {children}
    </Box>
  );
}

function Paragraph({ id, children }: { readonly id?: string; readonly children: ReactNode }) {
  return (
    <Text id={id} className={PROSE_CLASS}>
      {children}
    </Text>
  );
}

export interface ProjectDetailViewProps {
  readonly slug: ProjectKey;
  readonly currentLocale: Locale;
}

/**
 * Proje sayfası, ekran duvarının devamı: ad ve tek cümlelik özetin hemen ardından projenin ekranları gelir
 * (telefon ekranları, site görüntüsü ya da ekranı yoksa mimari diyagram). Metin ekranların altında kalır:
 * solda yapışkan künye (rol, yıl/stüdyo, teknoloji), sağda kısa bölümler. Sonda sıradaki proje bir kart olarak durur.
 */
export default function ProjectDetailView({ slug, currentLocale: lang }: ProjectDetailViewProps) {
  const project = PROJECT_DATA[slug];
  const { nav, projectsPage, projectDetail: t } = UI_DICTIONARY;
  const projectsPath = `/${lang}/${projectsSegment(lang)}`;
  const title = project.title[lang];
  const kind = projectVisualKind(project);

  const studio = isStudioProject(project);
  const rows = [
    { label: t.role[lang], value: project.role[lang] },
    studio ? { label: t.studio[lang], value: "garage.ist" } : { label: t.year[lang], value: project.year[lang] },
  ];

  // Sonraki proje Projeler sayfasındaki sırayı izler; sondan başa döner
  const nextKey = DIRECTORY_ORDER[(DIRECTORY_ORDER.indexOf(slug) + 1) % DIRECTORY_ORDER.length];

  const screenshots = project.screenshots ?? [];
  const highlights = project.highlights[lang];
  const site = kind === "site" ? screenshots[0] : undefined;
  const hasDiagram = Boolean(project.mermaidDiagram);
  const diagram = hasDiagram ? (
    <ArchitectureDiagram
      slug={slug}
      source={project.mermaidDiagram}
      describedBy={project.architectureText ? "architecture-text" : undefined}
      label={`${title} ${t.diagramLabel[lang]}`}
    />
  ) : null;

  return (
    <Box className="pt-24 pb-20 max-w-container-max mx-auto px-margin-desktop min-h-screen">
      {/* px-6: içerik, her sayfada aynı iç boşluğu alan üst menüdeki logoyla hizalanır */}
      <Box className="px-6">
        <Box
          as="nav"
          aria-label={nav.breadcrumb[lang]}
          className="mb-8 font-label-mono text-label-xs text-on-surface-variant flex flex-wrap items-center gap-x-2"
        >
          <TextLink
            href={`/${lang}`}
            className="inline-flex items-center min-h-9 hover:text-primary transition-colors duration-(--motion-fast-val)"
          >
            {projectsPage.breadcrumbHome[lang]}
          </TextLink>
          <Text as="span" aria-hidden="true">/</Text>
          <TextLink
            href={projectsPath}
            className="inline-flex items-center min-h-9 hover:text-primary transition-colors duration-(--motion-fast-val)"
          >
            {projectsPage.title[lang]}
          </TextLink>
          <Text as="span" aria-hidden="true">/</Text>
          <Text as="span" aria-current="page" className="text-on-surface">
            <LatinText text={title} />
          </Text>
        </Box>

        <Box as="header" className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Box className="flex flex-col gap-5 min-w-0">
            {/* Ana sayfa bölüm başlıklarıyla aynı akışkan ölçek; uzun adlar ("Gayrimenkul Dünyası") dar ekrana sığar */}
            <Heading level={1} variant={HeadingVariant.PageTitle} style={{ fontSize: FontSize.SectionTitleFluid }}>
              {title}
            </Heading>
            <Box className="flex flex-wrap items-center gap-x-3 gap-y-2 font-label-mono text-label-sm text-on-surface-variant">
              <Tag variant={TagVariant.Status} size={TagSize.Medium}>
                {project.status[lang]}
              </Tag>
              <LatinText text={project.category[lang]} />
            </Box>
            <Text variant={TextVariant.Lead} className="text-on-surface" style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
              {project.summary[lang]}
            </Text>
          </Box>

          {project.liveUrl || project.githubUrl ? (
            <Box className="flex flex-col sm:flex-row gap-3 shrink-0">
              {project.githubUrl ? (
                <Button
                  href={project.githubUrl}
                  external
                  variant={ButtonVariant.Text}
                  size={ButtonSize.Medium}
                  icon={<Icon name="north_east" className="w-4 h-4" />}
                >
                  {t.repo[lang]}
                </Button>
              ) : null}
              {project.liveUrl ? (
                <Button
                  href={project.liveUrl}
                  external
                  variant={ButtonVariant.Outline}
                  size={ButtonSize.Medium}
                  className="w-full sm:w-auto"
                  icon={<Icon name="north_east" className="w-4 h-4" />}
                >
                  {liveLinkLabel(project.liveUrl, lang)}
                </Button>
              ) : null}
            </Box>
          ) : null}
        </Box>

        {/* Sahne: sayfa projenin ekranlarıyla açılır */}
        {kind === "name" ? null : (
          <Box as="figure" aria-label={t.screenshots[lang]} className="mt-12">
            {kind === "phones" ? <ProjectScreenshots screenshots={screenshots} lang={lang} /> : null}
            {site ? (
              <Img
                src={site.src}
                alt={site.alt[lang]}
                width={1280}
                height={800}
                decoding="async"
                className="block w-full h-auto rounded border border-on-surface/10"
              />
            ) : null}
            {kind === "diagram" ? diagram : null}
          </Box>
        )}

        <Box className="mt-16 border-t border-dotted border-on-surface/25 pt-10 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-12">
          {/* Künye: geniş ekranda metin akarken yanında kalır */}
          <Box as="aside" className="font-label-mono text-label-sm w-full max-w-md lg:max-w-none lg:sticky lg:top-24 lg:self-start">
            {rows.map((row) => (
              <LeaderRow key={row.label} label={row.label} value={row.value} />
            ))}
            <Box className="py-2">
              <Text as="span" className="block text-on-surface-variant">
                {t.stack[lang]}
              </Text>
              <Text as="span" lang="en" className="block mt-1 text-on-surface leading-relaxed">
                {project.tech.join(" · ")}
              </Text>
            </Box>
          </Box>

          <Box className="lg:col-span-2 min-w-0 flex flex-col gap-12">
            <Text className={PROSE_CLASS} style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
              {project.description[lang]}
            </Text>

            {highlights.length > 0 ? (
              <DetailSection id="highlights" title={t.highlights[lang]}>
                <List className="space-y-3">
                  {highlights.map((item) => (
                    <ListItem key={item} className={`flex items-start gap-3 ${PROSE_CLASS}`}>
                      <Box className="size-1.5 bg-primary shrink-0 mt-2.5" aria-hidden="true" />
                      {item}
                    </ListItem>
                  ))}
                </List>
              </DetailSection>
            ) : null}

            {project.executiveSummary ? (
              <DetailSection id="overview" title={t.overview[lang]}>
                <Paragraph>{project.executiveSummary[lang]}</Paragraph>
              </DetailSection>
            ) : null}

            {project.problem ? (
              <DetailSection id="problem" title={t.problem[lang]}>
                <Paragraph>{project.problem[lang]}</Paragraph>
              </DetailSection>
            ) : null}

            {project.solution ? (
              <DetailSection id="approach" title={t.approach[lang]}>
                <Paragraph>{project.solution[lang]}</Paragraph>
              </DetailSection>
            ) : null}

            {project.architectureText ? (
              <DetailSection id="architecture" title={t.architecture[lang]}>
                <Paragraph id="architecture-text">{project.architectureText[lang]}</Paragraph>
              </DetailSection>
            ) : null}

            {/* Ekranı olan projede diyagram sahnede değil, mimari metninin altında durur */}
            {hasDiagram && kind !== "diagram" ? diagram : null}

            {project.tradeoffs ? (
              <DetailSection id="tradeoffs" title={t.tradeoffs[lang]}>
                <Paragraph>{project.tradeoffs[lang]}</Paragraph>
              </DetailSection>
            ) : null}
          </Box>
        </Box>

        {/* Sayfa sonu: tüm projelere dönüş ve sıradaki proje, ekran duvarındaki kartıyla */}
        <Box
          as="nav"
          aria-label={t.pagerLabel[lang]}
          className="mt-20 border-t border-dotted border-on-surface/25 pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6"
        >
          <Box className="flex flex-col gap-2 font-label-mono text-label-sm">
            <TextLink
              href={projectsPath}
              className="inline-flex items-center gap-2 min-h-9 w-fit text-on-surface-variant hover:text-primary transition-colors duration-(--motion-fast-val)"
            >
              <Icon name="chevron_left" className="w-4 h-4" />
              {t.allProjects[lang]}
            </TextLink>
          </Box>
          <Box className="lg:col-start-3 flex flex-col gap-4">
            <Text as="span" className="font-label-mono text-label-sm text-on-surface-variant">
              {t.next[lang]}
            </Text>
            <List>
              <ProjectTile projectKey={nextKey} lang={lang} />
            </List>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
