export interface LocalizedPair {
  en: string;
  tr: string;
}

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedPair;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "projects", href: "#projects", label: { en: "Projects", tr: "Projeler" } },
  { id: "experience", href: "#experience", label: { en: "About", tr: "Hakkımda" } },
  { id: "writing", href: "#writing", label: { en: "Publications", tr: "Yayınlar" } },
  { id: "contact", href: "#contact", label: { en: "Contact", tr: "İletişim" } },
];

export const i18nData = {
  nav: {
    experience: { en: "Experience", tr: "Deneyim" },
    projects: { en: "Projects", tr: "Projeler" },
    writing: { en: "Publications", tr: "Yayınlar" },
    contact: { en: "Contact", tr: "İletişim" },
    footer: { en: "Footer", tr: "Alt bilgi" },
    skipToContent: { en: "Skip to main content", tr: "Ana içeriğe geç" },
    mainNav: { en: "Main navigation", tr: "Ana gezinme" },
    home: { en: "Barış Salih Babacan – Home", tr: "Barış Salih Babacan – Ana sayfa" },
    switchLang: { en: "TR – Switch language to Turkish", tr: "EN – Dili İngilizceye çevir" },
    breadcrumb: { en: "Breadcrumb", tr: "Sayfa konumu" },
  },
  seo: {
    title: {
      en: "Barış Salih Babacan | Systems Engineer & CTO in Istanbul",
      tr: "Barış Salih Babacan | İstanbul'da Sistem Yazılımı Geliştiricisi & CTO",
    },
    description: {
      en: "Barış Salih Babacan | Systems Engineer and CTO in Istanbul. Local-first infrastructure in Rust, network protocol reverse engineering, and native mobile apps.",
      tr: "İstanbul merkezli Sistem Yazılımı Geliştiricisi & CTO. Rust ile yerel-öncelikli altyapı, ağ protokolü tersine mühendisliği ve native mobil uygulamalar.",
    },
    /** Paylaşım kartları (og/twitter) için kısa açıklama; önizlemeler ~125 karakterden sonrasını keser */
    shareDescription: {
      en: "Systems engineer and CTO in Istanbul: local-first Rust infrastructure, protocol reverse engineering and native apps.",
      tr: "Rust ile yerel-öncelikli altyapı, ağ protokolü tersine mühendisliği ve native uygulamalar geliştiren İstanbul merkezli CTO.",
    },
  },
  notFound: {
    breadcrumbHome: { tr: "Ana sayfa", en: "Home" },
    label: { tr: "404 — Sayfa Bulunamadı", en: "404 — Page Not Found" },
    title: { tr: "Bu adres mevcut değil", en: "This page does not exist" },
    lead: {
      tr: "Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.",
      en: "The page you are looking for may have moved or never existed.",
    },
    home: { tr: "Ana sayfa", en: "Home" },
    projects: { tr: "Projeler", en: "Projects" },
  },
  hero: {
    roles: {
      en: "CTO @ garage.ist · Systems Engineer",
      tr: "garage.ist CTO'su · Sistem Yazılımı Geliştiricisi",
    },
    // Ad iki satırda çizilir; soyadı ikincil renkte (HeroSection). Dile göre değişmez.
    name: {
      first: "Barış Salih",
      last: "Babacan",
    },
    subtitle: {
      en: "Systems engineer building local-first infrastructure in Rust. Production work spans embedded systems, network protocol reverse engineering, and native mobile apps.",
      tr: "Rust ile yerel-öncelikli altyapı yazan bir sistem yazılımı geliştiricisi. Üretim deneyimim gömülü sistemler, ağ protokolü tersine mühendisliği ve native mobil uygulamaları kapsıyor.",
    },
    viewWork: {
      en: "Explore work",
      tr: "Çalışmaları incele",
    },
    getInTouch: {
      en: "Contact",
      tr: "İletişim",
    },
    stat1_lbl: { en: "Shipped products", tr: "Yayınlanan ürün" },
    stat2_val: { en: "10K+", tr: "10K+" },
    stat2_lbl: { en: "+TV downloads", tr: "+TV indirme" },
    stat3_val: { en: "120–150", tr: "120–150" },
    stat3_lbl: {
      en: "Q-Pass daily users\n3 school years",
      tr: "Q-Pass günlük\nkullanıcı · 3 yıl",
    },
    stat4_val: { en: "2", tr: "2" },
    stat4_lbl: { en: "Open-source\nprojects", tr: "Açık kaynak\nproje" },
    downloadCV: { en: "Download CV", tr: "CV indir" },
    scroll: { en: "Scroll", tr: "Kaydır" },
  },
  experience: {
    sectionLabel: { en: "04 / About", tr: "04 / Hakkımda" },
    title: { en: "About", tr: "Hakkımda" },
    /** Kayıt: solda tek cümle, ortada kısa giriş ve üç madde, sağda okuma satırları */
    statement: {
      en: "I like building things: apps, websites, tools, whatever the idea needs.",
      tr: "Bir şeyler yapmayı seviyorum: uygulama, web sitesi, araç; fikir ne gerektiriyorsa.",
    },
    lead: {
      en: "I'm Barış, a software developer in Istanbul.",
      tr: "Ben Barış, İstanbul'da yaşayan bir yazılım geliştiricisiyim.",
    },
    notes: [
      {
        en: "At garage.ist, a small product studio, I make iOS and Android apps and websites.",
        tr: "Küçük bir ürün stüdyosu olan garage.ist'te iOS ve Android uygulamaları ve web siteleri yapıyorum.",
      },
      {
        en: "On my own time I write local-first tools in Rust and publish them as open source.",
        tr: "Kendi zamanımda Rust ile yerel-öncelikli araçlar yazıp açık kaynak olarak yayınlıyorum.",
      },
      {
        en: "I've written a novel that is now under review.",
        tr: "Şu an değerlendirmede olan bir roman yazdım.",
      },
    ],
    // Konum İletişim'de gösterildiği için burada tekrar edilmez
    record: [
      { label: { en: "Role", tr: "Görev" }, value: { en: "CTO, garage.ist", tr: "garage.ist CTO'su" } },
      { label: { en: "Since", tr: "Başlangıç" }, value: { en: "October 2024", tr: "Ekim 2024" } },
      { label: { en: "University", tr: "Okul" }, value: { en: "Istanbul University", tr: "İstanbul Üniversitesi" } },
      { label: { en: "Program", tr: "Bölüm" }, value: { en: "Computer programming", tr: "Bilgisayar programcılığı" } },
    ],
  },
  projects: {
    sectionLabel: { en: "01 / Projects", tr: "01 / Projeler" },
    title: { en: "Selected work", tr: "Seçilmiş çalışmalar" },
    /** Öne çıkan kaydın noktalı çizgiyle hizalı satır etiketleri */
    record: {
      role: { en: "Role", tr: "Rol" },
      year: { en: "Year", tr: "Yıl" },
      stack: { en: "Stack", tr: "Teknoloji" },
    },
    explore: { en: "Explore", tr: "İncele" },
    /** Bölüm sonundaki okuma: sayılar veriden hesaplanır */
    index: {
      garage: { en: "garage.ist projects", tr: "garage.ist projeleri" },
      shipped: { en: "Shipped products", tr: "Yayınlanan ürünler" },
      all: { en: "All projects", tr: "Tüm projeler" },
    },
    highlights: { en: "Key highlights", tr: "Öne çıkan özellikler" },
    techStack: { en: "Technologies & stack", tr: "Kullanılan teknolojiler" },
  },
  /** Projeler sayfası (/en/projects, /tr/projeler) */
  projectsPage: {
    breadcrumbHome: { en: "Home", tr: "Ana sayfa" },
    title: { en: "Projects", tr: "Projeler" },
    lead: {
      en: "Everything I have built on my own and at garage.ist: apps, games, websites and one hardware system.",
      tr: "Kendi başıma ve garage.ist'te geliştirdiğim her şey: uygulamalar, oyunlar, web siteleri ve bir donanım sistemi.",
    },
    metaTitle: { en: "Projects | Barış Salih Babacan", tr: "Projeler | Barış Salih Babacan" },
    filterLabel: { en: "Filter projects", tr: "Projeleri filtrele" },
    /** Ekran okuyucuya filtre sonrası duyurulan sayı */
    showing: { en: "projects shown", tr: "proje gösteriliyor" },
    showingOne: { en: "project shown", tr: "proje gösteriliyor" },
    groups: {
      independent: {
        title: { en: "Independent projects", tr: "Bağımsız projeler" },
        desc: {
          en: "Projects I started on my own or built for my school.",
          tr: "Kendi başıma başlattığım ya da okulum için geliştirdiğim projeler.",
        },
      },
      studio: {
        title: { en: "garage.ist studio", tr: "garage.ist stüdyosu" },
        desc: {
          en: "Apps and websites built with the team at the studio where I am CTO.",
          tr: "CTO'su olduğum stüdyoda ekiple geliştirdiğimiz uygulamalar ve siteler.",
        },
      },
    },
  },
  /** Proje sayfası (/en/projects/[slug], /tr/projeler/[slug]) */
  projectDetail: {
    role: { en: "Role", tr: "Rol" },
    year: { en: "Year", tr: "Yıl" },
    studio: { en: "Studio", tr: "Stüdyo" },
    stack: { en: "Stack", tr: "Teknoloji" },
    repo: { en: "View on GitHub", tr: "GitHub'da gör" },
    overview: { en: "Overview", tr: "Genel bakış" },
    problem: { en: "Problem", tr: "Problem" },
    approach: { en: "Approach", tr: "Yaklaşım" },
    architecture: { en: "Architecture", tr: "Mimari" },
    tradeoffs: { en: "Trade-offs", tr: "Ödünleşimler" },
    highlights: { en: "Highlights", tr: "Öne çıkanlar" },
    screenshots: { en: "Screenshots", tr: "Ekranlar" },
    diagramLabel: { en: "system architecture diagram", tr: "sistem mimarisi diyagramı" },
    pagerLabel: { en: "More projects", tr: "Diğer projeler" },
    next: { en: "Next project", tr: "Sonraki proje" },
    allProjects: { en: "All projects", tr: "Tüm projeler" },
  },
  github: {
    sectionLabel: { en: "02 / GitHub", tr: "02 / GitHub" },
    title: { en: "Open source", tr: "Açık kaynak" },
    featured: { en: "Open-source projects", tr: "Açık kaynak projeler" },
    viewRepo: { en: "View on GitHub", tr: "GitHub'da gör" },
    contributionsLabel: { en: "Contributions", tr: "Katkılar" },
    publicRepos: { en: "Public repos", tr: "Açık repolar" },
    organizations: { en: "GitHub organizations", tr: "GitHub organizasyonu" },
    yearContributions: { en: "Contributions · last year", tr: "Katkı · son 1 yıl" },
    activity: { en: "Contribution activity", tr: "Katkı aktivitesi" },
    langDist: { en: "Language distribution", tr: "Dil dağılımı" },
    noLangData: { en: "No language data available", tr: "Dil verisi bulunamadı" },
  },
  writing: {
    sectionLabel: { en: "03 / Publications", tr: "03 / Yayınlar" },
    title: { en: "Publications", tr: "Yayınlar" },
    /** Katalog kaydı satır etiketleri */
    record: {
      genre: { en: "Genre", tr: "Tür" },
      form: { en: "Form", tr: "Biçim" },
      // Ödül kazanılmış gibi okunmasın: kitap yarışmaya başvurdu, sonuç bekleniyor
      award: { en: "Submitted to", tr: "Başvuru" },
    },
    book: {
      title: { en: "The Sins of the Fathers", tr: "Babaların Günahları" },
      genre: { en: "Psychological fiction · drama", tr: "Psikolojik kurgu · drama" },
      form: { en: "Novel", tr: "Roman" },
      award: { en: "Everest First Novel Award", tr: "Everest İlk Roman Ödülü" },
      desc: {
        en: "A three-generation family saga stretching from the haunted streets of Scotland to the soulless towers of Los Angeles. A psychological family epic tracing ancestral sins, moral responsibility, and man's reckoning with his own conscience.",
        tr: "İskoçya'nın tekinsiz sokaklarından Los Angeles'ın ruhsuz kulelerine uzanan üç nesillik bir aile hikâyesi. Babadan oğula aktarılan günahların, ahlaki sorumluluğun ve insanın kendi vicdanıyla hesaplaşmasının izini süren psikolojik bir aile destanı.",
      },
      bullet1: {
        en: "The burden of ancestral legacy and moral responsibility",
        tr: "Atasal mirasın yükü ve ahlaki sorumluluk",
      },
      bullet2: {
        en: "Conscience portrayed as a spiritual labyrinth",
        tr: "Vicdanın ruhsal bir labirent olarak işlenmesi",
      },
      bullet3: {
        en: "The possibility of spiritual rebirth against existential despair",
        tr: "Varoluşsal umutsuzluğa karşı yeniden doğuş ihtimali",
      },
      visitSite: { en: "Visit official site", tr: "Resmi siteyi ziyaret et" },
      status: { en: "Under review", tr: "Değerlendirmede" },
    },
  },
  contact: {
    sectionLabel: { en: "05 / Contact", tr: "05 / İletişim" },
    title: { en: "Let's connect", tr: "İletişime geçin" },
    desc: {
      en: "Open for compelling conversations — collaboration opportunities, open source discussions, or anything worth discussing.",
      tr: "İlgi çekici sohbetlere açığım — işbirliği teklifleri, açık kaynak tartışmaları veya konuşmaya değer herhangi bir şey.",
    },
    email: { en: "Email", tr: "E-posta" },
    location: { en: "Location", tr: "Konum" },
    locationValue: { en: "Istanbul, Turkey", tr: "İstanbul, Türkiye" },
  },
} as const;

export const UI_DICTIONARY = i18nData;
export type UiDictionary = typeof i18nData;
