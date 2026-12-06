# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Bu belge, bu depoda (**babacan.me**) çalışan Claude Code ve diğer yapay zeka geliştirme araçları için mimari ve operasyonel rehberdir.

**babacan.me**; **Next.js (App Router, `output: "export"`) + React 19 + TypeScript (`.tsx`) + Tailwind CSS v4** ile geliştirilmiş, çift dilli (TR / EN) ve Firebase Hosting üzerinde sunulan kişisel portfolyo sitesidir.

- Mühendislik, tip güvenliği, isimlendirme ve enum kuralları için **[`RULES.md`](./RULES.md)** dosyasını inceleyin.
- Görsel tasarım dili ve token değerleri için **[`DESIGN.md`](./DESIGN.md)** dosyasını inceleyin.
- Ajan iş akışı ve doğrulama kontrol listesi için **[`AGENTS.md`](./AGENTS.md)** dosyasını inceleyin.

---

## Komutlar ve Araç Zinciri

> **Not:** Projede **Vite+ (`vp`) kullanılmaz** ve `.vite` / `.vite-hooks` dizinleri oluşturulmaz. Standart `npm` ve Next.js CLI kullanılır.

```bash
npm install         # Bağımlılıkları yükler
npm run dev         # Next.js geliştirme sunucusu (0.0.0.0:3000 üzerinde dinler)
npm run typecheck   # TypeScript tip kontrolü (tsc --noEmit)
npm run cv          # CV PDF'lerini .md kaynaklarından üretir (PATH'te firefox gerekir)
npm run build       # prebuild (fetch-github-data) → next build → out/
npx serve@latest out  # Derlenmiş statik çıktıyı önizler
npm run deploy      # firebase deploy (predeploy olarak build çalışır)
```

- Projede test, lint veya formatlama aracı yoktur; değişiklikten sonra tek otomatik kontrol `npm run typecheck`'tir (rotalar/statik çıktı etkileniyorsa `npm run build` de çalıştırın).
- `npm run start` (`next start`) `output: "export"` ile **çalışmaz**; önizleme için yukarıdaki `serve` komutu kullanılır.

- Dağıtım (deploy), `main` dalına yapılan push işlemlerinde (canlı kanal) ve PR'larda (önizleme kanalı) GitHub Actions üzerinden `GITHUB_TOKEN` ile `npm ci && npm run build` çalıştırılarak gerçekleştirilir.

---

## Derleme ve Dizin Düzeni

