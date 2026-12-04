import type { ComponentProps } from "react";
import { HeadingVariant } from "@/DesignSystem";
import TwinkleDots from "./TwinkleDots";

const VARIANT_CLASS: Readonly<Record<HeadingVariant, string>> = {
  [HeadingVariant.PageTitle]: "relative font-dot text-5xl sm:text-7xl font-bold text-on-surface leading-none",
  [HeadingVariant.CardTitle]: "text-2xl font-semibold text-on-surface",
  [HeadingVariant.Subtitle]: "text-on-surface font-semibold text-lg",
  [HeadingVariant.Display]: "text-on-surface font-semibold",
  [HeadingVariant.Eyebrow]: "font-label-mono",
  [HeadingVariant.Scan]: "relative font-dot font-bold text-on-surface leading-[0.95]",
};

const TAGS = { 1: "h1", 2: "h2", 3: "h3", 4: "h4" } as const;

/** Nokta matris başlıklar: birkaç noktası rastgele söner */
const TWINKLING = new Set<HeadingVariant>([HeadingVariant.Scan, HeadingVariant.PageTitle]);

interface HeadingProps extends ComponentProps<"h2"> {
  /** Belge ana hattındaki düzey; görünümden bağımsızdır */
  readonly level: keyof typeof TAGS;
  readonly variant?: HeadingVariant;
  /** Nokta matris başlıkta yazma süresinin çarpanı (TwinkleDots) */
  readonly dotWriteScale?: number;
}

/** h1–h4 başlığı. Düzey (`level`) ile görünüm (`variant`) ayrı seçilir. */
export default function Heading({ level, variant, dotWriteScale, className, children, ...props }: HeadingProps) {
  const Tag = TAGS[level];
  const classes = [variant ? VARIANT_CLASS[variant] : "", className ?? ""].join(" ").trim();
  return (
    <Tag className={classes || undefined} data-dot-host={variant && TWINKLING.has(variant) ? "" : undefined} {...props}>
      {children}
      {variant && TWINKLING.has(variant) ? <TwinkleDots writeScale={dotWriteScale} /> : null}
    </Tag>
  );
}
