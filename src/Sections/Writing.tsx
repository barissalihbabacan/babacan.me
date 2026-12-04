import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import Button from "@/Components/Button";
import Tag from "@/Components/Tag";
import Box from "@/Components/Box";
import RevealSection from "@/Components/RevealSection";
import Heading from "@/Components/Heading";
import Text from "@/Components/Text";
import List from "@/Components/List";
import ListItem from "@/Components/ListItem";
import Icon from "@/Components/Icon";
import LeaderRow from "./LeaderRow";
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

const BOOK_URL =
  "https://thesinsofthefathers.com/?utm_source=babacan.me&utm_medium=portfolio&utm_campaign=portfolio_direct";

export interface WritingProps {
  readonly currentLocale: Locale;
}

/**
 * Yayınlar bölümü: her kitap bir katalog kaydı satırıdır.
 * Solda başlık ve durum, ortada özet ve temalar, sağda Hero'daki tarama raporu gibi
 * noktalı çizgiyle hizalı değer satırları ve resmi site bağlantısı. Kapak görseli yoktur.
 */
export default function Writing({ currentLocale }: WritingProps) {
  const { writing } = UI_DICTIONARY;
  const { book, record } = writing;
  const themes = [book.bullet1, book.bullet2, book.bullet3];
  const rows = [
    { label: record.genre, value: book.genre },
    { label: record.form, value: book.form },
    { label: record.award, value: book.award },
  ];

  return (
    <RevealSection
      id="writing"
      className="relative border-t border-dotted border-on-surface/25 py-section-y overflow-hidden"
    >
      <Box className="max-w-container-max mx-auto px-margin-desktop relative z-10">
        <Box className="flex items-center gap-4 mb-vh-5">
          <Text as="span" variant={TextVariant.Label} className="text-label-xs text-on-surface-variant">
            {writing.sectionLabel[currentLocale]}
          </Text>
          <Box className="flex-1 border-t border-dotted border-on-surface/25" />
        </Box>

        <Heading
          level={2}
          variant={HeadingVariant.Scan}
          className="mb-vh-5"
          style={{ fontSize: FontSize.SectionTitleFluid }}
        >
          {writing.title[currentLocale]}
        </Heading>

        <List className="border-b border-dotted border-on-surface/25">
          <ListItem className="border-t border-dotted border-on-surface/25 py-10 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-8">
            {/* Başlık ve durum */}
            <Box className="flex flex-col items-start gap-4">
              <Heading
                level={3}
                variant={HeadingVariant.Display}
                style={{ fontSize: FontSize.BookTitleFluid, lineHeight: LineHeight.Tight }}
              >
                {book.title[currentLocale]}
              </Heading>
              <Tag variant={TagVariant.Status} size={TagSize.Medium}>
                {book.status[currentLocale]}
              </Tag>
            </Box>

            {/* Özet ve temalar */}
            <Box className="flex flex-col gap-6">
              <Text variant={TextVariant.Lead} style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
                {book.desc[currentLocale]}
              </Text>
              <List className="space-y-3 text-on-surface-variant">
                {themes.map((theme) => (
                  <ListItem key={theme.en} className="flex items-start gap-3 text-sm font-body-md">
                    <Box className="size-1.5 bg-primary shrink-0 mt-2" aria-hidden="true" />
                    {theme[currentLocale]}
                  </ListItem>
                ))}
              </List>
            </Box>

            {/* Kayıt: tarama raporu gibi noktalı çizgiyle hizalı değerler */}
            <Box className="flex flex-col gap-6 w-full max-w-md lg:max-w-none lg:h-full">
              <Box className="font-label-mono text-label-sm">
                {rows.map((row) => (
                  <LeaderRow key={row.label.en} label={row.label[currentLocale]} value={row.value[currentLocale]} />
                ))}
              </Box>
              {/* Dar ekranda tam genişlik, geniş ekranda kaydın sağ alt köşesine oturur */}
              <Box className="w-full lg:w-auto lg:mt-auto lg:self-end">
                <Button
                  href={BOOK_URL}
                  external
                  variant={ButtonVariant.Outline}
                  size={ButtonSize.Medium}
                  className="w-full lg:w-auto"
                  icon={<Icon name="north_east" className="w-4 h-4" />}
                >
                  {book.visitSite[currentLocale]}
                </Button>
              </Box>
            </Box>
          </ListItem>
        </List>
      </Box>
    </RevealSection>
  );
}
