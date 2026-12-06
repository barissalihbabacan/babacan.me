import type { Metadata } from "next";
import { LOCALES, resolveLocale, type Locale } from "@/I18n";
import { pageMetadata, projectsSegment } from "@/Utils/seo";
import { UI_DICTIONARY } from "@/Data/i18nData";
import ProjectsDirectoryView from "@/Sections/ProjectsDirectoryView";

export function generateStaticParams(): readonly { readonly lang: Locale }[] {
  return LOCALES.map((lang) => ({ lang }));
}

interface PageProps {
  readonly params: Promise<{ readonly lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const currentLocale = resolveLocale(lang);
  const { projectsPage } = UI_DICTIONARY;

  return pageMetadata({
    lang: currentLocale,
    pathFor: (l) => `/${projectsSegment(l)}`,
    title: projectsPage.metaTitle[currentLocale],
    description: projectsPage.lead[currentLocale],
  });
}

export default async function ProjelerPage({ params }: PageProps) {
  const { lang } = await params;
  const currentLocale = resolveLocale(lang);

  return <ProjectsDirectoryView currentLocale={currentLocale} />;
}
