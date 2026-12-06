"use client";

import { useEffect, useState } from "react";
import { DEFAULT_LOCALE, isValidLocale, type Locale, type LocalizedText } from "@/I18n";

interface DocumentTitleProps {
  readonly titles: LocalizedText;
}

/**
 * Sekme başlığını <html lang> değerine göre seçen <title> (React 19 bunu <head>'e taşır).
 * Dili istemcide belirlenen sayfalar (404) içindir; bu sayfalar metadata'da `title` vermez, yoksa Next
 * hidrasyondan sonra kendi <title>'ını yeniden uygular ve başlığı geri çevirir.
 * Sunucu varsayılan dili basar; hidrasyondan sonra gerçek dile geçilir.
 */
export default function DocumentTitle({ titles }: DocumentTitleProps) {
  const [lang, setLang] = useState<Locale>(DEFAULT_LOCALE);
  useEffect(() => {
    const current = document.documentElement.lang;
    if (isValidLocale(current)) setLang(current);
  }, []);
  return <title>{titles[lang]}</title>;
}
