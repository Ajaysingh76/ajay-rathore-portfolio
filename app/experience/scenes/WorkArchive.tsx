"use client";

import { chapters, type Chapter } from "@/content/chapters";
import { experienceLabels } from "@/content/experience";
import { ProjectPreview } from "@/app/fallback/ProjectPreview";
import { useInView } from "../scroll/useInView";

const ARCHIVE_PRIORITY: Record<string, number> = {
  "Playable build": 0,
  "UI prototype": 1,
  "Archive study": 2,
};

/** The interactive experience covers featured chapters; the archive keeps the rest readable and honest. */
export function WorkArchive() {
  const archivedChapters = chapters
    .filter((chapter) => !chapter.featured)
    .sort((a, b) => (ARCHIVE_PRIORITY[a.status] ?? 99) - (ARCHIVE_PRIORITY[b.status] ?? 99));

  return (
    <section className="experience-work" id="archive" aria-labelledby="archive-heading">
      <header className="experience-section-head archive-section-head">
        <div>
          <p className="experience-scene-kicker">{experienceLabels.archive.kicker} / {String(archivedChapters.length).padStart(2, "0")} builds</p>
          <h2 id="archive-heading">{experienceLabels.archive.heading}<span className="accent-dot">.</span></h2>
        </div>
        <p className="experience-section-summary">{experienceLabels.archive.summary}</p>
      </header>
      <div className="archive-index-note" aria-hidden="true">
        <span>01—{String(archivedChapters.length).padStart(2, "0")} / range studies</span>
        <span>source links stay open</span>
      </div>
      <div className="work-grid archive-grid">
        {archivedChapters.map((chapter, index) => <ArchiveCard chapter={chapter} index={index} key={chapter.slug} />)}
      </div>
    </section>
  );
}

function ArchiveCard({ chapter, index }: { chapter: Chapter; index: number }) {
  const { elementRef, isInView } = useInView<HTMLElement>();
  const isLead = index === 0;
  const previewVariant = chapter.slug === "tic-tac-toe" ? 1 : 0;
  const previewScreen = chapter.gallery[previewVariant] ?? chapter.gallery[0];
  const statusKey = chapter.status.toLowerCase().replace(/\s+/g, "-");

  return (
    <article
      className={`work-card archive-card archive-card-${statusKey} ${isLead ? "archive-card-primary" : "archive-card-secondary"} ${chapter.accent} ${isInView ? "is-revealed" : ""}`}
      ref={elementRef}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="archive-card-top">
        <span className="archive-card-index">0{index + 1}</span>
        <span className="archive-card-type">{chapter.status}</span>
        <span className="archive-card-year">{chapter.year}</span>
      </div>
      <div className="archive-card-main">
        <div className="archive-artifact" aria-label={`${chapter.title} interface preview`}>
          <span className="archive-artifact-label">{previewScreen?.label ?? "Interface study"}</span>
          <span className="archive-artifact-count">0{Math.min(previewVariant + 1, chapter.gallery.length)}/{String(chapter.gallery.length).padStart(2, "0")}</span>
          {previewScreen ? <ProjectPreview project={chapter} variant={previewVariant} /> : <span className="archive-artifact-empty">Proof in source</span>}
        </div>
        <div className="work-card-body archive-card-body">
          <p className="project-eyebrow">{chapter.eyebrow}</p>
          <h3>{chapter.title}</h3>
          <p className="work-description">{chapter.description}</p>
          <p className="archive-card-proof">{chapter.metric}</p>
          <div className="work-stack archive-card-stack" aria-label={`${chapter.title} stack`}>{chapter.stack.map((item) => <span key={item}>{item}</span>)}</div>
          <a className="text-link archive-card-link" href={chapter.url}>{chapter.sourceLabel} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}
