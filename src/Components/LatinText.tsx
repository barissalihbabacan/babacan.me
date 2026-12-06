// Türkçe sayfada CSS "uppercase", lang="tr" kurallarıyla "i"yi noktalı büyük İ'ye
// çevirir ve "GitHub" noktalı İ ile yazılır. Karışık metinlerde yalnızca bu
// marka/terimler lang="en" ile sarılır; Türkçe kelimeler doğru büyük harfle kalır.
const LATIN_TERMS = /(GitHub|LinkedIn|garage\.ist|Sortify|iPadOS|iOS|Android)/;
// Bu adlar büyük harfe çevrilmez: "IOS" değil "iOS"; garage.ist her zaman küçük harfle yazılır.
const KEEP_CASE = new Set(["iOS", "iPadOS", "garage.ist"]);

export interface LatinTextProps {
  readonly text: string;
}

export default function LatinText({ text }: LatinTextProps) {
  return (
    <>
      {text.split(LATIN_TERMS).map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} lang="en" className={KEEP_CASE.has(part) ? "normal-case" : undefined}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
