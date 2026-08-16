"use client";

import { useEffect, useState } from "react";
import { clampProgress } from "../ide/TypingEngine";

const FRAME_MS = 1000 / 60;

/**
 * Types the opening source on arrival instead of taxing scroll: progress runs
 * 0 → 1 over `durationMs` with an ease-out cadence, so the first frame is
 * alive within seconds and the visitor is free to scroll whenever they like.
 */
export function useAutoTypeProgress(durationMs: number, isEnabled = true) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = 0;
    let elapsedFrames = 0;
    const totalFrames = Math.max(Math.round(durationMs / FRAME_MS), 1);

    const finish = () => {
      frameId = 0;
      setProgress(1);
    };

    if (!isEnabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frameId = window.requestAnimationFrame(finish);
      return () => window.cancelAnimationFrame(frameId);
    }

    const advance = () => {
      elapsedFrames += 1;
      setProgress(easeOutProgress(elapsedFrames / totalFrames));
      if (elapsedFrames < totalFrames) {
        frameId = window.requestAnimationFrame(advance);
      }
    };

    frameId = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(frameId);
  }, [durationMs, isEnabled]);

  return progress;
}

function easeOutProgress(linearProgress: number) {
  return clampProgress(1 - (1 - linearProgress) ** 2.2);
}
