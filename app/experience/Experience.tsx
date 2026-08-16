"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { chapters } from "@/content/chapters";
import { experienceLabels } from "@/content/experience";
import { profile, profileJsonLd } from "@/content/profile";
import { ChapterScene } from "./scenes/ChapterScene";
import { ContactFinale } from "./scenes/ContactFinale";
import { HotReload } from "./scenes/HotReload";
import { Hook } from "./scenes/Hook";
import { SkillsTicker } from "./scenes/SkillsTicker";
import { Timeline } from "./scenes/Timeline";
import { WorkArchive } from "./scenes/WorkArchive";
import { useExperienceProgress } from "./scroll/useExperienceProgress";

export function Experience() {
  const hotReloadRef = useRef<HTMLElement | null>(null);
  const hotReloadProgress = useExperienceProgress({ hotReload: hotReloadRef });
  const [isMotionReduced, setIsMotionReduced] = useState(false);
  const [scrollFraction, setScrollFraction] = useState(0);
  const featuredChapters = chapters.filter((chapter) => chapter.featured && chapter.code);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setIsMotionReduced(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    let frameId: number | null = null;
    const readScrollFraction = () => {
      frameId = null;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollFraction(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0);
    };
    const scheduleRead = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(readScrollFraction);
      }
    };
    scheduleRead();
    window.addEventListener("scroll", scheduleRead, { passive: true });
    window.addEventListener("resize", scheduleRead, { passive: true });
    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleRead);
      window.removeEventListener("resize", scheduleRead);
    };
  }, []);

  return (
    <main className="experience-page">
      <a className="experience-skip-link" href="#work">{experienceLabels.skipLink} <span aria-hidden="true">↓</span></a>
      <div className="experience-progress-track" aria-hidden="true"><span style={{ transform: `scaleX(${scrollFraction})` }} /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }} />

      <header className="experience-header">
        <a className="experience-wordmark" href="#hook" aria-label="AR. — Ajay Singh Rathore home">AR<span>.</span></a>
        <nav className="experience-nav" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="experience-mobile-work" href="#work">Work <span aria-hidden="true">↓</span></a>
        <span className="experience-header-status"><i /> {experienceLabels.statusLabel}</span>
        <a className="experience-header-contact" href={`mailto:${profile.email}`}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </header>

      <Hook isMotionReduced={isMotionReduced} />
      <HotReload progress={hotReloadProgress} sectionRef={hotReloadRef} isMotionReduced={isMotionReduced} />
      {featuredChapters.map((chapter, position) => (
        <Fragment key={chapter.slug}>
          <ChapterScene chapter={chapter} position={position} total={featuredChapters.length} isMotionReduced={isMotionReduced} />
          {position < featuredChapters.length - 1 ? <SkillsTicker /> : null}
        </Fragment>
      ))}
      <WorkArchive />
      <Timeline />
      <ContactFinale />

      <footer className="experience-footer">
        <span>{profile.footer.copyright}</span>
        <span>{profile.footer.descriptor}</span>
        <div>
          <Link href="/?static=1">{experienceLabels.footer.staticLink}</Link>
          <a href={profile.links.linkedIn}>LinkedIn <span aria-hidden="true">↗</span></a>
          <a href={profile.links.github}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </main>
  );
}
