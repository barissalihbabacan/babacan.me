/**
 * DESIGN.md ve RULES.md içerisindeki hareket, animasyon süreleri ve ivmelenme eğrileri.
 * prefers-reduced-motion kuralına tam uyum hedeflenmiştir.
 */
export enum MotionDuration {
  Instant = "0.01ms",
  Fast = "150ms",
  Standard = "300ms",
  Slow = "500ms",
  /** JS ölçümü hiç bitmezse (eski tarayıcı) gizlenen nokta yazının yine de görüneceği an */
  DotRevealFallback = "3s",
  /** Hero kaydırma göstergesinde bir noktanın sütunu baştan sona geçişi; 3 tur 5 saniyenin altında kalır */
  ScrollCue = "1.5s",
}

export enum MotionEasing {
  /** Sitenin tek ivmelenme eğrisi */
  OutExpo = "cubic-bezier(0.16, 1, 0.3, 1)",
}

export enum MotionTransform {
  None = "translateY(0)",
  ScrollRevealOffset = "translateY(8px)",
}
