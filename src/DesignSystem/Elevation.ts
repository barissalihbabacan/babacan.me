/**
 * DESIGN.md içerisindeki tonlama katmanları (tonal layering), gölgeler ve katman hiyerarşisi (z-index).
 */

export enum ElevationLayer {
  Base = "#000000",
  Surface = "#0A0A0A",
  Container = "#111111",
  Raised = "#202020",
  OverlayGlass = "rgba(10, 10, 10, 0.50)",
}

export enum BoxShadow {
  None = "none",
}

export enum BackdropBlur {
  None = "blur(0px)",
  Medium = "blur(12px)",
}

export enum ZIndex {
  Content = "10",
  StickyHeader = "40",
  ModalBackdrop = "50",
  ModalPanel = "60",
}
