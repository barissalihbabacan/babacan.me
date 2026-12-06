// CV PDF'lerini public/cv/cv_{en,tr}_v2.md dosyalarından üretir.
//
//   npm run cv
//
// Markdown sınırlı bir alt kümeyle (başlık, kalın, italik, kod, liste) HTML'e çevrilir ve headless
// Firefox'un WebDriver BiDi "print" komutuyla A4 PDF'e yazdırılır. Gereksinim: PATH'te firefox;
// metin katmanı denetimi için pdftotext (poppler-utils) önerilir. PDF'ler repoya girer; .md ile
// birlikte güncel tutulmalıdır. Derlemeye bağlı değildir (CI'da Firefox yok), CV değişince elle çalıştırılır.
//
// Node bu dosyayı derlemeden çalıştırır (tip silme); bu yüzden yalnızca silinebilen TS sözdizimi kullanılır.
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const CV_DIR = path.resolve("public/cv");

interface CvJob {
  readonly md: string;
  readonly pdf: string;
  readonly lang: "en" | "tr";
}

const JOBS: readonly CvJob[] = [
  { md: "cv_en_v2.md", pdf: "Baris_Salih_Babacan_CV_EN.pdf", lang: "en" },
  { md: "cv_tr_v2.md", pdf: "Baris_Salih_Babacan_CV_TR.pdf", lang: "tr" },
];

/** PDF metin katmanında aynen bulunması gereken ifadeler (ATS tarayıcıları bunları arar) */
const MUST_SURVIVE = ["C++", "garage.ist"] as const;

const escapeHtml = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(text: string): string {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(|])_([^_]+)_(?=[\s.,;:)|]|$)/g, "$1<em>$2</em>");
}

/** Bu CV'lerin kullandığı Markdown alt kümesi: #, ###, ---, - liste (2 boşluk devam), paragraf. */
function markdownToHtml(md: string): string {
  const out: string[] = [];
  let list: string[][] | null = null;
  let para: string[] = [];
  const flushPara = (): void => {
    if (para.length) out.push(`<p>${para.map(inline).join("<br>")}</p>`);
    para = [];
  };
  const flushList = (): void => {
    if (list) out.push(`<ul>${list.map((item) => `<li>${item.map(inline).join("<br>")}</li>`).join("")}</ul>`);
    list = null;
  };
  for (const raw of md.split("\n")) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushPara();
      continue;
    }
    if (line.startsWith("- ")) {
      flushPara();
      list ??= [];
      list.push([line.slice(2)]);
      continue;
    }
    if (list && /^\s{2,}\S/.test(line)) {
      list[list.length - 1].push(line.trim());
      continue;
    }
    flushList();
    if (line === "---") continue;
    if (line.startsWith("### ")) {
      flushPara();
      out.push(`<h2>${inline(line.slice(4))}</h2>`);
    } else if (line.startsWith("# ")) {
      flushPara();
      out.push(`<h1>${inline(line.slice(2))}</h1>`);
    } else {
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return out.join("\n");
}

const CSS = `
  @page { size: A4; margin: 15mm 16mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "Helvetica Neue", Inter, Arial, sans-serif;
    font-size: 8.6pt;
    line-height: 1.45;
    color: #111;
    /* Inter'in bağlamsal glifleri "+" işaretini ToUnicode'suz çizer; PDF metninde (ATS) "C++" kaybolur. */
    font-feature-settings: "calt" 0, "liga" 0;
    font-variant-ligatures: none;
  }
  h1 { font-size: 20pt; font-weight: 700; margin: 0 0 4pt; letter-spacing: -0.01em; }
  h1 + p { font-size: 10.5pt; margin: 0 0 6pt; }
  h1 + p + p { font-size: 7.6pt; color: #333; margin: 0 0 4pt; }
  h2 {
    font-size: 8.4pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    margin: 11pt 0 6pt;
    padding-bottom: 3pt;
    border-bottom: 0.6pt solid #999;
    break-after: avoid;
  }
  /* Projeler (4. bölüm) yeni sayfadan başlar; başlık 1. sayfanın dibinde yalnız kalmasın */
  h2:nth-of-type(4) { break-before: page; margin-top: 0; }
  p { margin: 0 0 5pt; }
  ul { margin: 0 0 4pt; padding-left: 12pt; }
  li { margin: 0 0 3pt; break-inside: avoid; }
  strong { font-weight: 700; }
  code { font-family: inherit; }
`;

