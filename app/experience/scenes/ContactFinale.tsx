"use client";

import { experienceLabels } from "@/content/experience";
import { profile } from "@/content/profile";
import { getTypedSource } from "../ide/TypingEngine";
import { useAutoTypeProgress } from "../scroll/useAutoTypeProgress";
import { useInView } from "../scroll/useInView";

const COMMAND_TYPING_MS = 1400;

export function ContactFinale() {
  const { elementRef, isInView } = useInView<HTMLElement>();
  const typingProgress = useAutoTypeProgress(COMMAND_TYPING_MS, isInView);
  const { contact } = experienceLabels;

  return (
    <section className={`experience-contact ${isInView ? "is-revealed" : ""}`} id="contact" aria-labelledby="contact-heading" ref={elementRef}>
      <span className="sr-only">{contact.command}</span>
      <div className="contact-terminal" aria-hidden="true">
        <div className="ide-chrome">
          <div className="ide-window-controls"><span /><span /><span /></div>
          <b>terminal</b>
        </div>
        <p><span className="experience-prompt">$</span> {getTypedSource(contact.command, typingProgress)}{typingProgress < 1 ? <b className="ide-caret">▋</b> : null}</p>
        <p className={`contact-ready ${typingProgress >= 1 ? "is-settled" : ""}`}><span>✓</span> {contact.readyLine}</p>
      </div>
      <h2 id="contact-heading">{profile.sections.contact.headingBefore}<br /><em>{profile.sections.contact.headingEmphasis}</em></h2>
      <a className="experience-contact-button" href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a>
      <div className="contact-links">
        <a href={profile.links.linkedIn}>LinkedIn <span aria-hidden="true">↗</span></a>
        <a href={profile.links.github}>GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
