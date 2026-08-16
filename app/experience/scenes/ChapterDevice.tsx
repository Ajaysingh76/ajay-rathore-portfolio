"use client";

import Image from "next/image";
import { clampProgress } from "../ide/TypingEngine";
import type { Chapter, ProjectImage } from "@/content/chapters";

export type ChapterBeat = "compile" | "code" | "assemble" | "finale" | "metric";

type ChapterDeviceProps = {
  chapter: Chapter;
  beat: ChapterBeat;
  /** 0..1 within the assemble beat — drives the screenshot reveal wipe. */
  assembleProgress: number;
  /** 0..1 as the scene enters — slides the device in like an app switch. */
  entranceProgress: number;
  flowChildren: React.ReactNode;
};

type GalleryImage = Extract<ProjectImage, { kind: "image" }>;

function getGalleryImages(chapter: Chapter): readonly GalleryImage[] {
  return chapter.gallery.filter((screen): screen is GalleryImage => screen.kind === "image");
}

/**
 * The chapter device: one phone chassis whose screen assembles the app as the
 * visitor scrolls — compile stamp → skeleton → real screenshots (wipe reveal) →
 * the playable flow → the metric stamp.
 */
export function ChapterDevice({ chapter, beat, assembleProgress, entranceProgress, flowChildren }: ChapterDeviceProps) {
  const screens = getGalleryImages(chapter);
  const entranceOffset = (1 - clampProgress(entranceProgress)) * 48;
  const showFlow = beat === "finale" || beat === "metric";

  return (
    <div className="device-column chapter-device-column" aria-label={`${chapter.title} app preview`}>
      <div className="device-column-label">
        <span>{chapter.index}</span>
        <span>{chapter.title} / preview</span>
      </div>
      <div
        className="device-frame chapter-device"
        style={{ transform: `translateX(${entranceOffset}px)`, opacity: clampProgress(entranceProgress * 1.4) }}
      >
        <div className="device-speaker" aria-hidden="true" />
        <div className={`chapter-device-screen is-${beat}`}>
          {beat === "compile" && chapter.code ? (
            <div className="chapter-compiling">
              <span className="chapter-compiling-stamp">{chapter.code.compileStamp}</span>
              <b className="ide-caret" aria-hidden="true">▋</b>
            </div>
          ) : null}

          {beat === "code" ? (
            <div className="chapter-skeleton" aria-hidden="true">
              <span className="chapter-skeleton-block is-bar" />
              <span className="chapter-skeleton-block is-media" />
              <span className="chapter-skeleton-block is-row" />
              <span className="chapter-skeleton-block is-row is-short" />
              <span className="chapter-skeleton-block is-button" />
            </div>
          ) : null}

          {beat === "assemble" ? (
            <div className="chapter-screens">
              {screens.map((screen, index) => {
                const reveal = clampProgress(assembleProgress * screens.length - index);
                return (
                  <Image
                    key={screen.src}
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    sizes="(max-width: 760px) 88vw, 340px"
                    className="chapter-screen-shot"
                    style={{ clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`, opacity: reveal > 0 ? 1 : 0 }}
                  />
                );
              })}
            </div>
          ) : null}

          {showFlow ? (
            <div className="chapter-device-flow">
              {flowChildren}
              {beat === "metric" ? (
                <div className="chapter-metric-stamp" role="status">
                  <span>✓</span> {chapter.metric}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="device-home-indicator" aria-hidden="true" />
      </div>
      <p className="device-caption">{chapter.outcome}</p>
    </div>
  );
}
