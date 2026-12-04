/**
 * Ortak arayüz bileşenlerinin (Button, Tag, InputField) seçenekleri.
 * Bileşenler görünümlerini bu enumlara göre DesignSystem tokenlarından kurar.
 */

export enum ButtonVariant {
  /** Beyaz zemin, siyah yazı: sayfanın ana eylemi */
  Filled = "Filled",
  /** Beyaz kenarlık ve yazı */
  Outline = "Outline",
  /** Nötr ince kenarlık, gri yazı; üzerine gelince beyaza döner */
  Subtle = "Subtle",
  /** Gri kenarlık ve yazı; ikincil eylem */
  Muted = "Muted",
  /** Kenarlıksız beyaz metin bağlantısı */
  Text = "Text",
}

export enum ButtonSize {
  Small = "Small",
  Medium = "Medium",
  Large = "Large",
}

export enum TagVariant {
  /** Proje kategorisi: nötr ince kenarlık, gri yazı */
  Category = "Category",
  /** Proje durumu: dolgulu beyaz */
  Status = "Status",
  /** Teknoloji etiketi: gri kenarlık */
  Tech = "Tech",
}

export enum TagSize {
  Small = "Small",
  Medium = "Medium",
}

/**
 * Başlık tipografisi. Yalnızca yazı tipi, boyut, kalınlık, renk ve aralık taşır;
 * boşluk (mb-*) ve genişlik (max-w-*) çağrıldığı yerde className ile verilir.
 */
export enum HeadingVariant {
  /** Sayfa başlığı: proje dizini, proje detayı, 404 */
  PageTitle = "PageTitle",
  /** Kart ve alt bölüm başlığı */
  CardTitle = "CardTitle",
  /** Küçük alt başlık */
  Subtitle = "Subtitle",
  /** Akışkan boyutlu bölüm başlığı (boyut style ile gelir) */
  Display = "Display",
  /** Mono, cümle düzeninde üst başlık; renk ve boyut className ile */
  Eyebrow = "Eyebrow",
  /** Nokta matris (Doto) görünen başlık: Hero adı ve bölüm başlıkları; boyut style ile gelir */
  Scan = "Scan",
}

/** Metin tipografisi; HeadingVariant ile aynı kural geçerlidir. */
export enum TextVariant {
  /** Küçük gövde metni */
  Body = "Body",
  /** Büyük giriş metni */
  Lead = "Lead",
  /** Mono, cümle düzeninde etiket; renk ve boyut className ile */
  Label = "Label",
  /** Nötr ince kenarlıklı mono teknoloji rozeti */
  Badge = "Badge",
}
