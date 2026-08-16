"use client";

import { useEffect, useState, type RefObject } from "react";
import { clampProgress } from "../ide/TypingEngine";

type SceneRef = {
  hotReload: RefObject<HTMLElement | null>;
};

const INITIAL_PROGRESS = 0;

/**
 * Reads the hot-reload scene's scroll progress only when the viewport changes
 * (scroll/resize), coalesced into one rAF frame — no idle layout reads.
 */
export function useExperienceProgress({ hotReload }: SceneRef) {
  const [progress, setProgress] = useState(INITIAL_PROGRESS);

  useEffect(() => {
    let frameId: number | null = null;
    let previousProgress = INITIAL_PROGRESS;

    const readProgress = () => {
      frameId = null;
      const nextProgress = getPinnedSceneProgress(hotReload.current);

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
  }, [hotReload]);

  return progress;
}

function getPinnedSceneProgress(scene: HTMLElement | null) {
  if (!scene) {
    return 0;
  }

  const travelDistance = Math.max(scene.offsetHeight - window.innerHeight, 1);
  return clampProgress(-scene.getBoundingClientRect().top / travelDistance);
}
