/**
 * DESIGN.md dosyasındaki "Point Cloud" (nokta bulutu) paletini temel alan merkezi renk enum'ı.
 * Siyah zemin üzerinde yalnızca beyaz ve gri tonlar: renk yok, vurgu ışıktan gelir.
 * Sitedeki her renk buradan gelir: bileşenler doğrudan, Tailwind sınıfları ise
 * `DesignTokens.ts` üzerinden üretilen CSS değişkenleri aracılığıyla.
 */
export enum Colors {
  // Arka Plan ve Yüzeyler
  Background = "#000000",
  Surface = "#0A0A0A",
  SurfaceDim = "#050505",
  SurfaceBright = "#1C1C1C",
  SurfaceContainerLowest = "#030303",
  SurfaceContainerLow = "#0D0D0D",
  SurfaceContainer = "#111111",
  SurfaceContainerHigh = "#161616",
  SurfaceContainerHighest = "#202020",

  // Vurgu ve Buton Renkleri (taramadaki en parlak noktalar)
  Primary = "#FAFAFA",
  PrimaryContainer = "#262626",
  OnPrimaryContainer = "#D9D9D9",

  // Metin ve İkon Renkleri
  OnSurface = "#EDEDED",
  OnSurfaceVariant = "#A6A6A6",
  OnSurfaceMuted = "#8F8F8F",
  /** Kitap kapağı çizimi gibi her zaman beyaz kalan yazılar */
  White = "#FFFFFF",

  // Kenarlıklar
  Outline = "#2E2E2E",

  // Hata Durumları
  Error = "#F87171",
  ErrorContainer = "#7F1D1D",
  OnErrorContainer = "#FECACA",
}

/**
 * Yarı saydam renkler: ışıma, hayalet numara, kart üzeri ve seçim zeminleri.
 */
export enum TranslucentColors {
  TabActive = "rgba(241, 243, 245, 0.05)",
  Selection = "rgba(255, 255, 255, 0.15)",
  CardHoverBackground = "rgba(28, 28, 28, 0.6)",
  CardHoverShadow = "rgba(0, 0, 0, 0.4)",
  Transparent = "transparent",
}

/**
 * GitHub katkı takvimi basamakları (boş hücre `Colors.SurfaceContainerHighest`, en yüksek `Colors.Primary`).
 * Boş hücreye karşı kontrast 3.0 / 4.9 / 8.7; WCAG 1.4.11 uyumlu.
 */
export enum ContributionColors {
  Low = "#6B6B6B",
  Medium = "#8C8C8C",
  High = "#BDBDBD",
}

/**
 * Canvas çizimleri için RGB kanalları; saydamlık çizim anında eklenir: `rgba(${ColorChannels.Primary}, a)`.
 */
export enum ColorChannels {
  /** Colors.Primary */
  Primary = "250, 250, 250",
  /** Colors.White */
  White = "255, 255, 255",
}
