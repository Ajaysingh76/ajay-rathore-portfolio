"use client";

import { useRef, type PointerEvent } from "react";

/**
 * Magnetic hover: the element leans toward the pointer while hovered and
 * springs back to rest on leave. The lean is written to --magnet-x/--magnet-y
 * custom properties; pair with the `.is-magnetic` class, which owns the
 * transform. Touch pointers and reduced-motion visitors get no motion.
 */
export function useMagnetic<T extends HTMLElement>(strength = 7) {
  const ref = useRef<T | null>(null);

  const onPointerMove = (event: PointerEvent<T>) => {
    const element = ref.current;
    if (!element || event.pointerType === "touch") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const bounds = element.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
    element.style.setProperty("--magnet-x", `${offsetX * strength}px`);
    element.style.setProperty("--magnet-y", `${offsetY * strength}px`);
  };

  const onPointerLeave = () => {
    ref.current?.style.setProperty("--magnet-x", "0px");
    ref.current?.style.setProperty("--magnet-y", "0px");
  };

  return { ref, onPointerMove, onPointerLeave };
}
