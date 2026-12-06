import type { Locale } from "@/I18n";
import { UI_DICTIONARY } from "@/Data/i18nData";
import { projectsSegment } from "@/Utils/seo";
import { ButtonSize, ButtonVariant, HeadingVariant, TextVariant } from "@/DesignSystem";
import Button from "@/Components/Button";
import Box from "@/Components/Box";
import Heading from "@/Components/Heading";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";

export interface NotFoundViewProps {
  readonly currentLocale: Locale;
}

/**
 * 404 sayfasının tek dildeki içeriği. 404 tek bir statik dosya olduğu için global-not-found her iki dili de basar
 * ve adrese göre birini gösterir.
 */
export default function NotFoundView({ currentLocale }: NotFoundViewProps) {
  const { notFound } = UI_DICTIONARY;
  const homeHref = `/${currentLocale}`;

  return (
    <Box className="pt-24 pb-20 max-w-container-max mx-auto px-margin-desktop min-h-screen">
      <Box
        as="nav"
        aria-label="Breadcrumb"
        className="mb-8 font-label-mono text-xs text-on-surface-variant/70 flex items-center gap-2"
      >
        <TextLink href={homeHref} className="hover:text-primary transition-colors">
          {notFound.breadcrumbHome[currentLocale]}
        </TextLink>
        <Text as="span" aria-hidden="true">/</Text>
        <Text as="span" className="text-primary">404</Text>
      </Box>

      <Box as="header" className="border-b border-dotted border-on-surface/25 pb-10 mb-12">
        <Text variant={TextVariant.Label} className="text-sm text-primary mb-4">
          {notFound.label[currentLocale]}
        </Text>
        <Heading level={1} variant={HeadingVariant.PageTitle} className="mb-6">
          {notFound.title[currentLocale]}
        </Heading>
        <Text variant={TextVariant.Lead} className="max-w-2xl">
          {notFound.lead[currentLocale]}
        </Text>
      </Box>

      <Box className="flex flex-wrap gap-4">
        <Button href={homeHref} variant={ButtonVariant.Filled} size={ButtonSize.Large}>
          {notFound.home[currentLocale]}
        </Button>
        <Button href={`/${currentLocale}/${projectsSegment(currentLocale)}`} variant={ButtonVariant.Muted} size={ButtonSize.Large}>
          {notFound.projects[currentLocale]}
        </Button>
      </Box>
    </Box>
  );
}
