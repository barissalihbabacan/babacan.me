import type { ReactNode } from "react";
import { DIRECTORY_ORDER, PROJECT_DATA, isStudioProject, liveLinkLabel, type ProjectKey } from "@/Data/projectsData";
import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { projectsSegment } from "@/Utils/seo";
import Box from "@/Components/Box";
import Button from "@/Components/Button";
import Heading from "@/Components/Heading";
import Icon from "@/Components/Icon";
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
import LeaderRow from "./LeaderRow";

interface DetailSectionProps {
  readonly id: string;
  readonly title: string;
  /** Ekran görüntüleri gibi geniş içerik başlığın altında tam genişlikte durur */
  readonly wide?: boolean;
  readonly children: ReactNode;
}

/**
 * Proje sayfasında bir bölüm: Yayınlar'daki katalog kaydı gibi noktalı çizgiyle ayrılır;
 * solda mono başlık, sağdaki iki sütunda içerik. Dar ekranda başlık içeriğin üstüne iner.
 */
function DetailSection({ id, title, wide = false, children }: DetailSectionProps) {
  return (
    <Box
      as="section"
      aria-labelledby={id}
      className="border-t border-dotted border-on-surface/25 py-10 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-4"
    >
      <Heading id={id} level={2} variant={HeadingVariant.Eyebrow} className="text-label-sm text-on-surface-variant">
        {title}
      </Heading>
      <Box className={`${wide ? "lg:col-span-3" : "lg:col-span-2"} min-w-0 flex flex-col gap-6`}>{children}</Box>
    </Box>
  );
}

/** Gövde paragrafı: uzun metin için Body Medium (16px), okuma genişliğiyle sınırlı */
const PROSE_CLASS = "font-body-md text-on-surface-variant text-base leading-relaxed";

function Paragraph({ id, children }: { readonly id?: string; readonly children: ReactNode }) {
  return (
    <Text id={id} className={PROSE_CLASS} style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
      {children}
    </Text>
  );
}

export interface ProjectDetailViewProps {
  readonly slug: ProjectKey;
  readonly currentLocale: Locale;
}

/**
 * Proje sayfası. Üstte Doto başlık ve ana sayfadaki öne çıkan kayıtla aynı üç sütun (durum ve tür · özet ve
 * açıklama · okuma satırları ve bağlantılar); altında noktalı çizgiyle ayrılan bölümler, en sonda sonraki proje.
 */
export default function ProjectDetailView({ slug, currentLocale: lang }: ProjectDetailViewProps) {
  const project = PROJECT_DATA[slug];
  const { nav, projectsPage, projectDetail: t } = UI_DICTIONARY;
  const projectsPath = `/${lang}/${projectsSegment(lang)}`;
  const title = project.title[lang];

  const studio = isStudioProject(project);
  const rows = [
    { label: t.role[lang], value: project.role[lang] },
    studio ? { label: t.studio[lang], value: "garage.ist" } : { label: t.year[lang], value: project.year[lang] },
  ];

  // Sonraki proje Projeler sayfasındaki sırayı izler; sondan başa döner
  const nextKey = DIRECTORY_ORDER[(DIRECTORY_ORDER.indexOf(slug) + 1) % DIRECTORY_ORDER.length];

  const screenshots = project.screenshots ?? [];
  const highlights = project.highlights[lang];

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

        <Box as="header" className="pb-10">
          {/* Ana sayfa bölüm başlıklarıyla aynı akışkan ölçek; uzun adlar ("Gayrimenkul Dünyası") dar ekrana sığar */}
          <Heading level={1} variant={HeadingVariant.PageTitle} className="mb-10" style={{ fontSize: FontSize.SectionTitleFluid }}>
            {title}
          </Heading>

          <Box className="border-t border-dotted border-on-surface/25 pt-8 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-8">
            <Box className="flex flex-col items-start gap-3">
              <Tag variant={TagVariant.Status} size={TagSize.Medium}>
                {project.status[lang]}
              </Tag>
              <Text as="span" className="font-label-mono text-label-sm text-on-surface-variant">
                <LatinText text={project.category[lang]} />
              </Text>
            </Box>

            <Box className="flex flex-col gap-4">
              <Text variant={TextVariant.Lead} className="text-on-surface" style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
                {project.summary[lang]}
              </Text>
              <Paragraph>{project.description[lang]}</Paragraph>
            </Box>

            <Box className="flex flex-col gap-6 w-full max-w-md lg:max-w-none lg:h-full">
              <Box className="font-label-mono text-label-sm">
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

              {project.liveUrl || project.githubUrl ? (
                // Dar ekranda tam genişlik, geniş ekranda başlık kaydının sağ alt köşesine oturur
                <Box className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:mt-auto lg:self-end">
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
          </Box>
        </Box>

        {project.executiveSummary ? (
          <DetailSection id="overview" title={t.overview[lang]}>
            <Paragraph>{project.executiveSummary[lang]}</Paragraph>
          </DetailSection>
        ) : null}

        {highlights.length > 0 ? (
          <DetailSection id="highlights" title={t.highlights[lang]}>
            <List className="space-y-3" style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
              {highlights.map((item) => (
                <ListItem key={item} className={`flex items-start gap-3 ${PROSE_CLASS}`}>
                  <Box className="size-1.5 bg-primary shrink-0 mt-2.5" aria-hidden="true" />
                  {item}
                </ListItem>
              ))}
            </List>
          </DetailSection>
        ) : null}

        {screenshots.length > 0 ? (
          <DetailSection id="screenshots" title={t.screenshots[lang]} wide>
            <ProjectScreenshots screenshots={screenshots} lang={lang} />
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

        {project.architectureText || project.mermaidDiagram ? (
          <DetailSection id="architecture" title={t.architecture[lang]}>
            {project.architectureText ? (
              <Paragraph id="architecture-text">{project.architectureText[lang]}</Paragraph>
            ) : null}
            {project.mermaidDiagram ? (
              <ArchitectureDiagram
                slug={slug}
                source={project.mermaidDiagram}
                describedBy={project.architectureText ? "architecture-text" : undefined}
                label={`${title} ${t.diagramLabel[lang]}`}
              />
            ) : null}
          </DetailSection>
        ) : null}

        {project.tradeoffs ? (
          <DetailSection id="tradeoffs" title={t.tradeoffs[lang]}>
            <Paragraph>{project.tradeoffs[lang]}</Paragraph>
          </DetailSection>
        ) : null}

        {/* Sayfa sonu: tüm projelere dönüş ve sıradaki proje, Hero okumasıyla aynı noktalı çizgili satır */}
        <Box
          as="nav"
          aria-label={t.pagerLabel[lang]}
          className="border-t border-dotted border-on-surface/25 pt-8 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-2 font-label-mono text-label-sm"
        >
          <TextLink
            href={projectsPath}
            className="inline-flex items-center gap-2 min-h-9 w-fit text-on-surface-variant hover:text-primary transition-colors duration-(--motion-fast-val)"
          >
            <Icon name="chevron_left" className="w-4 h-4" />
            {t.allProjects[lang]}
          </TextLink>
          <Box className="lg:col-start-3">
            <LeaderRow
              label={t.next[lang]}
              value={PROJECT_DATA[nextKey].title[lang]}
              href={`${projectsPath}/${nextKey}`}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
