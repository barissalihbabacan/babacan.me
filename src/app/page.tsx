import type { Metadata } from "next";
import { hreflangLanguages } from "@/Utils/seo";
import LocaleRedirect from "@/Sections/LocaleRedirect";

/** Başlık, açıklama ve paylaşım kartı kök şablondan gelir; burada yalnızca dil sürümleri bildirilir */
export const metadata: Metadata = {
  alternates: { languages: hreflangLanguages(() => "") },
};

/**
 * Kök (/) sayfa bileşeni: ziyaretçiyi /tr ya da /en sayfasına yönlendirir.
 */
export default function RootPage() {
  return <LocaleRedirect />;
}
