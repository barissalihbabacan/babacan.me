import Box from "@/Components/Box";
import Heading from "@/Components/Heading";
import Icon from "@/Components/Icon";
import LatinText from "@/Components/LatinText";
import ListItem from "@/Components/ListItem";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";
import { type Locale } from "@/I18n";
import { PROJECT_DATA, isStudioProject, type ProjectKey } from "@/Data/projectsData";
import { projectsSegment } from "@/Utils/seo";
import { HeadingVariant, TextVariant } from "@/DesignSystem";

export interface ProjectCardProps {
  readonly projectKey: ProjectKey;
  readonly lang: Locale;
  /**
   * Projeler sayfasındaki satır: adın altında tür (kategori) görünür, stüdyo projelerinde yıl yerine geçen
   * "garage.ist" grubun başlığında yazdığı için tekrarlanmaz. Ana sayfada kapalıdır.
   */
  readonly inDirectory?: boolean;
}

/**
 * Projeler dizininde tek satır: ad, sade özet ve `durum · yıl ›`; sondaki chevron satırın bağlantı olduğunu gösterir.
 * Başlık bağlantısı satırın tamamını kaplar (after:inset-0); erişilebilir ad başlığın kendisidir.
 */
export default function ProjectCard({ projectKey, lang, inDirectory = false }: ProjectCardProps) {
  const data = PROJECT_DATA[projectKey];
  const meta =
    inDirectory && isStudioProject(data) ? data.status[lang] : `${data.status[lang]} · ${data.year[lang]}`;

  return (
    <ListItem className="group relative border-t border-dotted border-on-surface/25 hover:border-solid py-5 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-2 lg:items-baseline">
      <Box>
        <Heading level={3} variant={HeadingVariant.Subtitle}>
          <TextLink
            href={`/${lang}/${projectsSegment(lang)}/${projectKey}`}
            className="inline-flex items-center min-h-9 group-hover:text-primary transition-colors duration-(--motion-fast-val) after:absolute after:inset-0"
          >
            {data.title[lang]}
          </TextLink>
        </Heading>
        {inDirectory ? (
          <Text as="span" className="block font-label-mono text-label-xs text-on-surface-variant">
            <LatinText text={data.category[lang]} />
          </Text>
        ) : null}
      </Box>
      <Text variant={TextVariant.Body}>{data.summary[lang]}</Text>
      <Box className="flex items-center gap-2 lg:justify-end font-label-mono text-label-sm text-on-surface-variant whitespace-nowrap">
        {meta}
        <Icon
          name="chevron_right"
          className="w-4 h-4 transition-[color,translate] duration-(--motion-fast-val) group-hover:text-primary group-hover:translate-x-0.5"
        />
      </Box>
    </ListItem>
  );
}
