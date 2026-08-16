"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One-shot IntersectionObserver: flips to true the first time the element
 * enters the viewport, so content sections animate in as the visitor reaches
 * them instead of sitting static.
 */
export function useInView<T extends Element>(rootMargin = "0px 0px -12% 0px") {
  const elementRef = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || isInView) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, { rootMargin });

    observer.observe(element);
    return () => observer.disconnect();
  }, [isInView, rootMargin]);

  return { elementRef, isInView } as const;
}
