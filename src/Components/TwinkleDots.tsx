"use client";

import { useEffect, useRef } from "react";
import { ColorChannels } from "@/DesignSystem";
import { backgroundOf, findDots, writeOrder, type Dot } from "@/Utils/dotScan";

/** Bir noktanın saniyede sönmeye başlama olasılığı; küçük yazıda (BSB) seyrek, büyükte sık görünür */
const BLINK_RATE_PER_DOT = 0.022;
/** Aynı anda sönük olabilecek en fazla nokta */
const MAX_ACTIVE = 30;
/** Bir sönüp yanma döngüsünün süresi (ms) */
const BLINK_MIN_MS = 450;
const BLINK_SPREAD_MS = 550;
/** Sönmenin en derin anındaki örtme opaklığı; nokta neredeyse tamamen söner */
const DIM_DEPTH = 0.92;
/** El yazısı: harf başına süre ve tüm yazının üst sınırı (ms) */
const WRITE_MS_PER_CHAR = 300;
const WRITE_MAX_MS = 4500;
/** Yeni yazılan noktanın mürekkep parıltısı ve sönme süresi (ms) */
const INK_MS = 400;
const INK_ALPHA = 0.55;
/** Tuvalin yazı kutusundan üstte ve altta taşma payı (yazı boyutuna oranla); ç/ş kuyruğu ve İ noktası için */
const BLEED_EM = 0.5;
/** Yazı ekranda en az bu oranda görünür olunca yazılmaya başlar */
const START_RATIO = 0.9;

interface Blink {
  dot: Dot;
  start: number;
  duration: number;
}

type Phase = "covered" | "writing" | "idle";

/**
 * Nokta matris (Doto) yazıyı önce noktası noktasına, el yazısı sırasıyla yazar;
 * sonra birkaç noktayı rastgele (Math.random) ve hafifçe söndürüp yeniden yakar.
 * Ebeveyn yazının üstüne serilen tuvale zemin rengini boyayarak çalışır.
 * Ebeveynin `position: relative` ve `data-dot-host` taşıması gerekir; kök şablondaki
 * betik hareket açıkken bu ebeveynleri ölçüm bitene kadar gizler (ilk karede titreme olmasın).
 */
interface TwinkleDotsProps {
  /** Yazma süresinin çarpanı; 1 varsayılan hız, 0.9 yüzde 10 daha kısa */
  readonly writeScale?: number;
}

export default function TwinkleDots({ writeScale = 1 }: TwinkleDotsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: Dot[] = [];
    let order: Dot[] = [];
    let blinks: Blink[] = [];
    let dpr = 1;
    let cover = "";
    let visible = false;
    // Yazı yeterince göründüğünde kurulur; o zamana kadar örtülü bekler
    let armed = false;
    let frame = 0;
    let phase: Phase = "covered";
    let writeStart = 0;
    let writeMs = 0;
    let last = performance.now();

    // Kare cihaz pikseline oturtulur: kesirli kenar yarı saydam boyanır ve alttaki harf ince çerçeve olarak sızar
    const square = (d: Dot) => {
      const x0 = Math.floor((d.x - d.r) * dpr);
      const y0 = Math.floor((d.y - d.r) * dpr);
      ctx.fillRect(x0, y0, Math.ceil((d.x + d.r) * dpr) - x0, Math.ceil((d.y + d.r) * dpr) - y0);
    };

    const draw = (now: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = cover;
      if (phase === "covered") {
        dots.forEach(square);
        return;
      }
      if (phase === "writing") {
        const { head, ink } = pen(now);
        order.forEach((d, i) => {
          const behind = head - i;
          if (behind >= ink) return;
          if (behind < 0) {
            ctx.globalAlpha = 1;
            ctx.fillStyle = cover;
          } else {
            // Kalem yeni geçti: nokta kısa bir parıltıyla belirir
            ctx.globalAlpha = INK_ALPHA * (1 - behind / ink);
            ctx.fillStyle = `rgb(${ColorChannels.White})`;
          }
          square(d);
        });
        ctx.globalAlpha = 1;
        if (head >= order.length + ink) phase = "idle";
        return;
      }
      for (const b of blinks) {
        // 0 → 1 → 0: yumuşak sönüp geri yanma
        ctx.globalAlpha = Math.sin(((now - b.start) / b.duration) * Math.PI) * DIM_DEPTH;
        square(b.dot);
      }
      ctx.globalAlpha = 1;
    };

    /** Kalemin konumu (`order` içinde, kesirli) ve arkasında parlayan nokta sayısı */
    const pen = (now: number): { head: number; ink: number } => {
      const step = writeMs / Math.max(order.length, 1);
      return { head: (now - writeStart) / step, ink: INK_MS / step };
    };

    const measure = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = host.getBoundingClientRect();
      const bleed = Math.ceil(parseFloat(getComputedStyle(host).fontSize) * BLEED_EM);
      canvas.width = Math.ceil(box.width * dpr);
      canvas.height = Math.ceil((box.height + bleed * 2) * dpr);
      // CSS boyutu bitmap'le birebir: tuval ölçeklenmez, kare kenarları bulanıklaşmaz
      canvas.style.top = `${-bleed}px`;
      canvas.style.width = `${canvas.width / dpr}px`;
      canvas.style.height = `${canvas.height / dpr}px`;
      cover = backgroundOf(host);
      const scan = findDots(host, dpr, bleed);
      dots = scan.dots;
      order = writeOrder(dots);
      writeMs = Math.min(WRITE_MAX_MS, scan.chars.length * WRITE_MS_PER_CHAR) * writeScale;
      blinks = [];
      draw(performance.now());
      // Örtü çizildi; artık yazı görünür olabilir
      host.setAttribute("data-dot-ready", "");
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (phase === "covered" && armed) {
        phase = "writing";
        writeStart = now;
      }
      if (phase === "idle" && blinks.length < MAX_ACTIVE && Math.random() < dots.length * BLINK_RATE_PER_DOT * dt) {
        blinks.push({
          dot: dots[Math.floor(Math.random() * dots.length)],
          start: now,
          duration: BLINK_MIN_MS + Math.random() * BLINK_SPREAD_MS,
        });
      }
      blinks = blinks.filter((b) => now - b.start < b.duration);
      draw(now);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };

    const start = () => {
      if (visible && frame === 0) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (entry.intersectionRatio >= START_RATIO) armed = true;
        start();
      },
      { threshold: [0, START_RATIO] },
    );
    const ro = new ResizeObserver(() => measure());

    // Safari `fonts.ready`'yi yazı tipi inmeden çözebilir; yazı tipi her indiğinde yeniden ölçülür
    const onFontsLoaded = () => measure();
    document.fonts.addEventListener("loadingdone", onFontsLoaded);
    document.fonts.ready.then(() => {
      measure();
      ro.observe(host);
      io.observe(host);
    });

    return () => {
      document.fonts.removeEventListener("loadingdone", onFontsLoaded);
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [writeScale]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute left-0 top-0 pointer-events-none" />;
}
