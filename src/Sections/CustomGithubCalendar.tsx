"use client";

import { useState, useEffect, useRef } from "react";
import { loadGithubData, type ContributionDay } from "@/Utils/githubData";
import Box from "@/Components/Box";
import Text from "@/Components/Text";
import { type Locale } from "@/I18n";
import type { CSSProperties } from "react";
import { Colors, ContributionColors, Spacing } from "@/DesignSystem";

// Katkı basamakları: boş, açık, orta, parlak gri ve en yüksek beyaz (kontrast notları ContributionColors'ta)
const LEVEL_COLORS: readonly string[] = [
  Colors.SurfaceContainerHighest,
  ContributionColors.Low,
  ContributionColors.Medium,
  ContributionColors.High,
  Colors.Primary,
];

// Sütunun en dar hali sarmalayıcıda tanımlanır; ay etiketleri ve hafta sütunları aynı izi paylaşır
const CALENDAR_STYLE: CSSProperties & Record<"--calendar-col", string> = { "--calendar-col": Spacing.CalendarColumn };

/** Hafta sütunları: en az CalendarColumn, geniş ekranda kartı doldurana kadar eşit büyür */
const columnsOf = (count: number): string => `repeat(${count}, minmax(var(--calendar-col), 1fr))`;

const MONTH_NAMES_TR: readonly string[] = [
  "Oca", "Şub", "Mar", "Nis", "May", "Haz",
  "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara",
];

const MONTH_NAMES_EN: readonly string[] = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

interface CustomGithubCalendarProps {
  readonly lang: Locale;
}

export default function CustomGithubCalendar({ lang = "tr" }: CustomGithubCalendarProps) {
  const [days, setDays] = useState<readonly ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Dar ekranda takvim yatay kayar; en güncel haftalar görünsün diye en sağa kaydır
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller && days.length) {
      scroller.scrollLeft = scroller.scrollWidth;
    }
  }, [days]);

  useEffect(() => {
    let cancelled = false;
    void loadGithubData().then((data) => {
      if (cancelled) return;
      if (data?.contributions?.days?.length) {
        setDays(data.contributions.days);
        setTotalContributions(data.contributions.total ?? null);
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Günleri 7'şer günlük 53 haftaya grupla
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  // Ay etiketlerinin haftalık konumları
  const monthLabels: { readonly name: string; readonly weekIndex: number }[] = [];
  const monthNames = lang === "tr" ? MONTH_NAMES_TR : MONTH_NAMES_EN;

  weeks.forEach((week, weekIdx) => {
    const firstDay = week[0];
    if (firstDay) {
      const dateObj = new Date(firstDay.date);
      if (dateObj.getDate() <= 7) {
        monthLabels.push({
          name: monthNames[dateObj.getMonth()],
          weekIndex: weekIdx,
        });
      }
    }
  });

  return (
    <Box className="w-full flex flex-col gap-2 select-none">
      <Box className="flex items-center justify-between text-xs text-on-surface-variant font-label-mono mb-2">
        <Text as="span">
          {loading
            ? lang === "tr"
              ? "Katkı takvimi yükleniyor"
              : "Loading contribution graph"
            : totalContributions !== null
              ? lang === "tr"
                ? `Son 1 yılda ${totalContributions.toLocaleString("tr-TR")} katkı`
                : `${totalContributions.toLocaleString("en-US")} contributions in the last year`
              : lang === "tr"
                ? "Katkı takvimi"
                : "Contribution graph"}
        </Text>

        {/* Lejant */}
        <Box className="flex items-center gap-1.5">
          <Text as="span" className="text-label-xs text-on-surface-variant/70">
            {lang === "tr" ? "Az" : "Less"}
          </Text>
          {LEVEL_COLORS.map((color, index) => (
            <Box
              key={index}
              className="size-2.5"
              style={{ backgroundColor: color }}
            />
          ))}
          <Text as="span" className="text-label-xs text-on-surface-variant/70">
            {lang === "tr" ? "Çok" : "More"}
          </Text>
        </Box>
      </Box>

      {/* Takvim Izgarası: ay etiketleri haftalarla aynı sütun izini kullanır, kök yazı boyutu değişse de hizalı kalır */}
      <Box ref={scrollerRef} className="overflow-x-auto pb-2 scrollbar-thin">
        {loading && weeks.length === 0 ? (
          <Box className="h-28 w-full flex items-center justify-center border border-dotted border-on-surface/25">
            <Text as="span" className="font-label-mono text-xs text-on-surface-variant">
              {lang === "tr" ? "Yükleniyor" : "Loading"}
            </Text>
          </Box>
        ) : (
          <Box className="w-full flex flex-col gap-1" style={CALENDAR_STYLE}>
            {/* Ay Başlıkları */}
            <Box
              className="grid h-4 text-label-xs font-label-mono text-on-surface-variant/60"
              style={{ gridTemplateColumns: columnsOf(weeks.length) }}
            >
              {monthLabels.map((m) => (
                <Text
                  as="span"
                  key={`${m.name}-${m.weekIndex}`}
                  className="whitespace-nowrap"
                  style={{ gridColumn: `${m.weekIndex + 1} / span 4`, gridRow: 1 }}
                >
                  {m.name}
                </Text>
              ))}
            </Box>

            {/* 7 satırlık hafta sütunları */}
            <Box
              className="grid grid-rows-7 grid-flow-col"
              style={{ gridTemplateColumns: columnsOf(weeks.length) }}
            >
              {weeks.map((week, wIdx) =>
                week.map((day, dIdx) => (
                  // Kare hücre; içindeki kare sütunla birlikte büyür, aradaki boşluk da orantılı kalır
                  <Box
                    key={day.date}
                    title={`${day.date}: Level ${day.level}`}
                    className="aspect-square p-[12.5%]"
                    style={{ gridColumn: wIdx + 1, gridRow: dIdx + 1 }}
                  >
                    <Box
                      className="size-full"
                      style={{ backgroundColor: LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0] }}
                    />
                  </Box>
                )),
              )}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}
