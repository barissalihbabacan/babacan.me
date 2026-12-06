import { Colors, TranslucentColors } from "./Colors";
import { CornerRoundness } from "./CornerRoundness";
import { MotionDuration, MotionEasing, MotionTransform } from "./Motion";
import { LayoutWidth, Spacing } from "./Spacing";
import { Texture, TexturePitch } from "./Texture";
import { FontFamily, FontSize, LetterSpacing, LineHeight } from "./Typography";

/**
 * Enum değerlerini CSS değişkenlerine bağlayan tek tablo.
 * `globals.css` içindeki `@theme` bu değişkenleri okur; böylece `text-primary`,
 * `rounded`, `px-margin-desktop` gibi her Tailwind sınıfının değeri buradaki enumlardan gelir.
 * Ortak kök iskelet (`app/RootDocument.tsx`) bu tabloyu `:root` kuralı olarak sayfaya basar.
 */
const DESIGN_TOKENS: Readonly<Record<string, string>> = {
  // ── Renkler ──
  "--color-primary-val": Colors.Primary,
  // Tek renkli palet: ikincil ve üçüncül vurgular aynı beyazı kullanır
  "--color-surface-val": Colors.Surface,
  "--color-surface-container-val": Colors.SurfaceContainer,
  "--color-surface-container-highest-val": Colors.SurfaceContainerHighest,
  "--color-surface-variant-val": Colors.SurfaceBright,
  "--color-background-val": Colors.Background,
  "--color-on-surface-val": Colors.OnSurface,
  "--color-on-surface-variant-val": Colors.OnSurfaceVariant,
  "--color-outline-variant-val": Colors.SurfaceContainerHighest,
  "--color-scrollbar-track-val": Colors.Background,
  "--color-scrollbar-thumb-val": Colors.Outline,
  "--color-card-hover-bg-val": TranslucentColors.CardHoverBackground,
  "--color-selection-val": TranslucentColors.Selection,

  // ── Köşe yuvarlaklığı ──
  "--radius-lg-val": CornerRoundness.Medium,
  "--radius-xl-val": CornerRoundness.Large,
  "--radius-full-val": CornerRoundness.ExtraLarge,

  // ── Boşluk ve yerleşim ──
  "--spacing-margin-desktop-val": Spacing.MarginDesktopFluid,
  "--spacing-gutter-val": Spacing.Gutter,
  "--spacing-container-max-val": LayoutWidth.ContainerWide,
  "--spacing-section-y-val": Spacing.SectionGapViewport,
  "--spacing-vh-2-val": Spacing.ViewportTwo,
  "--spacing-vh-3-val": Spacing.ViewportThree,
  "--spacing-vh-4-val": Spacing.ViewportFour,
  "--spacing-vh-5-val": Spacing.ViewportFive,
  "--spacing-vh-6-val": Spacing.ViewportSix,
  "--container-prose-val": LayoutWidth.ProseMeasure,
  "--nav-cv-link-val": Spacing.NavCvLink,
  "--scrollbar-width-val": Spacing.Unit,
  "--scrollbar-radius-val": Spacing.HalfUnit,

  // ── Tipografi ──
  "--font-sans-val": FontFamily.Sans,
  "--font-mono-val": FontFamily.Mono,
  "--font-dot-val": FontFamily.Dot,
  "--text-display-lg-val": FontSize.DisplayLarge,
  "--text-label-mono-val": FontSize.LabelMono,
  "--text-body-lg-val": FontSize.BodyLarge,
  "--text-body-md-val": FontSize.BodyMedium,
  "--text-label-xs-val": FontSize.LabelExtraSmall,
  "--text-label-sm-val": FontSize.LabelSmall,
  "--leading-compressed-val": LineHeight.Compressed,
  "--leading-display-val": LineHeight.Tight,
  "--text-root-val": FontSize.RootFluid,
  "--tracking-wide-mono-val": LetterSpacing.WideMono,

  // ── Doku ──
  "--dot-field-val": Texture.DotField,
  "--dot-field-size-val": TexturePitch.DotField,

  // ── Hareket ve derinlik ──
  "--motion-fast-val": MotionDuration.Fast,
  "--dot-reveal-fallback-val": MotionDuration.DotRevealFallback,
  "--motion-instant-val": MotionDuration.Instant,
  "--motion-scroll-cue-val": MotionDuration.ScrollCue,
  "--ease-out-expo-val": MotionEasing.OutExpo,
  "--transform-reveal-offset-val": MotionTransform.ScrollRevealOffset,
  "--transform-none-val": MotionTransform.None,
};

/** `:root { --x-val: ...; }` kuralı; RootDocument'ta bir kez basılır. */
export const DESIGN_TOKENS_CSS = `:root{${Object.entries(DESIGN_TOKENS)
  .map(([name, value]) => `${name}:${value}`)
  .join(";")}}`;
