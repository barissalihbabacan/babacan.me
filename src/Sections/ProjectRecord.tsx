import Box from "@/Components/Box";
import Button from "@/Components/Button";
import Heading from "@/Components/Heading";
import Icon from "@/Components/Icon";
import List from "@/Components/List";
import ListItem from "@/Components/ListItem";
import Tag from "@/Components/Tag";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";
import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { PROJECT_DATA, type ProjectKey } from "@/Data/projectsData";
import { projectsSegment } from "@/Utils/seo";
import {
  ButtonSize,
  ButtonVariant,
  FontSize,
  HeadingVariant,
  LayoutWidth,
  LineHeight,
  TagSize,
  TagVariant,
  TextVariant,
} from "@/DesignSystem";
import LeaderRow from "./LeaderRow";

/** Kayıtta gösterilen öne çıkan madde ve teknoloji sayısı */
const HIGHLIGHT_COUNT = 3;
const STACK_COUNT = 3;

export interface ProjectRecordProps {
  readonly projectKey: ProjectKey;
  readonly lang: Locale;
}

/**
 * Öne çıkan proje: Yayınlar'daki katalog kaydıyla aynı üç sütun.
 * Solda başlık ve durum, ortada özet ve öne çıkanlar, sağda okuma satırları ve bağlantılar.
 * Kayıtta birden çok bağlantı olduğu için tamamı tıklanabilir yapılmaz.
 */
export default function ProjectRecord({ projectKey, lang }: ProjectRecordProps) {
  const data = PROJECT_DATA[projectKey];
  const { projects, github } = UI_DICTIONARY;
  const href = `/${lang}/${projectsSegment(lang)}/${projectKey}`;
  const rows = [
    { label: projects.record.role[lang], value: data.role[lang] },
    { label: projects.record.year[lang], value: data.year[lang] },
    { label: projects.record.stack[lang], value: data.tech.slice(0, STACK_COUNT).join(" · ") },
  ];

  return (
    <ListItem className="border-t border-dotted border-on-surface/25 py-10 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-8">
      <Box className="flex flex-col items-start gap-4">
        <Heading
          level={3}
          variant={HeadingVariant.Display}
          style={{ fontSize: FontSize.BookTitleFluid, lineHeight: LineHeight.Tight }}
        >
          <TextLink href={href} className="hover:text-primary transition-colors duration-(--motion-fast-val)">
            {data.title[lang]}
          </TextLink>
        </Heading>
        <Tag variant={TagVariant.Status} size={TagSize.Medium}>
          {data.status[lang]}
        </Tag>
      </Box>

      <Box className="flex flex-col gap-6">
        <Text variant={TextVariant.Lead} style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
          {data.summary[lang]}
        </Text>
        <List className="space-y-3 text-on-surface-variant">
          {data.highlights[lang].slice(0, HIGHLIGHT_COUNT).map((item) => (
            <ListItem key={item} className="flex items-start gap-3 text-sm font-body-md">
              <Box className="size-1.5 bg-primary shrink-0 mt-2" aria-hidden="true" />
              {item}
            </ListItem>
          ))}
        </List>
      </Box>

      <Box className="flex flex-col gap-6 w-full max-w-md lg:max-w-none lg:h-full">
        <Box className="font-label-mono text-label-sm">
          {rows.map((row) => (
            <LeaderRow key={row.label} label={row.label} value={row.value} />
          ))}
        </Box>
        {/* Dar ekranda tam genişlik, geniş ekranda kaydın sağ alt köşesine oturur */}
        <Box className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:mt-auto lg:self-end">
          {data.githubUrl ? (
            <Button
              href={data.githubUrl}
              external
              variant={ButtonVariant.Text}
              size={ButtonSize.Medium}
              icon={<Icon name="north_east" className="w-4 h-4" />}
            >
              {github.viewRepo[lang]}
            </Button>
          ) : null}
          <Button
            href={href}
            variant={ButtonVariant.Outline}
            size={ButtonSize.Medium}
            className="w-full sm:w-auto"
            icon={<Icon name="arrow_forward" className="w-4 h-4" />}
          >
            {projects.explore[lang]}
          </Button>
        </Box>
      </Box>
    </ListItem>
  );
}
