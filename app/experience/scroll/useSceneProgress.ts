"use client";

import { useEffect, useState, type RefObject } from "react";
import { clampProgress } from "../ide/TypingEngine";

const INITIAL_PROGRESS = 0;

/**
 * Generic single-scene scroll progress hook.
 * Returns 0..1 representing how far the visitor has scrolled through
 * a tall sticky-pinned section: 0 when the section top hits the viewport
 * top, 1 when its bottom reaches the viewport bottom.
 * rAF-coalesced, passive listeners — no idle layout reads.
 */
export function useSceneProgress(sceneRef: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(INITIAL_PROGRESS);

  useEffect(() => {
    let frameId: number | null = null;
    let previousProgress = INITIAL_PROGRESS;

    const readProgress = () => {
      frameId = null;
      const nextProgress = getPinnedSceneProgress(sceneRef.current);

      if (nextProgress !== previousProgress) {
        previousProgress = nextProgress;
        setProgress(nextProgress);
      }
    };

    const scheduleRead = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(readProgress);
      }
    };

    scheduleRead();
    window.addEventListener("scroll", scheduleRead, { passive: true });
    window.addEventListener("resize", scheduleRead, { passive: true });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleRead);
      window.removeEventListener("resize", scheduleRead);
    };
  }, [sceneRef]);

  return progress;
}

function getPinnedSceneProgress(scene: HTMLElement | null) {
  if (!scene) {
    return 0;
  }

  const travelDistance = Math.max(scene.offsetHeight - window.innerHeight, 1);
  return clampProgress(-scene.getBoundingClientRect().top / travelDistance);
}