function page(md: string, lang: CvJob["lang"]): string {
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${markdownToHtml(md)}</body></html>`;
}

/** WebDriver BiDi komutu gönderir, sonucunu döndürür */
type BidiSend = <T>(method: string, params: Record<string, unknown>) => Promise<T>;

interface BidiMessage {
  readonly id?: number;
  readonly type?: string;
  readonly error?: string;
  readonly message?: string;
  readonly result?: unknown;
}

interface Pending {
  readonly resolve: (value: unknown) => void;
  readonly reject: (reason: Error) => void;
}

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

async function withFirefox(fn: (send: BidiSend, context: string) => Promise<void>): Promise<void> {
  const port = 9400 + Math.floor(Math.random() * 500);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "cv-firefox-"));
  const firefox = spawn(
    "firefox",
    ["--headless", "--no-remote", "--profile", profile, "--remote-debugging-port", String(port)],
    { stdio: "ignore" },
  );
  const spawnFailed = new Promise<never>((_, reject) =>
    firefox.once("error", (err) => reject(new Error(`firefox başlatılamadı (PATH'te mi?): ${err.message}`))),
  );
  try {
    // Uzak hata ayıklama portu açılana kadar bekle
    for (let i = 0; ; i++) {
      try {
        await Promise.race([fetch(`http://127.0.0.1:${port}/`), spawnFailed]);
        break;
      } catch (err) {
        if (err instanceof Error && err.message.startsWith("firefox")) throw err;
        if (i > 60) throw new Error("Firefox 15 saniyede açılmadı");
        await sleep(250);
      }
    }
    const ws = new WebSocket(`ws://127.0.0.1:${port}/session`);
    await new Promise<void>((resolve, reject) => {
      ws.onopen = () => resolve();
      ws.onerror = () => reject(new Error("WebDriver BiDi bağlantısı kurulamadı"));
    });
    let nextId = 0;
    const pending = new Map<number, Pending>();
    ws.onmessage = (event: MessageEvent<string>) => {
      const msg = JSON.parse(event.data) as BidiMessage;
      const waiter = msg.id === undefined ? undefined : pending.get(msg.id);
      if (!waiter || msg.id === undefined) return;
      pending.delete(msg.id);
      if (msg.type === "error") waiter.reject(new Error(`${msg.error}: ${msg.message}`));
      else waiter.resolve(msg.result);
    };
    const send: BidiSend = <T>(method: string, params: Record<string, unknown>) =>
      new Promise<T>((resolve, reject) => {
        const id = ++nextId;
        pending.set(id, { resolve: (value) => resolve(value as T), reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    await send("session.new", { capabilities: {} });
    const { context } = await send<{ context: string }>("browsingContext.create", { type: "tab" });
    await fn(send, context);
    await send("session.end", {}).catch(() => undefined);
    ws.close();
  } finally {
    firefox.kill();
    fs.rmSync(profile, { recursive: true, force: true });
  }
}

/** PDF'in metin katmanını pdftotext ile okur; araç yoksa null döner */
function pdfText(file: string): string | null {
  const result = spawnSync("pdftotext", ["-layout", file, "-"], { encoding: "utf8" });
  return result.error || result.status !== 0 ? null : result.stdout;
}

const problems: string[] = [];

await withFirefox(async (send, context) => {
  for (const job of JOBS) {
    const md = fs.readFileSync(path.join(CV_DIR, job.md), "utf8");
    const htmlFile = path.join(os.tmpdir(), `cv-${job.lang}-${process.pid}.html`);
    fs.writeFileSync(htmlFile, page(md, job.lang));
    try {
      await send("browsingContext.navigate", { context, url: `file://${htmlFile}`, wait: "complete" });
      const { data } = await send<{ data: string }>("browsingContext.print", {
        context,
        background: true,
        orientation: "portrait",
        page: { width: 21, height: 29.7 },
        margin: { top: 0, bottom: 0, left: 0, right: 0 },
        shrinkToFit: false,
      });
      const pdfFile = path.join(CV_DIR, job.pdf);
      fs.writeFileSync(pdfFile, Buffer.from(data, "base64"));
      console.log(`Yazıldı: public/cv/${job.pdf}`);

      const text = pdfText(pdfFile);
      if (text === null) {
        console.warn("  ! pdftotext bulunamadı; metin katmanı denetlenmedi (poppler-utils kurun)");
        continue;
      }
      for (const term of MUST_SURVIVE) {
        if (md.includes(term) && !text.includes(term)) problems.push(`${job.pdf}: metin katmanında "${term}" yok`);
      }
    } finally {
      fs.rmSync(htmlFile, { force: true });
    }
  }
});

if (problems.length) {
  console.error(problems.map((p) => `  ✗ ${p}`).join("\n"));
  process.exit(1);
}
