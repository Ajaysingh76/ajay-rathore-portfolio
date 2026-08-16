import Image from "next/image";
import { chapters } from "@/content/chapters";
import { experienceLabels } from "@/content/experience";
import {
  experience,
  principles,
  profile,
  profileJsonLd,
  skills,
} from "@/content/profile";
import { ProjectPreview } from "./ProjectPreview";

const IMAGE_DIMENSION = 1200;

export function FallbackSite() {
  const marqueeItems = [...profile.marquee, ...profile.marquee.slice(0, 2)];

  return (
    <main>
      <div className="boot-screen" aria-hidden="true">
        <div className="boot-inner">
          <div className="boot-mark">{profile.shortName}<span>✳</span></div>
          <div className="boot-line"><span /></div>
          <p>software engineering / mobile &amp; web</p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <nav className="site-nav" aria-label="Primary navigation" data-reveal="nav">
        <a className="wordmark" href="#top" aria-label="AR. — Ajay Singh Rathore home">
          {profile.shortName}<span className="wordmark-dot">.</span>
        </a>
        <div className="nav-links">
          {profile.navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </div>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero" id="top" aria-labelledby="hero-heading">
        <div className="hero-copy" data-reveal="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> {profile.hero.eyebrow}</p>
          <h1 id="hero-heading">
            {profile.hero.heading.before} <em>{profile.hero.heading.emphasis}</em>{profile.hero.heading.after}
          </h1>
          <p className="hero-intro">{profile.hero.intro}</p>
          <div className="hero-actions">
            <a className="button button-dark" href={`mailto:${profile.email}`}>
              {profile.hero.primaryAction} <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#work">
              {profile.hero.secondaryAction} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-meta-row" aria-label="Availability and focus">
            <span>{profile.hero.focus}</span>
            <span>{profile.hero.availability}</span>
            <span>↗ {profile.hero.year}</span>
          </div>
          <div className="hero-scroll-cue" aria-hidden="true">
            <span>{profile.hero.scrollCue}</span><i>↓</i>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract artwork made of layered shapes" role="img" data-reveal="hero-art">
          <div className="hero-art-label">{profile.artwork.label}<br />/ {chapters.length.toString().padStart(2, "0")}</div>
          <div className="hero-art-status"><span className="status-pulse" /> <span>{profile.artwork.status}</span><b>01</b></div>
          <div className="hero-code" aria-hidden="true">
            <span><i>const</i> ajay = {`{`}</span>
            <span>&nbsp;&nbsp;role: <em>&quot;{profile.artwork.codeRole}&quot;</em>,</span>
            <span>&nbsp;&nbsp;focus: [{profile.artwork.codeFocus.map((item) => <em key={item}>&quot;{item}&quot;, </em>)}]</span>
            <span>&nbsp;&nbsp;ships: <strong>true</strong></span>
            <span>{`}`}</span>
          </div>
          <div className="hero-ring hero-ring-one" /><div className="hero-ring hero-ring-two" /><div className="hero-slab" /><div className="hero-star">✳</div>
          <div className="hero-art-caption">{profile.artwork.caption.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</div>
        </div>
      </section>

      <section className="marquee" aria-label="Areas of practice" data-reveal="marquee">
        <div className="marquee-track">
          {marqueeItems.map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}
          {marqueeItems.slice(0, 3).map((item, index) => <b key={`marker-${item}-${index}`}>✳</b>)}
        </div>
      </section>

      <section className="work-section section-shell" id="work" aria-labelledby="work-heading">
        <div className="section-heading" data-reveal="section-heading">
          <p className="eyebrow">{profile.sections.work.eyebrow} / {chapters.length.toString().padStart(2, "0")} builds</p>
          <h2 id="work-heading">{profile.sections.work.heading}<span className="accent-dot">.</span></h2>
          <p className="section-summary">{profile.sections.work.summary}</p>
        </div>

        <div className="work-view">
          <div className="project-list">
            {chapters.map((project) => (
              <details className={`project-card ${project.accent}`} key={project.title} data-reveal="project-card" id={project.slug}>
                <summary>
                  <div className="project-visual" aria-hidden="true">
                    <span className="project-index">{project.index}</span>
                    <ProjectPreview project={project} />
                    <span className="visual-hover-label">{profile.sections.work.openCase} <b>↘</b></span>
                  </div>
                  <div className="project-meta">
                    <p className="project-eyebrow">{project.eyebrow}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <p className="project-outcome">{project.outcome}</p>
                    <span className="project-toggle">{profile.sections.work.readFullCase} <span aria-hidden="true">↘</span></span>
                  </div>
                  <span className="project-year">{project.year}</span>
                </summary>

                <div className="project-detail">
                  <div className={`project-detail-visual ${project.accent}`} aria-hidden="true">
                    <span className="detail-visual-kicker">Case / {project.index}</span>
                    <ProjectPreview project={project} />
                    <span className="detail-visual-caption">{project.metric}</span>
                  </div>
                  <div className="project-detail-body">
                    <div className="project-detail-intro"><span className="case-label">The brief</span><p>{project.outcome}</p></div>
                    <div className="project-note-grid">
                      <div><strong>Problem</strong><p>{project.challenge}</p></div>
                      <div><strong>Constraints</strong><p>{project.constraints}</p></div>
                      <div><strong>Process</strong><p>{project.process}</p></div>
                      <div><strong>Key decisions</strong><p>{project.decisions}</p></div>
                    </div>
                    <div className="project-stack"><strong>Stack</strong><div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
                    <div className="project-note-result"><strong>Outcome</strong><p>{project.result}</p></div>
                    <div className="project-detail-footer">
                      <p className="project-role"><strong>My role</strong>{project.role}</p>
                      <a href={project.url} className="text-link">{project.sourceLabel} <span aria-hidden="true">↗</span></a>
                    </div>
                  </div>
                </div>

                <div className="project-gallery project-screens" aria-label={`${project.title} screens`}>
                  <div className="project-screens-heading"><span>{profile.sections.work.screens}</span><small>{project.gallery.length} {profile.sections.work.imageCountLabel}</small></div>
                  <div className="project-screens-grid">
                    {project.gallery.map((image, imageIndex) => {
                      const labelParts = image.label.split("/");
                      const screen = image.kind === "image" ? (
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={IMAGE_DIMENSION}
                          height={IMAGE_DIMENSION}
                          loading="lazy"
                          sizes="(max-width: 620px) 44vw, 260px"
                          unoptimized={process.env.NODE_ENV !== "production"}
                        />
                      ) : <ProjectPreview project={{ ...project, gallery: [image] }} variant={imageIndex} />;
                      const content = <>{screen}<span className="project-screen-meta"><b>{labelParts[0]}</b><small>{labelParts.slice(1).join("/").trim() || "Interaction study"}</small></span></>;

                      return image.kind === "image" ? (
                        <a className="project-screen" href={`#${project.slug}-lightbox-${imageIndex}`} key={image.label} aria-label={`Open ${image.label} image`}>
                          {content}
                        </a>
                      ) : (
                        <div className={`project-screen project-screen-ui ${project.slug}`} key={image.label} aria-label={image.alt}>{content}</div>
                      );
                    })}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {chapters.flatMap((project) => project.gallery.map((image, imageIndex) => image.kind === "image" ? (
        <div className="gallery-lightbox" id={`${project.slug}-lightbox-${imageIndex}`} key={`${project.slug}-lightbox-${imageIndex}`}>
          <a className="gallery-lightbox-backdrop" href={`#${project.slug}`} aria-label="Close image" />
          <figure>
            <Image src={image.src} alt={image.alt} width={IMAGE_DIMENSION} height={IMAGE_DIMENSION} loading="lazy" sizes="(max-width: 900px) 92vw, 860px" unoptimized={process.env.NODE_ENV !== "production"} />
            <figcaption><span>{project.title}</span><strong>{image.label}</strong></figcaption>
            <a className="gallery-lightbox-close" href={`#${project.slug}`} aria-label="Close image">×</a>
          </figure>
        </div>
      ) : null))}

      <section className="experience-section section-shell" id="experience" aria-labelledby="experience-heading">
        <div className="section-heading" data-reveal="section-heading">
          <p className="eyebrow">{profile.sections.experience.eyebrow}</p>
          <h2 id="experience-heading">{profile.sections.experience.heading}<span className="accent-dot">.</span></h2>
          <p className="section-summary">{profile.sections.experience.summary}</p>
        </div>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={`${item.company}-${item.role}`} data-reveal="experience-item">
              <span className="experience-year">{item.period}</span>
              <div className="experience-body">
                <p className="experience-company">{item.company}</p>
                <h3>{item.role}</h3>
                <p className="experience-description">{item.description}</p>
                <div className="experience-tech" aria-label={`${item.company} ${profile.sections.experience.technologiesLabel}`}>
                  {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-section" id="lab" aria-labelledby="approach-heading">
        <div className="section-shell approach-grid">
          <div data-reveal="section-heading">
            <p className="eyebrow">{profile.sections.approach.eyebrow}</p>
            <h2 id="approach-heading">{profile.sections.approach.headingBefore} <em>{profile.sections.approach.headingEmphasis}</em>{profile.sections.approach.headingAfter}</h2>
          </div>
          <div className="approach-intro" data-reveal="approach-intro">
            <p>{profile.sections.approach.intro}</p>
            <a className="text-link" href={`mailto:${profile.email}`}>{profile.sections.approach.action} <span aria-hidden="true">↗</span></a>
          </div>
          <div className="loop-steps" aria-label={profile.sections.approach.processLabel} data-reveal="loop-steps">
            {profile.sections.approach.steps.map((step) => (
              <div className="loop-step" data-reveal="loop-step" key={step.number}>
                <span>{step.number}</span><strong>{step.title}</strong><p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section section-shell" id="about" aria-labelledby="about-heading">
        <div className="about-grid" data-reveal="about-grid">
          <div className="about-stamp" aria-hidden="true"><span>{profile.shortName}</span><small>{profile.sections.about.stampLabel.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</small></div>
          <div className="about-copy">
            <p className="eyebrow">{profile.sections.about.eyebrow}</p>
            <h2 id="about-heading">{profile.sections.about.headingBefore} <em>{profile.sections.about.headingEmphasis}</em>{profile.sections.about.headingAfter}</h2>
            <p className="about-lede">{profile.sections.about.lede}</p>
            <p>{profile.sections.about.body}</p>
            <div className="skill-list" aria-label="Skills and capabilities">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </div>
        </div>
        <div className="principles-grid" data-reveal="principles">
          {principles.map((principle) => <div className="principle" key={principle.number} data-reveal="principle"><span>{principle.number}</span><h3>{principle.title}</h3><p>{principle.description}</p></div>)}
        </div>
      </section>

      <section className="contact-section" aria-labelledby="contact-heading" data-reveal="contact">
        <div className="section-shell contact-inner">
          <p className="eyebrow">{profile.sections.contact.eyebrow}</p>
          <p className="contact-command"><span>$</span> {experienceLabels.contact.command}</p>
          <h2 id="contact-heading">{profile.sections.contact.headingBefore}<br /><em>{profile.sections.contact.headingEmphasis}</em></h2>
          <a className="button button-light" href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a>
          <div className="contact-links"><a href={profile.links.linkedIn}>LinkedIn <span aria-hidden="true">↗</span></a><a href={profile.links.github}>GitHub <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="contact-orbit contact-orbit-one" aria-hidden="true" /><div className="contact-orbit contact-orbit-two" aria-hidden="true" /><span className="contact-spark" aria-hidden="true">✳</span>
      </section>

      <footer className="site-footer section-shell" data-reveal="footer">
        <span>{profile.footer.copyright}</span>
        <span>{profile.footer.descriptor}</span>
        <div>
          <a href="#top">{profile.footer.backToTop} <span aria-hidden="true">↑</span></a>
          <a href={profile.links.linkedIn}>LinkedIn <span aria-hidden="true">↗</span></a>
          <a href={profile.links.github}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </main>
  );
}
