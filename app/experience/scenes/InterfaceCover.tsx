"use client";

import Image from "next/image";
import { experienceLabels } from "@/content/experience";
import { profile } from "@/content/profile";
import { useMagnetic } from "../useMagnetic";

type InterfaceCoverProps = {
  isMotionReduced: boolean;
};

const coverScreens = [
  {
    src: "/project-media/nutraize-capture.jpeg",
    alt: "Nutraize capture screen showing a meal ready to scan",
    label: "capture",
    className: "is-capture",
  },
  {
    src: "/project-media/nutraize-detect.jpeg",
    alt: "Nutraize detection screen showing a meal's macros",
    label: "detect",
    className: "is-detect",
  },
  {
    src: "/project-media/nutraize-log.jpeg",
    alt: "Nutraize log screen showing a completed meal entry",
    label: "log",
    className: "is-log",
  },
] as const;

export function InterfaceCover({ isMotionReduced }: InterfaceCoverProps) {
  const {
    ref: primaryActionRef,
    onPointerMove: handlePrimaryPointerMove,
    onPointerLeave: handlePrimaryPointerLeave,
  } = useMagnetic<HTMLAnchorElement>(6);
  return (
    <section
      id="hook"
      className="experience-scene field-cover"
      data-scene="field-cover"
      aria-labelledby="hero-heading"
    >
      <div className="field-cover-grid">
        <div className="field-cover-copy">
          <p className="field-kicker"><span aria-hidden="true">01</span> {profile.hero.eyebrow}</p>
          <h1 id="hero-heading">
            {profile.hero.heading.before} <em>{profile.hero.heading.emphasis}</em>{profile.hero.heading.after}
          </h1>
          <p className="field-cover-intro">{profile.hero.intro}</p>
          <div className="field-cover-actions">
            <a
              className="field-action-primary is-magnetic"
              href={`mailto:${profile.email}`}
              ref={primaryActionRef}
              onPointerMove={handlePrimaryPointerMove}
              onPointerLeave={handlePrimaryPointerLeave}
            >
              {experienceLabels.hero.primaryAction} <span aria-hidden="true">↗</span>
            </a>
            <a className="field-action-secondary" href="#work">
              {experienceLabels.hero.secondaryAction} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="field-cover-proof">
            <span>Flagship build</span>
            <strong>Nutraize · Flutter · async scan → editable meal log</strong>
          </div>
        </div>

        <figure
          className={`field-cover-stage ${isMotionReduced ? "is-quiet" : ""}`}
          onPointerMove={(event) => {
            if (isMotionReduced || event.pointerType === "touch") return;
            const bounds = event.currentTarget.getBoundingClientRect();
            const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
            const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
            event.currentTarget.style.setProperty("--field-tilt-x", `${y * -1.4}deg`);
            event.currentTarget.style.setProperty("--field-tilt-y", `${x * 1.8}deg`);
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--field-tilt-x", "0deg");
            event.currentTarget.style.setProperty("--field-tilt-y", "0deg");
          }}
        >
          <div className="field-cover-stage-head">
            <span>Study / Nutraize</span>
            <span>capture <i>→</i> detect <i>→</i> log</span>
          </div>

          <div className="field-cover-screens" aria-label="Nutraize product sequence">
            {coverScreens.map((screen, index) => (
              <figure className={`field-cover-screen ${screen.className}`} key={screen.src}>
                <span className="field-screen-index">0{index + 1}</span>
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={720}
                  height={720}
                  sizes="(max-width: 760px) 28vw, 250px"
                  priority={index === 0}
                />
                <figcaption>{screen.label}</figcaption>
              </figure>
            ))}
          </div>

          <Image
            className="field-cover-ink field-cover-ink-flow"
            src="/project-media/field-notes/nutraize-flow.png"
            alt=""
            width={1200}
            height={800}
            sizes="(max-width: 760px) 92vw, 650px"
            priority
          />
          <Image
            className="field-cover-ink field-cover-ink-plate"
            src="/project-media/field-notes/nutraize-plate.png"
            alt=""
            width={900}
            height={600}
            sizes="(max-width: 760px) 40vw, 250px"
          />
          <span className="field-cover-registration registration-one" aria-hidden="true" />
          <span className="field-cover-registration registration-two" aria-hidden="true" />
          <figcaption className="field-cover-caption">
            <span>real screens / rough notes</span>
            <strong>the work starts before the code</strong>
          </figcaption>
        </figure>
      </div>
      <div className="field-cover-foot">
        <span>Scroll to follow the decisions</span>
        <span aria-hidden="true">↓</span>
      </div>
    </section>
  );
}
