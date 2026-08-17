"use client";

import Image from "next/image";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { type Chapter, type ChapterStudyLayout, type ProjectImage } from "@/content/chapters";
import { profile } from "@/content/profile";
import { useInView } from "../scroll/useInView";
import { useSceneProgress } from "../scroll/useSceneProgress";

type FieldNotesSceneProps = {
  chapter: Chapter;
  position: number;
  displayIndex: string;
  total: number;
  isMotionReduced: boolean;
};

const COUNT_UP_MS = 1100;

const studyLayoutMeta: Record<ChapterStudyLayout, {
  label: string;
  prompt: string;
  note: string;
  mark: string;
}> = {
  scan: {
    label: "capture / detect / log",
    prompt: "follow the useful loop",
    note: "input → editable result → logged",
    mark: "15 sec loop",
  },
  tempo: {
    label: "start / sustain / remember",
    prompt: "hold the interval rhythm",
    note: "cue → timer → history",
    mark: "12 moves",
  },
  breath: {
    label: "arrive / practice / return",
    prompt: "let the pace soften",
    note: "choose → breathe → return",
    mark: "quiet mode",
  },
  recovery: {
    label: "browse / decide / recover",
    prompt: "keep context through failure",
    note: "cart → checkout → retry",
    mark: "state held",
  },
};

function getImages(chapter: Chapter): readonly Extract<ProjectImage, { kind: "image" }>[] {
  return chapter.gallery.filter((image): image is Extract<ProjectImage, { kind: "image" }> => image.kind === "image");
}

