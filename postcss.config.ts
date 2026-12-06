/**
 * Tailwind v4'ün Next.js eklentisi. Turbopack (Next 16'nın varsayılan derleyicisi) bu dosyayı TypeScript olarak okur.
 * Tema değerleri burada değil, globals.css içindeki @theme bloğundadır (DesignSystem enumlarından gelir).
 */
interface PostCssConfig {
  readonly plugins: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
}

const config: PostCssConfig = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