- **Next.js Statik Çıktı (`output: "export"`):** Tüm rotalar derleme zamanında (`generateStaticParams`) tam statik HTML dosyaları olarak üretilir. `useSearchParams` kullanan bileşen statik çıktıda en yakın `Suspense` sınırının içini boş bırakır ve orası yalnızca tarayıcıda çizilir; dev sunucusu bunu göstermez, yalnızca `out/*.html` gösterir. Bu yüzden `useSearchParams` sayfanın içeriğini değil, yalnızca küçük bir yardımcı bileşeni sarmalı (örnek: `ProjectsDirectoryView` içindeki `FilterSync`).
- **Statik Varlıklar (`public/`):** CV PDF'leri (`cv/`), mimari diyagramlar (`diagrams/*.svg`), ekran görüntüleri (`screenshots/<slug>/*.webp`), varsayılan paylaşım görseli (`og-image.png`), `robots.txt`, `llms.txt` ve `llms-full.txt` statik varlık dizininde yer alır.
- **Derleme Çıktısı:** Firebase Hosting tarafından sunulan `out/` dizini `.gitignore` içindedir; bu dizindeki dosyalar asla elle düzenlenmez.
- **Yalnızca TypeScript:** Depoda `.js` / `.mjs` / `.cjs` dosyası yoktur; ayar dosyaları ve script'ler de `.ts` olarak yazılır (`next.config.ts`, `postcss.config.ts`, `scripts/*.ts`). `package.json` `"type": "module"` tanımlar.
- **Tailwind v4:** Tailwind, resmi Next.js eklentisi `@tailwindcss/postcss` ile çalışır; `postcss.config.ts` bu eklentiyi yükler ve dosyayı Turbopack (Next 16'nın varsayılan derleyicisi, `dev` ve `build`) okur. `tailwind.config.*` yoktur; tema `globals.css` içindeki `@import "tailwindcss"` ve `@theme` bloğundadır.
- **GitHub Verisi (`prebuild`):** `scripts/fetch-github-data.ts` derleme öncesinde çalışarak `public/github-data.json` dosyasını üretir (token olmadan anonim istekle dener; API/ağ hatasında mevcut dosya korunur, hiç yoksa boş bir iskelet yazılır ve derleme devam eder; dosya repoda takip edildiği için yerel `build` sonrası diff'te görünebilir). Script Node'un yerleşik tip silme özelliğiyle derlenmeden çalışır (Node ≥ 24, `engines` alanı ve CI ile aynı); bu yüzden script'lerde yalnızca silinebilen TS sözdizimi kullanılır (`enum`, `namespace`, parametre özellikleri yok) ve tipler `import type` ile alınır.
- **LLM Bağlam Dosyaları:** `llms.txt` ve `llms-full.txt` dosyaları el ile güncellenir; site içeriği, proje listesi ve CV ile her zaman tutarlı tutulmalıdır.
- **CV:** `public/cv/` altında Markdown kaynakları (`cv_en_v2.md`, `cv_tr_v2.md`) ve onlardan üretilen PDF'ler birlikte tutulur; `.md` değişince PDF'ler `npm run cv` (`scripts/build-cv.ts`) ile yeniden üretilip birlikte commit edilir. Script headless Firefox'u (WebDriver BiDi `print`) kullanır, `build`'e ve CI'a bağlı değildir. Ardından metin katmanını `pdftotext` ile denetler ve `"C++"` ya da `garage.ist` kaybolmuşsa hata verir (Inter fontunun `calt` özelliği `+` karakterini düşürerek ATS tarayıcılarında `"C++"` ifadesini `"C"` yapabilir; bu yüzden CSS'te `calt`/`liga` kapalıdır).
- **Site Haritası (`sitemap.xml`):** Tüm statik rotalardan otomatik üretilir, elle düzenlenmez.

---

## Mimari

### 1. Kod Standartları ve Tasarım Token Mimarisi (`RULES.md`)

- **Strict TypeScript (`any` Yasağı):** Kod tabanında açık veya örtük `any` tipi, `as any` dönüşümü ve `@ts-ignore` kullanımı kesinlikle yasaktır.
- **PascalCase Zorunluluğu:** Tüm React bileşenleri ve `.tsx` dosyaları (`ProjectCard.tsx`, `ProjectScreenshots.tsx`), tüm `interface` / `type` tanımları (`ProjectData`, `LocalizedText`) ve tüm `enum` isimleri ile üyeleri **PascalCase** olmalıdır.
- **Tasarım Token Enum'ları:** Bileşenlerde sabit hex renkleri, rastgele piksel boyutları veya keyfi köşe yuvarlaklıkları kullanılmaz. `DESIGN.md` içindeki değerler `src/DesignSystem/` altındaki `enum` yapıları (`Colors`, `Spacing`, `CornerRoundness`, `Typography`, `Elevation`, `Motion`, `Opacity`, `Texture`; hepsi `@/DesignSystem` üzerinden dışa aktarılır) üzerinden yönetilir.
  - `src/DesignSystem/DesignTokens.ts` her enum değerini bir `--*-val` CSS değişkenine bağlar; ortak kök iskelet (`src/app/RootDocument.tsx`) bunu `:root` kuralı olarak basar ve `globals.css` içindeki `@theme` yalnızca bu değişkenleri okur. Yani `text-primary`, `rounded`, `py-section-y` gibi her Tailwind sınıfının değeri enumdan gelir; `globals.css`'e sabit değer yazılmaz.
  - Ortak arayüz bileşenleri (`Button`, `Tag`, `InputField`) değerlerini doğrudan enumlardan alır, görünümlerini `ButtonVariant` / `ButtonSize` / `TagVariant` / `TagSize` (`Variants.ts`) belirler. Yeni bir buton ya da etiket elle yazılmaz, bu bileşenler kullanılır.
  - **Klasör ayrımı:** `src/Components` yalnızca tek bir elementi çizen yapı taşlarını tutar: `Box` (div ve bölge etiketleri), `Heading` (h1–h4), `Text` (p, span, em…), `List`/`ListItem`, `TextLink`, `Img`, `LineBreak`, `PlainButton`, ayrıca `Button`, `Tag`, `InputField`, `Icon` ve satır içi SVG grafikleri. Birden çok bileşeni bir araya getiren her dosya (Hero, Projeler, Hakkımda, proje kartı, proje detayı, gezinme, alt bilgi…) `src/Sections` altındadır.
  - `src/Sections` ve `src/app` içinde ham küçük harfli JSX etiketi (`<div>`, `<h2>`, `<a>`…) yazılmaz; yerine yapı taşı kullanılır. İstisnalar: `src/app/RootDocument.tsx` içindeki `html`/`head`/`body`/`script`/`style`/`noscript`/`iframe` ve `LocaleRedirect`'teki yönlendirme `script`/`noscript`/`meta`'sı.
  - `Heading` ve `Text` görünümünü `HeadingVariant` / `TextVariant` belirler. Varyant yalnızca tipografi taşır; boşluk (`mb-*`) ve genişlik (`max-w-*`) çağrıldığı yerde `className` ile verilir.
  - Sayfalar (`src/app/**/page.tsx`, `global-not-found.tsx`) kendi işaretlemesini taşımaz; `src/Sections` ve `src/Components` içindekileri içe aktarıp kullanır.

### 2. Rotalama (Next.js App Router & Firebase Hosting)

Her geçerli URL dil önekine sahiptir:

- `/` → `localStorage["site-lang"]` veya `navigator.language` değerine göre `/tr` ya da `/en` rotasına yönlendirir.
- `/{tr|en}` → Ana sayfa (Sıralama: **Hero → Projects → Open Source → Publications → About → Contact**; bileşenler sırasıyla `HeroSection`, `ProjectsSection`, `GithubActivity`, `Writing`, `Experience`, `Contact`).
- `/tr/projeler` ve `/en/projects` → Projeler dizin sayfası (`ProjectsDirectoryView`).
- `/tr/projeler/[slug]` ve `/en/projects/[slug]` → Proje detay sayfası (`ProjectDetailView`, `slug` değeri `ProjectKey` birliğinin bir üyesidir).
- Diğer tüm yollar → `404.html` (`global-not-found.tsx` → `NotFoundView`, `noindex`). 404 tek bir statik dosya olduğu için iki dili de basar; varsayılan Türkçedir, adres `/en` ile başlıyorsa `<head>`'deki satır içi script gövde çizilmeden `<html lang="en">` yapar ve `[html[lang=en]_&]` varyantı İngilizce sürümü gösterir. Sekme başlığını `DocumentTitle` bileşeni `<html lang>`'e göre seçer; bu yüzden 404'ün metadata'sı `title` vermez (verirse Next hidrasyondan sonra kendi başlığını yeniden uygular).

TR ve EN segmentleri farklı olduğu için `src/app/[lang]/projects/` ve `src/app/[lang]/projeler/` iki ayrı rota ağacıdır; her ikisi de `generateStaticParams` ile **her iki dili** üretir ve yanlış dil/segment kombinasyonu Firebase'deki `301` ile düzeltilir. Bu sayfalardan birinde yapılan değişiklik diğerine de uygulanmalıdır. Dil listesi ve `resolveLocale` `@/I18n` içindedir; dile göre segment (`projectsSegment`) ve site URL'si `@/Utils/seo` içindedir. `src/app/sitemap.ts` de aynı kaynaklardan (`LOCALES`, `PROJECT_DATA`) üretilir.

**Çok köklü şablon:** Sitenin tek bir `app/layout.tsx` dosyası yoktur; üç kök şablon vardır ve üçü de ortak HTML iskeleti `src/app/RootDocument.tsx`'i (fontlar, `globals.css`, tasarım tokenları, GTM, `BASE_METADATA`, `ROOT_VIEWPORT`) kullanır. Böylece `<html lang>` her sayfada sunucuda doğru yazılır:
- `src/app/[lang]/layout.tsx` → dil sayfaları (`lang` URL'den gelir; gezinme, alt bilgi ve JSON-LD de buradadır).
- `src/app/(redirect)/layout.tsx` → kök `/` yönlendirme sayfası (`lang="en"`; JS çalıştırmayan paylaşım botları için İngilizce x-default OG/X etiketleri, `siteMetadata`).
- `src/app/global-not-found.tsx` → eşleşmeyen tüm adresler (`next.config.ts` içinde deneysel `experimental.globalNotFound`; Next bu bayrağı kaldırırsa ya da davranışı değişirse `out/404.html` kontrol edilmelidir).
Farklı kök şablonlar arasında gezinme tam sayfa yüklemesi yapar (`/` → `/tr` zaten yönlendirmedir; `/tr` ↔ `/en` aynı şablonda kalır). Dev sunucusu bilinmeyen dil öneklerini (örn. `/bu-yok`) ana sayfa olarak gösterir; statik çıktıda yalnızca `tr`/`en` üretildiği için canlıda bunlar 404'tür (`dynamicParams = false` dev'de 500 hatası verdiği için eklenmez).

Firebase Hosting üzerinde **SPA catch-all yönlendirmesi yoktur**. Her geçerli URL statik olarak üretilmiş bir HTML dosyasıdır (`trailingSlash: false` ile `/en/projects/osmos` doğrudan `en/projects/osmos/index.html` dosyasını sunar), tanımsız URL'ler gerçek `404` HTTP durum koduyla `404.html` döndürür. Alternatif dil/segment yazımları (`/en/projeler/*`, `/tr/projects/*`) `firebase.json` içinde `301` yönlendirmesidir.

### 3. Dil / i18n ve İçerik Kaynakları

Dil durumu ayrı bir global state olarak değil, doğrudan **URL rotasından (`[lang]`)** türetilir. Dil değiştirildiğinde mevcut sayfanın diğer dildeki eşdeğer URL'sine geçiş yapılır.

Kullanıcıya görünen her metin hem `tr` hem `en` karşılığına sahip olmalıdır (`LocalizedText`: `{ tr: string; en: string }`).

**Marka yazımı:** `garage.ist` her yerde (cümle başı, başlık, filtre etiketi, OG görseli, CV, `llms*.txt`) küçük harfle yazılır; `LatinText` onu CSS `uppercase` altında da küçük tutar.

İki ana içerik kaynağı bulunur:

1. **Arayüz Metinleri (`src/Data/i18nData.ts`, `UI_DICTIONARY`):** Yaprak düğümleri `{ tr, en }` olan iç içe nesne ağacı. HTML içeren metinler `dangerouslySetInnerHTML` ile basıldığında içinde `className` yerine `class` özniteliği kullanılmalıdır.
2. **Proje Verileri (`src/Data/projectsData.ts`):** `PROJECT_DATA: Record<ProjectKey, ProjectData>` (`ProjectKey` bu nesnenin anahtarlarından türetilir; `ProjectData` tipi `src/Types/Project.ts` içindedir).
   - Yeni bir proje `PROJECT_DATA`'ya eklendiğinde statik rotalar ve site haritası otomatik üretilir; `llms.txt` / `llms-full.txt` elle güncellenir.
   - `summary`: Kartlarda ve detay sayfasının başında gösterilen, teknik olmayan okur için tek cümlelik sade özet.
   - `shipped: true`: Gerçek kullanıcılara ulaşmış ürünleri işaretler; Hero bölümündeki "yayınlanan ürün" sayısı buradan hesaplanır ve `/{lang}/{projects|projeler}?filter=shipped` adresine bağlanır.
   - Proje başına OG görseli yoktur; tüm sayfalar varsayılan `og-image.png` paylaşım görselini kullanır.
   - `screenshots`: Yalnızca `.webp` formatında. Telefon projelerinde mağaza görselleridir ve proje sayfasında `ProjectScreenshots.tsx` karuselinde (`IntersectionObserver`, `loading="lazy"`, `decoding="async"`, sabit `aspect-ratio`) gösterilir. Web projelerinde canlı sitenin 1280×800 görüntüsüdür (`screenshots/<slug>/site.webp`, `device: "desktop"`) ve sahnede tek büyük görsel olarak durur.
   - `projectVisualKind` projenin kartta ve proje sayfasının başında neyle görüneceğini seçer (`phones` / `site` / `diagram` / `name`); `DIRECTORY_ORDER` Projeler sayfasındaki (ekran duvarı) sırayı ve proje sayfasındaki "sonraki proje"yi bu türe göre belirler. Kart `ProjectTile` + `ProjectVisual`; ana sayfadaki tek satırlık dizin `ProjectCard`'dır.

Site bir "beni işe alın" sayfası değil, sahibini ve geliştirdiği açık kaynak / stüdyo projelerini tanıtan kişisel bir portfolyodur (`DESIGN.md` → Brand & Style); CV indirme bağlantısı ikincil bir eylemdir.

### 4. Mimari Diyagramlar

`ProjectData.mermaidDiagram` diyagramın kaynak tanımını tutar ancak diyagramlar çalışma zamanında `mermaid` ile **çizilmez**. Önceden üretilmiş `public/diagrams/<slug>.svg` dosyaları `ArchitectureDiagram.tsx` tarafından istemcide `fetch` ile çekilip satır içi (inline) olarak DOM'a yerleştirilir (SVG'ler `<foreignObject>` kullandığı için `<img>` yerine inline kullanılmalıdır). Bir projenin `mermaidDiagram` tanımı değişirse ilgili `.svg` dosyası da güncellenmelidir.

