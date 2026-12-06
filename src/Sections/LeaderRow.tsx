import type { ReactNode } from "react";
import Box from "@/Components/Box";
import Icon from "@/Components/Icon";
import PlainButton from "@/Components/PlainButton";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";

export interface LeaderRowProps {
  readonly label: ReactNode;
  readonly value: ReactNode;
  /** Verilirse satırın tamamı bağlantı olur ve değerin yanında chevron belirir */
  readonly href?: string;
  /** Verilirse satır bir seçim düğmesidir (Projeler sayfasındaki filtre); `pressed` seçili olduğunu söyler */
  readonly onPress?: () => void;
  readonly pressed?: boolean;
}

const ROW_CLASS = "flex items-end gap-3 py-2 min-h-9";

/**
 * Hero'daki tarama raporu gibi bir okuma satırı: etiket, noktalı çizgi, değer.
 * Yayınlar kaydında, Projeler bölümünde, Projeler sayfasının filtresinde ve proje sayfasında kullanılır;
 * mono yazı tipi ebeveynden gelir.
 */
export default function LeaderRow({ label, value, href, onPress, pressed = false }: LeaderRowProps) {
  // Chevron metnin alt çizgisine (items-end) değil, değerin ortasına hizalanır
  const chevron = href ? (
    <Icon
      name="chevron_right"
      className="w-4 h-4 self-center text-on-surface-variant transition-[color,translate] duration-(--motion-fast-val) group-hover:text-primary group-hover:translate-x-0.5"
    />
  ) : null;
  // Seçili filtre satırında yazı en parlak beyaza döner ve noktalı çizgi düzleşir
  const labelTone = pressed ? "text-primary" : "text-on-surface-variant";
  const leader = pressed ? "border-solid border-primary/60" : "border-dotted border-on-surface/30";
  const content = (
    <>
      <Text
        as="span"
        className={`${labelTone} text-left transition-colors duration-(--motion-fast-val) group-hover:text-primary`}
      >
        {label}
      </Text>
      <Box className={`flex-1 border-b ${leader} mb-1 min-w-6`} aria-hidden="true" />
      <Text as="span" className={`${pressed ? "text-primary" : "text-on-surface"} text-right tabular-nums`}>
        {value}
      </Text>
      {chevron}
    </>
  );
  if (href) {
    return (
      <TextLink href={href} className={`${ROW_CLASS} group`}>
        {content}
      </TextLink>
    );
  }
  if (onPress) {
    return (
      <PlainButton onClick={onPress} aria-pressed={pressed} className={`${ROW_CLASS} group w-full cursor-pointer`}>
        {content}
      </PlainButton>
    );
  }
  return <Box className={ROW_CLASS}>{content}</Box>;
}
