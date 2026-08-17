/**
 * Copy for the interactive experience. Shared portfolio facts (name, hero,
 * projects, work history) live in profile.ts and chapters.ts so the static
 * fallback and this experience never drift apart.
 */
export const experienceLabels = {
  skipLink: "Skip to work",
  statusLabel: "Available for work",
  hero: {
    primaryAction: "Talk about a product",
    secondaryAction: "Begin with Nutraize",
  },
  archive: {
    kicker: "Archive",
    heading: "More builds",
    summary: "Smaller experiments and prototypes — kept honest about what they are.",
  },
  timeline: {
    kicker: "Software practice / field guide",
  },
  contact: {
    kicker: "Contact",
    command: "flutter run --target=lets-talk.dart",
    noteLabel: "Open invitation / 04",
    readyLine: "Available for software product work.",
  },
  footer: {
    staticLink: "View static portfolio",
  },
} as const;
