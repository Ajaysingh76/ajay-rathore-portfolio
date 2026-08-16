import { skills } from "@/content/profile";

/**
 * Terminal-style `apt list` strip of installed skills, running between
 * chapters. Decorative — the same skills render as real text in the static
 * fallback and timeline stacks.
 */
export function SkillsTicker() {
  const entries = [...skills, ...skills];

  return (
    <div className="skills-ticker" aria-hidden="true">
      <div className="skills-ticker-track">
        {entries.map((skill, index) => (
          <span key={`${skill}-${index}`}><i>✓</i> {skill} <em>installed</em></span>
        ))}
      </div>
    </div>
  );
}
