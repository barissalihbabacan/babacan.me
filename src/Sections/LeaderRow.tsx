import type { ReactNode } from "react";
import Box from "@/Components/Box";
import Text from "@/Components/Text";
import TextLink from "@/Components/TextLink";

export interface LeaderRowProps {
  readonly label: ReactNode;
  readonly value: ReactNode;
  /** Verilirse satırın tamamı bağlantı olur */
  readonly href?: string;
}

const ROW_CLASS = "flex items-end gap-3 py-2 min-h-9";

/**
 * Hero'daki tarama raporu gibi bir okuma satırı: etiket, noktalı çizgi, değer.
 * Yayınlar kaydında ve Projeler bölümünde kullanılır; mono yazı tipi ebeveynden gelir.
 */
export default function LeaderRow({ label, value, href }: LeaderRowProps) {
  const content = (
    <>
      <Text as="span" className="text-on-surface-variant transition-colors duration-(--motion-fast-val) group-hover:text-primary">
        {label}
      </Text>
      <Box className="flex-1 border-b border-dotted border-on-surface/30 mb-1 min-w-6" aria-hidden="true" />
      <Text as="span" className="text-on-surface text-right tabular-nums">{value}</Text>
    </>
  );
  return href ? (
    <TextLink href={href} className={`${ROW_CLASS} group`}>
      {content}
    </TextLink>
  ) : (
    <Box className={ROW_CLASS}>{content}</Box>
  );
}
