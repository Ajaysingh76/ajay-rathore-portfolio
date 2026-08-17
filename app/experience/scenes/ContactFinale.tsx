"use client";

import { experienceLabels } from "@/content/experience";
import { profile } from "@/content/profile";
import { useInView } from "../scroll/useInView";
import { useMagnetic } from "../useMagnetic";

export function ContactFinale() {
  const { elementRef, isInView } = useInView<HTMLElement>();
  const {
    ref: contactButtonRef,
    onPointerMove: handleContactPointerMove,
    onPointerLeave: handleContactPointerLeave,
  } = useMagnetic<HTMLAnchorElement>(8);
  const { contact } = experienceLabels;

  return (
    <section className={`experience-contact ${isInView ? "is-revealed" : ""}`} id="contact" aria-labelledby="contact-heading" ref={elementRef}>
      <div className="contact-field-note">
        <span>{contact.noteLabel}</span>
        <p>{contact.readyLine}</p>
        <i aria-hidden="true">↗</i>
      </div>
      <h2 id="contact-heading">{profile.sections.contact.headingBefore}<br /><em>{profile.sections.contact.headingEmphasis}</em></h2>
      <a
        className="experience-contact-button is-magnetic"
        href={`mailto:${profile.email}`}
        aria-label={`Email Ajay at ${profile.email}`}
        ref={contactButtonRef}
        onPointerMove={handleContactPointerMove}
        onPointerLeave={handleContactPointerLeave}
      >
        <span className="experience-contact-button-label">Email Ajay</span>
        <span className="experience-contact-button-address">{profile.email}</span>
        <span className="experience-contact-button-arrow" aria-hidden="true">↗</span>
      </a>
      <div className="contact-links">
        <a href={profile.links.linkedIn}>LinkedIn <span aria-hidden="true">↗</span></a>
        <a href={profile.links.github}>GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
