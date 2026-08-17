"use client";

import { experienceLabels } from "@/content/experience";
import { experience, profile, type Experience } from "@/content/profile";
import { useInView } from "../scroll/useInView";
import { ExperienceAtlas } from "./ExperienceAtlas";

export function Timeline() {
  const { elementRef, isInView } = useInView<HTMLElement>();
  const [current, ...history] = experience;

  return (
    <section className={`experience-timeline experience-ledger-section ${isInView ? "is-revealed" : ""}`} id="experience" aria-labelledby="timeline-heading" ref={elementRef}>
      <header className="experience-section-head experience-ledger-head">
        <div>
          <p className="experience-scene-kicker">{experienceLabels.timeline.kicker}</p>
          <h2 id="timeline-heading">{profile.sections.experience.heading}<span className="accent-dot">.</span></h2>
        </div>
        <p className="experience-section-summary">{profile.sections.experience.summary}</p>
      </header>

      {current ? <CurrentRole item={current} /> : null}

      <div className="experience-history-heading">
        <span>Earlier surfaces</span>
        <span>{String(history.length).padStart(2, "0")} surfaces / kept in context</span>
      </div>
      <ol className="experience-history" aria-label="Earlier software work">
        {history.map((item, index) => (
          <HistoryItem item={item} index={index} key={`${item.company}-${item.role}`} />
        ))}
      </ol>
    </section>
  );
}

function CurrentRole({ item }: { item: Experience }) {
  return (
    <article className="experience-current">
      <div className="experience-current-rail" aria-hidden="true">
        <span>01</span>
        <i />
        <span>NOW</span>
      </div>
      <div className="experience-current-body">
        <div className="experience-current-meta">
          <span>Current role</span>
          <span>{item.period}</span>
        </div>
        <p className="experience-current-company">{item.company}</p>
        <h3>{item.product ?? item.role}</h3>
        <p className="experience-current-role">{item.role}{item.context ? ` · ${item.context}` : ""}</p>
        <p className="experience-current-description">{item.description}</p>
        {item.focus?.length ? (
          <div className="experience-current-focus">
            <span>Product vocabulary</span>
            <ul>
              {item.focus.map((focus) => <li key={focus}>{focus}</li>)}
            </ul>
          </div>
        ) : null}
        <p className="experience-current-disclosure">Public view / no production UI, internal URLs, or customer data.</p>
        <div className="work-stack experience-current-stack" aria-label={`${item.company} ${profile.sections.experience.technologiesLabel}`}>
          {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </div>
      <div className="experience-current-art">
        <ExperienceAtlas item={item} />
        <span className="experience-art-caption">Public-safe reconstruction / product surface withheld</span>
      </div>
    </article>
  );
}

function HistoryItem({ item, index }: { item: Experience; index: number }) {
  return (
    <li className="experience-history-item" style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="experience-history-body">
        <div className="experience-history-mark">
          <span className="experience-history-period">{item.period}</span>
          <span className="experience-history-index">{String(index + 2).padStart(2, "0")}</span>
        </div>
        <p className="experience-history-role">{item.role}{item.context ? ` · ${item.context}` : ` · ${item.company}`}</p>
        <h3>{item.product ?? item.company}</h3>
        <p className="experience-history-description">{item.description}</p>
        <ExperienceAtlas item={item} compact />
        <div className="work-stack experience-history-stack" aria-label={`${item.company} ${profile.sections.experience.technologiesLabel}`}>
          {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </div>
    </li>
  );
}
