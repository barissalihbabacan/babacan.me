import Box from "@/Components/Box";
import Heading from "@/Components/Heading";
import Icon from "@/Components/Icon";
import ListItem from "@/Components/ListItem";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";
import { type Locale } from "@/I18n";
import { PROJECT_DATA, type ProjectKey } from "@/Data/projectsData";
import { projectsSegment } from "@/Utils/seo";
import { HeadingVariant, TextVariant } from "@/DesignSystem";
import ProjectVisual from "./ProjectVisual";

export interface ProjectTileProps {
  readonly projectKey: ProjectKey;
  readonly lang: Locale;
}

/**
 * Ekran duvarında bir proje: üstte projenin ekranı (ya da nokta matris adı), altında ad, durum ve tek cümlelik özet.
 * Başlık bağlantısı kartın tamamını kaplar (after:inset-0); hover'da çerçeve ve ad aydınlanır, büyüme yoktur.
 */
export default function ProjectTile({ projectKey, lang }: ProjectTileProps) {
  const project = PROJECT_DATA[projectKey];

  return (
    <ListItem className="group relative flex flex-col gap-4">
      <Box className="relative aspect-video overflow-hidden rounded bg-surface-container border border-on-surface/10 transition-colors duration-(--motion-fast-val) group-hover:border-on-surface/40">
        <ProjectVisual projectKey={projectKey} lang={lang} />
      </Box>
      <Box className="flex items-baseline justify-between gap-4">
        <Heading level={2} variant={HeadingVariant.Subtitle}>
          <TextLink
            href={`/${lang}/${projectsSegment(lang)}/${projectKey}`}
            className="inline-flex items-center min-h-9 group-hover:text-primary transition-colors duration-(--motion-fast-val) after:absolute after:inset-0"
          >
            {project.title[lang]}
          </TextLink>
        </Heading>
        <Text
          as="span"
          className="flex items-center gap-1 font-label-mono text-label-sm text-on-surface-variant whitespace-nowrap"
        >
          {project.status[lang]}
          <Icon
            name="chevron_right"
            className="w-4 h-4 transition-[color,translate] duration-(--motion-fast-val) group-hover:text-primary group-hover:translate-x-0.5"
          />
        </Text>
      </Box>
      <Text variant={TextVariant.Body} className="-mt-2">
        {project.summary[lang]}
      </Text>
    </ListItem>
  );
}
