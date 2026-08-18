import type { Experience } from "@/content/profile";

type ExperienceAtlasProps = {
  item: Experience;
  compact?: boolean;
};

export function ExperienceAtlas({ item, compact = false }: ExperienceAtlasProps) {
  const artifact = item.artifact;

  if (!artifact) {
    return null;
  }

  return (
    <div className={`experience-atlas${compact ? " is-compact" : ""}`} aria-label={`${artifact.label}: ${artifact.title}`}>
      <div className="experience-atlas-header">
        <span>{artifact.label}</span>
        <span>{compact ? "FIELD NOTE" : "STRUCTURE ONLY"}</span>
      </div>
      <div className="experience-atlas-lead">
        <span className="experience-atlas-index">{compact ? "03" : "01"}</span>
        <p className="experience-atlas-title">{artifact.title}</p>
      </div>
      <div className="experience-atlas-flow-head">
        <span>Workflow map</span>
        <span>{artifact.steps.length} decision points</span>
      </div>
      <ol className="experience-atlas-steps">
        {artifact.steps.map((step, index) => (
          <li key={typeof step === "string" ? step : step.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <strong>{typeof step === "string" ? step : step.title}</strong>
              {typeof step === "string" ? null : <p>{step.description}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="experience-atlas-note">
        <span>Public-safe note</span>
        <p>{artifact.note}</p>
      </div>
    </div>
  );
}
