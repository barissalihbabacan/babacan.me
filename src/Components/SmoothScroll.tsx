"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Fare tekerleğiyle kaydırmayı yumuşatır (Lenis). Sayfa yerel kaydırma konumunu kullanmaya devam eder;
 * IntersectionObserver ve kaydırmaya bağlı CSS etkilenmez. Hareketi azaltma açıkken hiç kurulmaz.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // İç kaydırıcılar (takvim, ekran görüntüleri) kendi yerel kaydırmasını korur; sayfa içi bağlantılar da yumuşak gider
    const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
