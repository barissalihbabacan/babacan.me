import { Colors } from "@/DesignSystem";

/** Örnekleme bitmap'inde nokta sayılacak en küçük alfa; yumuşatılmış kenarlar da sayılsın diye düşük */
const ALPHA_THRESHOLD = 8;
/** Örtünün nokta kutusundan taşma payı (CSS pikseli); 2x ekranda 1 cihaz pikseli yetmez, harf kenarı sızar */
const COVER_PAD = 1;

/** Nokta matris yazıdaki tek bir nokta: merkez, yarı genişlik ve ait olduğu harf */
export interface Dot {
  x: number;
  y: number;
  r: number;
  char: number;
}

/** Yazıdaki bir harfin DOM'daki kutusu (host'a göre) */
export interface CharBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Ebeveynde boyalı bir arka plan bulana kadar yukarı çıkar (örtme rengi). */
export function backgroundOf(el: Element | null): string {
  for (let node = el; node; node = node.parentElement) {
    const bg = getComputedStyle(node).backgroundColor;
    if (bg && bg !== "transparent" && !bg.endsWith(", 0)")) return bg;
  }
  return getComputedStyle(document.body).backgroundColor;
}

/** Harfleri görünmez tuvale aynı yazı tipiyle, DOM'daki yerlerine çizer; harf kutularını döndürür. */
function paintChars(ctx: CanvasRenderingContext2D, host: HTMLElement, box: DOMRect): CharBox[] {
  const chars: CharBox[] = [];
  const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    const text = node.textContent ?? "";
    if (!parent || text.trim() === "") continue;
    // Kısaltılmış `font` değeri bazı tarayıcılarda (eski Firefox) boş döner; parçalardan kurulur
    const style = getComputedStyle(parent);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    // fontBoundingBoxAscent eski tarayıcılarda yok; o zaman yazı boyutunun ~%80'i
    const ascent = ctx.measureText("H").fontBoundingBoxAscent ?? parseFloat(style.fontSize) * 0.8;
    for (let i = 0; i < text.length; i++) {
      if (text[i].trim() === "") continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const rect = range.getBoundingClientRect();
      const left = rect.left - box.left;
      const top = rect.top - box.top;
      // Satır içi kutunun üstü = taban çizgisi - yazı tipi yükselimi
      ctx.fillText(text[i], left, top + ascent);
      chars.push({ left, right: left + rect.width, top, bottom: top + rect.height });
    }
  }
  return chars;
}

/** Noktanın merkezini içeren harfin sırası; ş/ç kuyruğu gibi kutu dışına taşanlar en yakın harfe gider. */
function charIndexOf(x: number, y: number, chars: CharBox[]): number {
  let best = 0;
  let bestDist = Infinity;
  chars.forEach((c, i) => {
    const dx = Math.max(c.left - x, 0, x - c.right);
    const dy = Math.max(c.top - y, 0, y - c.bottom);
    const d = dx * dx + dy * dy;
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  });
  return best;
}

export interface DotScan {
  dots: Dot[];
  chars: CharBox[];
}

/**
 * Host'un metnini görünmez bir tuvale çizip birbirinden ayrık noktaları
 * (bağlı bileşenleri) ve harf kutularını bulur. Tuval `bleed` kadar üstten ve alttan taşar:
 * sıkı satır yüksekliğinde ç/ş kuyruğu ve İ noktası kutunun dışına düşer.
 * Dönen koordinatlar bu taşmalı tuvale göredir (y = kutu içi y + bleed).
 */
export function findDots(host: HTMLElement, dpr: number, bleed: number): DotScan {
  const box = host.getBoundingClientRect();
  const w = Math.ceil(box.width * dpr);
  const h = Math.ceil((box.height + bleed * 2) * dpr);
  if (w === 0 || h === 0) return { dots: [], chars: [] };
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { dots: [], chars: [] };
  ctx.scale(dpr, dpr);
  ctx.translate(0, bleed);
  ctx.fillStyle = Colors.White;
  const chars = paintChars(ctx, host, box).map((c) => ({ ...c, top: c.top + bleed, bottom: c.bottom + bleed }));

  const { data } = ctx.getImageData(0, 0, w, h);
  const seen = new Uint8Array(w * h);
  const dots: Dot[] = [];
  const stack: number[] = [];
  for (let start = 0; start < w * h; start++) {
    if (seen[start] || data[start * 4 + 3] < ALPHA_THRESHOLD) continue;
    let minX = w;
    let maxX = 0;
    let minY = h;
    let maxY = 0;
    stack.push(start);
    seen[start] = 1;
    while (stack.length > 0) {
      const p = stack.pop() ?? 0;
      const px = p % w;
      const py = (p - px) / w;
      minX = Math.min(minX, px);
      maxX = Math.max(maxX, px);
      minY = Math.min(minY, py);
      maxY = Math.max(maxY, py);
      for (const q of [p - 1, p + 1, p - w, p + w]) {
        if (q < 0 || q >= w * h || seen[q] || data[q * 4 + 3] < ALPHA_THRESHOLD) continue;
        if ((q === p - 1 || q === p + 1) && Math.floor(q / w) !== py) continue;
        seen[q] = 1;
        stack.push(q);
      }
    }
    // Kutunun merkezi ve yarı kenarı; örtü kare olduğu için büyük kenar alınır
    const x = (minX + maxX + 1) / 2 / dpr;
    const y = (minY + maxY + 1) / 2 / dpr;
    const r = (Math.max(maxX - minX, maxY - minY) + 1) / 2 / dpr + COVER_PAD;
    dots.push({ x, y, r, char: charIndexOf(x, y, chars) });
  }
  return { dots, chars };
}

/**
 * El yazısı sırası: harfler soldan sağa, her harfin içinde kalem sol üstteki
 * noktadan başlar ve hep en yakın yazılmamış noktaya gider.
 */
export function writeOrder(dots: Dot[]): Dot[] {
  const byChar = new Map<number, Dot[]>();
  for (const d of dots) byChar.set(d.char, [...(byChar.get(d.char) ?? []), d]);
  const ordered: Dot[] = [];
  for (const key of [...byChar.keys()].sort((a, b) => a - b)) {
    const rest = [...(byChar.get(key) ?? [])];
    rest.sort((a, b) => a.x + a.y - (b.x + b.y));
    let pen = rest.shift();
    while (pen) {
      ordered.push(pen);
      if (rest.length === 0) break;
      const from = pen;
      const dist = (d: Dot) => (d.x - from.x) ** 2 + (d.y - from.y) ** 2;
      let next = 0;
      rest.forEach((d, i) => {
        if (dist(d) < dist(rest[next])) next = i;
      });
      pen = rest.splice(next, 1)[0];
    }
  }
  return ordered;
}
