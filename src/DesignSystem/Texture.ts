/**
 * Point cloud dilinin doku tokenları.
 * Maske yalnızca saydamlığa bakar; renk değerleri burada yalnızca maske şekli içindir.
 */
export enum Texture {
  /** Sayfa zeminindeki soluk nokta ızgarası */
  DotField = "radial-gradient(circle, rgba(255, 255, 255, 0.07) 1px, transparent 1.5px)",
}

/** Doku ızgara aralıkları */
export enum TexturePitch {
  DotField = "24px",
}
