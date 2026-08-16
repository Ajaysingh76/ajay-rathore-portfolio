"use client";

import Image from "next/image";
import { chapters, type Chapter } from "@/content/chapters";
import { experienceLabels } from "@/content/experience";
import { useInView } from "../scroll/useInView";

const IMAGE_DIMENSION = 1200;

/** The interactive experience covers featured chapters; the archive keeps the rest readable and honest. */
export function WorkArchive() {
  const archivedChapters = chapters.filter((chapter) => !chapter.featured);

  return (
    <section className="experience-work" id="archive" aria-labelledby="archive-heading">
      <header className="experience-section-head">
        <p className="experience-scene-kicker">{experienceLabels.archive.kicker} / {String(archivedChapters.length).padStart(2, "0")} builds</p>
        <h2 id="archive-heading">{experienceLabels.archive.heading}<span className="accent-dot">.</span></h2>
        <p className="experience-section-summary">{experienceLabels.archive.summary}</p>
      </header>
      <div className="work-grid">
        {archivedChapters.map((chapter, index) => <ArchiveCard chapter={chapter} index={index} key={chapter.slug} />)}
      </div>
    </section>
  );
}

function ArchiveCard({ chapter, index }: { chapter: Chapter; index: number }) {
  const { elementRef, isInView } = useInView<HTMLElement>();
  const firstScreen = chapter.gallery.find((screen) => screen.kind === "image");

  return (
    <article
      className={`work-card ${chapter.accent} ${isInView ? "is-revealed" : ""}`}
      ref={elementRef}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      {firstScreen?.kind === "image" ? (
        <div className="work-card-shot">
          <Image
            src={firstScreen.src}
            alt={firstScreen.alt}
            width={IMAGE_DIMENSION}
            height={IMAGE_DIMENSION}
            loading="lazy"
            sizes="(max-width: 620px) 92vw, (max-width: 1100px) 44vw, 300px"
          />
        </div>
      ) : null}
      <div className="work-card-body">
        <p className="project-eyebrow">{chapter.eyebrow} · {chapter.year}</p>
        <h3>{chapter.title}</h3>
        <p className="work-description">{chapter.description}</p>
        <p className="work-metric"><span>✓ {chapter.status}</span> {chapter.metric}</p>
        <div className="work-stack" aria-label={`${chapter.title} stack`}>{chapter.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <a className="text-link" href={chapter.url}>{chapter.sourceLabel} <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}
