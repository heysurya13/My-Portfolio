"use client";

import { useRef } from "react";
import { gsap } from "gsap";

/**
 * Attach to any element ref to get a magnetic hover pull effect.
 * Usage: const ref = useMagnetic<HTMLButtonElement>(); <button ref={ref}>
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T | null>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, { x: relX * strength, y: relY * strength, duration: 0.3 });
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: "elastic.out(1, 0.4)" });
  };

  return { ref, onMouseMove, onMouseLeave };
}
