import Box from "@/Components/Box";
import Img from "@/Components/Img";
import Text from "@/Components/Text";
import { type Locale } from "@/I18n";
import { PROJECT_DATA, projectVisualKind, type ProjectKey } from "@/Data/projectsData";

/** Kartta yan yana gösterilen en fazla telefon ekranı */
const PHONE_COUNT = 3;

export interface ProjectVisualProps {
  readonly projectKey: ProjectKey;
  readonly lang: Locale;
}

/**
 * Ekran duvarındaki kartın görsel alanı; ebeveyn `relative` ve sabit en-boy oranlıdır.
 * Telefon ekranları alttan kesilerek yan yana durur, site görüntüsü kareyi doldurur. Ekranı olmayan projede
 * yalnızca nokta matris ad yazar (diyagram kart boyutunda okunmadığı için proje sayfasındadır). Kartın bağlantı
 * adı başlık olduğu için buradaki görseller süstür (boş alt metin).
 */
export default function ProjectVisual({ projectKey, lang }: ProjectVisualProps) {
  const project = PROJECT_DATA[projectKey];
  const kind = projectVisualKind(project);
  const screenshots = project.screenshots ?? [];

  if (kind === "phones") {
    return (
      <Box className="absolute inset-0 flex items-start justify-center gap-4 px-8 pt-8" aria-hidden="true">
        {screenshots.slice(0, PHONE_COUNT).map((shot) => (
          <Img
            key={shot.src}
            src={shot.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-1/4 h-auto rounded-lg border border-on-surface/10"
          />
        ))}
      </Box>
    );
  }

  if (kind === "site" && screenshots[0]) {
    return (
      <Img
        src={screenshots[0].src}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
    );
  }

  return (
    <Box className="absolute inset-0 p-6" aria-hidden="true">
      <Text as="span" className="font-dot font-bold text-on-surface text-4xl leading-none">
        {project.title[lang]}
      </Text>
    </Box>
  );
}
