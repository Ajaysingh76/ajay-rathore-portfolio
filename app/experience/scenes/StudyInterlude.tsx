"use client";

import { type Chapter } from "@/content/chapters";

type StudyInterludeProps = {
  /** The study the visitor just finished. */
  from: Chapter;
  /** The study they are about to enter. */
  to: Chapter;
  /** The displayed position within the featured sequence, not the archive index. */
  toIndex: string;
};

/**
 * Full-bleed marquee spread between studies — the pacing beat that keeps the
 * scroll feeling like an edited reel instead of stacked case studies.
 * Decorative by design; the real "next" cue is the next study's own heading.
 */
export function StudyInterlude({ from, to, toIndex }: StudyInterludeProps) {
  const reel = [from.title, ...from.stack, from.status, from.metric];
  const items = [...reel, ...reel];

  return (
    <section className="study-interlude" data-scene="study-interlude" aria-hidden="true">
      <p className="interlude-next">
        <span>next study</span>
        <strong>{toIndex} — {to.title}</strong>
        <i>↓</i>
      </p>
      <div className="interlude-marquee">
        <div className="interlude-track">
          {items.map((item, index) => (
            <span key={`${item}-${index}`}>{item}<i aria-hidden="true">✳</i></span>
          ))}
        </div>
      </div>
    </section>
  );
}