### 5. GitHub Verileri ve Güvenlik

`prebuild` script'i kişisel hesabı ve `Osmos-App` ve `mythoside` organizasyonlarını (fork'ları atlayarak) tarar; katkı günlerini tarihe göre sıralanmış şekilde ve repo başına dil baytlarını (HTML/CSS vb. hariç) toplayarak `/github-data.json` dosyasına yazar. İstemci tarafında canlı API yedeklemesi (fallback) yoktur; dosya eksikse istatistikler tire (`-`) ve takvim "kullanılamıyor" mesajı gösterir.

- **Güvenlik Kuralı:** İstemci kodu **asla** bir GitHub anahtarını okumamalıdır (`NEXT_PUBLIC_*` değişkenleri istemci paketine gömülür). `GITHUB_TOKEN` yalnızca `prebuild` script'i tarafından derleme zamanında kullanılır (yerelde `.env.local` içinde tanımlanır, şablonu `.env.example` dosyasıdır).

### 6. SEO, Analitik ve Erişilebilirlik

- **Merkezi SEO (`src/Utils/seo.ts`, `pageMetadata`):** Sayfa başlığı, açıklama, `canonical`, `hreflang` (`tr`, `en`, `x-default`), Open Graph ve Schema.org JSON-LD verileri tek bir merkezden üretilir.
- **Analitik:** Yalnızca **Google Tag Manager (`GTM-5XX6K3J5`)** kullanılır (GA4 `G-YJJS8RBN8E` verisini GTM iletir). Mükerrer sayımı önlemek için Firebase Analytics SDK eklenmemelidir. Firebase yalnızca Hosting için kullanılır. `firebase.json` içindeki CSP başlığı yeni dış kaynaklar eklendiğinde güncellenmeli ve `'unsafe-eval'` içermemelidir.
- **Erişilebilirlik ve Hareket:**
  - Global `:focus-visible` odak çerçevesi korunmalıdır (`focus-visible:outline-none` veya aynı renkte görünmez odak halkaları eklenmemelidir).
  - `prefers-reduced-motion` etkin olduğunda tüm sürekli animasyonlar ve yumuşak kaydırmalar durmalıdır; 5 saniyeden uzun süren hareketler durdurulabilir olmalıdır (Hero'daki kaydırma göstergesi ve nokta matris yazıların yanıp sönmesi (`TwinkleDots`) sürekli döner; ikisi de yalnızca hareketi azaltma tercihiyle durur, sayfada ayrı bir durdurma kontrolü yoktur).
  - Hero'da grafik yoktur; tam ekran sahneyi nokta matris ad, özet ve değerler taşır.
  - Tüm etkileşimli öğeler en az `36px` (`min-h-9`) dokunma yüksekliğine sahip olmalıdır.

### 7. Kod Yorumları ve Git Kuralları

- Kod içi açıklama ve yorum satırları **Türkçe** olarak yazılır.
- Commit mesajlarında **Conventional Commits** (`feat(scope):`, `fix(scope):`, `refactor(scope):`, `content:`, `chore:`, `docs:`) standardı kullanılır.
