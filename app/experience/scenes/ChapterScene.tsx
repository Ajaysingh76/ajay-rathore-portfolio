"use client";

import { useRef } from "react";
import { type Chapter } from "@/content/chapters";
import { experienceLabels } from "@/content/experience";
import { profile } from "@/content/profile";
import { IdePanel } from "../ide/IdePanel";
import { applyEdits, clampProgress, getEditIndex } from "../ide/TypingEngine";
import { useSceneProgress } from "../scroll/useSceneProgress";
import { ChapterDevice, type ChapterBeat } from "./ChapterDevice";
import { FoodieFlow } from "./FoodieFlow";
import { NutraizeFlow } from "./NutraizeFlow";
import { WorkoutFlow } from "./WorkoutFlow";
import { YogaFlow } from "./YogaFlow";

/** Every featured chapter ships a playable slice of its real loop. */
const chapterFlows = {
  nutraize: NutraizeFlow,
  "7-min-workout": WorkoutFlow,
  yoga: YogaFlow,
  "foodie-flow": FoodieFlow,
} as const;

/** Scroll windows for the five-beat chapter grammar. */
const BEAT_END = { compile: 0.08, code: 0.48, assemble: 0.72, finale: 0.94 } as const;
/** Within the code beat, typing takes the first share; edits own the rest. */
const TYPE_SHARE = 0.7;

type ChapterSceneProps = {
  chapter: Chapter;
  position: number;
  total: number;
  isMotionReduced: boolean;
};

/** Pulls the tab file name from the snippet's first-line path comment (e.g. `// nutraize/lib/food_scanner.dart`). */
function getFileName(source: string) {
  const firstLine = source.split("\n")[0] ?? "";
  const pathComment = firstLine.match(/^\/\/\s*(\S+)/);
  return pathComment?.[1].split("/").pop() ?? "main.dart";
}

export function ChapterScene({ chapter, position, total, isMotionReduced }: ChapterSceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgress = useSceneProgress(sectionRef);
  const progress = isMotionReduced ? 1 : scrollProgress;

  const code = chapter.code;
  if (!code) {
    return null;
  }

  const Flow = chapterFlows[chapter.slug as keyof typeof chapterFlows];
  const fileName = getFileName(code.source);

  const beat: ChapterBeat = progress >= BEAT_END.finale
    ? "metric"
    : progress >= BEAT_END.assemble
      ? "finale"
      : progress >= BEAT_END.code
        ? "assemble"
        : progress >= BEAT_END.compile
          ? "code"
          : "compile";

  const codePhase = clampProgress((progress - BEAT_END.compile) / (BEAT_END.code - BEAT_END.compile));
  const codeProgress = clampProgress(codePhase / TYPE_SHARE);
  const editIndex = getEditIndex(codePhase, code.edits.length, TYPE_SHARE);
  const activeEdit = editIndex >= 0 ? code.edits[editIndex] : undefined;
  const isReloading = beat === "code" && editIndex >= 0;

  const assembleProgress = clampProgress((progress - BEAT_END.code) / (BEAT_END.assemble - BEAT_END.code));
  const entranceProgress = clampProgress(progress / BEAT_END.compile);

  const status = beat === "compile"
    ? experienceLabels.chapter.statusCompiling
    : isReloading
      ? experienceLabels.hotReload.statusReloading
      : beat === "code"
        ? `typing ${fileName}`
        : experienceLabels.hotReload.statusLive;

  const isMetricVisible = beat === "metric";
  const isFirst = position === 0;

  return (
    <section
      ref={sectionRef}
      id={isFirst ? "work" : undefined}
      className="experience-scene experience-chapter"
      data-scene={`chapter-${chapter.slug}`}
      aria-labelledby={`${chapter.slug}-heading`}
    >
      <div className="experience-sticky-shell">
        {isFirst ? (
          <header className="experience-section-head chapter-section-head">
            <p className="experience-scene-kicker">{experienceLabels.work.kicker} / {String(total).padStart(2, "0")} builds</p>
            <h2>{profile.sections.work.heading}<span className="accent-dot">.</span></h2>
            <p className="experience-section-summary">{profile.sections.work.summary}</p>
          </header>
        ) : null}

        <div className="chapter-heading">
          <p className="experience-scene-kicker">{chapter.eyebrow} · {chapter.year}</p>
          <h3 id={`${chapter.slug}-heading`}>{chapter.title}</h3>
          <p className="chapter-heading-copy">{chapter.description}</p>
        </div>

        <div className="experience-split-screen">
          <IdePanel
            source={applyEdits(code.source, code.edits, editIndex)}
            progress={codeProgress}
            activeEdit={activeEdit}
            isReloading={isReloading}
            fileName={fileName}
            language={chapter.eyebrow.split(" · ")[0] ?? "Code"}
            status={status}
          />
          <ChapterDevice
            chapter={chapter}
            beat={beat}
            assembleProgress={assembleProgress}
            entranceProgress={entranceProgress}
            flowChildren={Flow ? <Flow /> : null}
          />
        </div>

        <div className="chapter-verdict-rail">
          <p className={`chapter-verdict ${isMetricVisible ? "is-visible" : ""}`}>
            <span>✓ {chapter.status}</span> {chapter.metric} · {chapter.year}
          </p>
          {beat === "finale" || beat === "metric" ? (
            <p className="chapter-try-hint">{experienceLabels.chapter.tryHint}</p>
          ) : null}
          <a className="text-link" href={chapter.url}>{chapter.sourceLabel} <span aria-hidden="true">↗</span></a>
          <details className="chapter-notes">
            <summary>Read case notes <span aria-hidden="true">↘</span></summary>
            <dl className="chapter-notes-grid">
              <div><dt>Role</dt><dd>{chapter.role}</dd></div>
              <div><dt>Problem</dt><dd>{chapter.challenge}</dd></div>
              <div><dt>Constraints</dt><dd>{chapter.constraints}</dd></div>
              <div><dt>Process</dt><dd>{chapter.process}</dd></div>
              <div><dt>Decisions</dt><dd>{chapter.decisions}</dd></div>
              <div><dt>Outcome</dt><dd>{chapter.result}</dd></div>
            </dl>
          </details>
        </div>
      </div>
    </section>
  );
}