function ScreenPlate({
  image,
  index,
  active,
  onActivate,
  onHoverStart,
  onHoverEnd,
}: {
  image: Extract<ProjectImage, { kind: "image" }>;
  index: number;
  active: boolean;
  onActivate: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    onActivate();
  };

  return (
    <figure
      className={`field-study-screen ${active ? "is-active" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={active}
      aria-label={`${image.label} screen — focus sequence`}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      onClick={onActivate}
      onKeyDown={handleKeyDown}
    >
      <span className="field-screen-index">0{index + 1}</span>
      <Image
        src={image.src}
        alt={image.alt}
        width={720}
        height={720}
        loading="lazy"
        sizes="(max-width: 760px) 74vw, 330px"
      />
      <figcaption>{image.label}</figcaption>
    </figure>
  );
}

function NoteBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="field-note-block">
      <span>{label}</span>
      <p>{children}</p>
    </div>
  );
}

/** Counts the first integer in a metric string 0→target once active; before that (and for crawlers/no-JS) the full metric renders as-is. */
function CountUpMetric({ metric, active }: { metric: string; active: boolean }) {
  const match = metric.match(/\d+/);
  const target = match ? Number.parseInt(match[0], 10) : null;
  const [value, setValue] = useState<number | null>(null);

  useEffect(() => {
    if (!active || target === null) {
      return;
    }

    let frameId = 0;
    const startTime = performance.now();
    const advance = (now: number) => {
      const linearProgress = Math.min((now - startTime) / COUNT_UP_MS, 1);
      setValue(Math.round(target * (1 - (1 - linearProgress) ** 2)));
      if (linearProgress < 1) {
        frameId = window.requestAnimationFrame(advance);
      }
    };
    frameId = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, target]);

  if (target === null || value === null) {
    return <>{metric}</>;
  }

  return <>{metric.replace(String(target), String(value))}</>;
}

export function FieldNotesScene({ chapter, position, displayIndex, total, isMotionReduced }: FieldNotesSceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const screensRef = useRef<HTMLDivElement | null>(null);
  const scrollProgress = useSceneProgress(sectionRef);
  const { elementRef: revealRef, isInView } = useInView<HTMLElement>();
  const progress = isMotionReduced ? 1 : scrollProgress;
  const images = getImages(chapter);
  const study = chapter.study;
  const layout = study?.layout ?? "scan";
  const layoutMeta = studyLayoutMeta[layout];
  const notes = study?.notes ?? ["frame the problem", "shape the next state", "ship the useful part"];
  const headline = study?.headline ?? chapter.description;
  const loopLength = Math.max(images.length, notes.length, 1);
  const scrollActiveIndex = Math.min(loopLength - 1, Math.floor(progress * loopLength));
  const [hoveredScreenIndex, setHoveredScreenIndex] = useState<number | null>(null);
  const [selectedScreenIndex, setSelectedScreenIndex] = useState<number | null>(null);
  const previousScrollActiveIndex = useRef(scrollActiveIndex);
  useEffect(() => {
    if (previousScrollActiveIndex.current === scrollActiveIndex) {
      return;
    }

    previousScrollActiveIndex.current = scrollActiveIndex;
    setSelectedScreenIndex(null);
    setHoveredScreenIndex(null);
  }, [scrollActiveIndex]);
  const activeIndex = hoveredScreenIndex ?? selectedScreenIndex ?? scrollActiveIndex;
  /** A small bounded drift keeps the board alive without pinning it over the proof. */
  const boardOffset = isMotionReduced ? 0 : (progress - 0.5) * -16;
  const progressStyle = {
    "--field-study-progress": `${progress * 100}%`,
    "--field-board-offset": `${boardOffset}px`,
  } as CSSProperties;

  const handleScreenRailKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      return;
    }

    event.preventDefault();
    const rail = screensRef.current;
    if (!rail) {
      return;
    }

    const distance = Math.max(rail.clientWidth * 0.78, 240);
    const left = event.key === "Home" ? 0 : event.key === "End" ? rail.scrollWidth : event.key === "ArrowLeft" ? -distance : distance;
    rail.scrollTo({ left, behavior: isMotionReduced ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id={position === 0 ? "work" : undefined}
      className={`experience-scene field-study field-study-${chapter.accent} ${position === 0 ? "field-study-lead" : ""} ${isInView ? "is-in" : ""}`}
      data-scene={`field-study-${chapter.slug}`}
      style={progressStyle}
      aria-labelledby={`${chapter.slug}-heading`}
    >
      {position === 0 ? (
        <header className="field-work-heading">
          <p className="field-kicker"><span aria-hidden="true">00</span> selected work / {String(total).padStart(2, "0")} studies</p>
          <h2>{profile.sections.work.heading}<span className="accent-dot">.</span></h2>
          <p>{profile.sections.work.summary}</p>
        </header>
      ) : null}

      <div className="field-study-grid" ref={revealRef}>
        <aside className="field-study-rail" aria-label={`${chapter.title} study metadata`}>
          <span className="field-study-index">{displayIndex}</span>
          <span className="field-study-status">{chapter.status}</span>
          {chapter.year !== chapter.status ? <span className="field-study-year">{chapter.year}</span> : null}
          <div className="field-study-progress" aria-hidden="true"><span /></div>
        </aside>

        <div className="field-study-content">
          <div className="field-study-intro-stage">
            <header className="field-study-heading">
              <p className="field-kicker"><span aria-hidden="true">{displayIndex}</span> {chapter.eyebrow}</p>
              <h3 id={`${chapter.slug}-heading`}>{chapter.title}</h3>
              <p className="field-study-headline">{headline}</p>
              <p className="field-study-description">{chapter.description}</p>
            </header>

            <div className="field-study-artifact">
              <div className={`field-study-board field-study-layout-${layout}`}>
              <div className="field-study-board-head">
                <span>{layoutMeta.label} / {displayIndex}</span>
                <span>{layoutMeta.prompt}</span>
              </div>
              <div
                ref={screensRef}
                className="field-study-screens"
                role="group"
                tabIndex={0}
                aria-label={`${chapter.title} product sequence`}
                aria-describedby={`${chapter.slug}-screen-hint`}
                onKeyDown={handleScreenRailKeyDown}
              >
                {images.length > 0 ? images.map((image, index) => (
                  <ScreenPlate
                    key={image.src}
                    image={image}
                    index={index}
                    active={index === activeIndex}
                    onActivate={() => {
                      setSelectedScreenIndex(index);
                      setHoveredScreenIndex(index);
                    }}
                    onHoverStart={() => setHoveredScreenIndex(index)}
                    onHoverEnd={() => setHoveredScreenIndex(null)}
                  />
                )) : (
                  <div className="field-study-empty">Interface study available in the repository.</div>
                )}
              </div>
              <div className="field-study-board-note" aria-hidden="true">
                <span>{layoutMeta.note}</span>
                <strong>{layoutMeta.mark}</strong>
              </div>
              {study?.illustration ? (
                <Image
                  className={`field-study-illustration ${study.illustration.className}`}
                  src={study.illustration.src}
                  alt={study.illustration.alt}
                  width={900}
                  height={900}
                  loading="lazy"
                  sizes="(max-width: 760px) 42vw, 260px"
                />
              ) : null}
              <span className="field-study-line" aria-hidden="true"><i /></span>
              </div>
              <p className="field-study-screen-hint" id={`${chapter.slug}-screen-hint`}>Hover or click a screen · use ← → to move through the sequence.</p>
            </div>
          </div>

          <ol className="field-study-notes" aria-label={`${chapter.title} decisions`}>
            {notes.map((note, index) => (
              <li className={index === activeIndex ? "is-active" : ""} key={note}>
                <span>0{index + 1}</span>
                <strong>{note}</strong>
              </li>
            ))}
          </ol>

          <div className="field-study-proof">
            <NoteBlock label="Outcome">
              <CountUpMetric metric={chapter.metric} active={isInView || isMotionReduced} />
            </NoteBlock>
            <NoteBlock label="My role">{chapter.role}</NoteBlock>
            <a className="field-study-link" href={chapter.url}>{chapter.sourceLabel} <span aria-hidden="true">↗</span></a>
          </div>

          {chapter.proofPoints ? (
            <div className="field-study-proof-grid" aria-label={`${chapter.title} proof points`}>
              {chapter.proofPoints.map((point) => (
                <div className="field-study-proof-point" key={point.label}>
                  <span>{point.label}</span>
                  <strong>{point.value}</strong>
                  <small>{point.detail}</small>
                </div>
              ))}
            </div>
          ) : null}

          {chapter.architecture ? (
            <section className="field-study-architecture" aria-labelledby={`${chapter.slug}-architecture-heading`}>
              <div className="field-study-architecture-head">
                <div>
                  <p className="field-kicker"><span aria-hidden="true">↳</span> {chapter.architecture.kicker}</p>
                  <h4 id={`${chapter.slug}-architecture-heading`}>{chapter.architecture.title}</h4>
                </div>
                <p>{chapter.architecture.summary}</p>
              </div>
              <ol className="field-study-architecture-flow">
                {chapter.architecture.steps.map((step) => (
                  <li key={step.label}>
                    <span>{step.label}</span>
                    <strong>{step.detail}</strong>
                    <small>{step.layer}</small>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <details className="field-study-under-hood">
            <summary>Under the hood <span aria-hidden="true">↘</span></summary>
            {chapter.code ? <p className="field-study-compile">{chapter.code.compileStamp}</p> : null}
            <div className="field-study-details">
              <div className="field-study-detail-copy">
                <NoteBlock label="Problem">{chapter.challenge}</NoteBlock>
                <NoteBlock label="Constraints">{chapter.constraints}</NoteBlock>
                <NoteBlock label="Process">{chapter.process}</NoteBlock>
                <NoteBlock label="Decisions">{chapter.decisions}</NoteBlock>
                <NoteBlock label="Result">{chapter.result}</NoteBlock>
                <div className="field-study-stack"><span>Stack</span><p>{chapter.stack.join(" · ")}</p></div>
              </div>
              {chapter.code ? (
                <pre className="field-study-code"><code>{chapter.code.source}</code></pre>
              ) : null}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
