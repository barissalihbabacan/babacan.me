import { type Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { FontSize, HeadingVariant, LayoutWidth, LineHeight, TextVariant } from "@/DesignSystem";
import Box from "@/Components/Box";
import RevealSection from "@/Components/RevealSection";
import Heading from "@/Components/Heading";
import Text from "@/Components/Text";
import List from "@/Components/List";
import ListItem from "@/Components/ListItem";
import LeaderRow from "./LeaderRow";

export interface ExperienceProps {
  readonly currentLocale: Locale;
}

/**
 * Hakkımda bölümü: Yayınlar ve Seçilmiş çalışmalar ile aynı üç sütunlu kayıt.
 * Solda tek cümle, ortada kısa giriş ve üç kare madde, sağda noktalı çizgili okuma satırları.
 * Hemen ardından İletişim geldiği için bağlantı içermez.
 */
export default function Experience({ currentLocale }: ExperienceProps) {
  const { experience } = UI_DICTIONARY;

  return (
    <RevealSection
      id="about"
      className="relative border-t border-dotted border-on-surface/25 py-section-y overflow-hidden"
    >
      <Box className="max-w-container-max mx-auto px-margin-desktop relative z-10">
        <Box className="flex items-center gap-4 mb-vh-5">
          <Text as="span" variant={TextVariant.Label} className="text-label-xs text-on-surface-variant">
            {experience.sectionLabel[currentLocale]}
          </Text>
          <Box className="flex-1 border-t border-dotted border-on-surface/25" />
        </Box>

        <Heading
          level={2}
          variant={HeadingVariant.Scan}
          className="mb-vh-5"
          style={{ fontSize: FontSize.SectionTitleFluid }}
        >
          {experience.title[currentLocale]}
        </Heading>

        <Box className="border-y border-dotted border-on-surface/25 py-10 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-8">
          <Text
            className="text-on-surface font-semibold"
            style={{ fontSize: FontSize.BookTitleFluid, lineHeight: LineHeight.Tight }}
          >
            {experience.statement[currentLocale]}
          </Text>

          <Box className="flex flex-col gap-6">
            <Text variant={TextVariant.Lead} style={{ maxWidth: LayoutWidth.ReadingMeasure }}>
              {experience.lead[currentLocale]}
            </Text>
            <List className="space-y-3 text-on-surface-variant">
              {experience.notes.map((note) => (
                <ListItem key={note.en} className="flex items-start gap-3 text-sm font-body-md">
                  <Box className="size-1.5 bg-primary shrink-0 mt-2" aria-hidden="true" />
                  {note[currentLocale]}
                </ListItem>
              ))}
            </List>
          </Box>

          <Box className="w-full max-w-md lg:max-w-none font-label-mono text-label-sm">
            {experience.record.map((row) => (
              <LeaderRow key={row.label.en} label={row.label[currentLocale]} value={row.value[currentLocale]} />
            ))}
          </Box>
        </Box>
      </Box>
    </RevealSection>
  );
}
