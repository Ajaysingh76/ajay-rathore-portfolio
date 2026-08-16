"use client";

import { experienceLabels } from "@/content/experience";
import { experience, profile } from "@/content/profile";
import { useInView } from "../scroll/useInView";

export function Timeline() {
  const { elementRef, isInView } = useInView<HTMLElement>();

  return (
    <section className={`experience-timeline ${isInView ? "is-revealed" : ""}`} id="experience" aria-labelledby="timeline-heading" ref={elementRef}>
      <header className="experience-section-head">
        <p className="experience-scene-kicker">{experienceLabels.timeline.kicker}</p>
        <h2 id="timeline-heading">{profile.sections.experience.heading}<span className="accent-dot">.</span></h2>
      </header>
      <ol className="timeline-list">
        {experience.map((item, index) => (
          <li className="timeline-item" style={{ transitionDelay: `${index * 80}ms` }} key={`${item.company}-${item.role}`}>
            <span className="timeline-period">{item.period}</span>
            <div className="timeline-body">
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <p className="timeline-description">{item.description}</p>
              <div className="work-stack" aria-label={`${item.company} technologies`}>
                {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
