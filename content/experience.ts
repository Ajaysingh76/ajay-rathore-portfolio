export type HotReloadEdit = {
  id: string;
  before: string;
  after: string;
  reloadTime: number;
  narration: string;
};

export const hookSource = `import 'package:ajay/portfolio.dart';

void main() {
  runApp(
    const AjayRathore(
      role: 'Software Engineer',
      focus: ['mobile', 'web'],
      ships: true,
    ),
  );
}`;

export const hotReloadSource = `class AjayTheme extends ThemeData {
  final primaryColor = Color(0xFF111111);
  final heroTag = 'profile';
  final curve = Curves.linear;
}`;

export const hotReloadEdits: readonly HotReloadEdit[] = [
  {
    id: "recolor",
    before: "Color(0xFF111111)",
    after: "Color(0xFFFF6B4A)",
    reloadTime: 240,
    narration: "Change a line. The app changes with it.",
  },
  {
    id: "hero",
    before: "heroTag = 'profile'",
    after: "heroTag = 'work'",
    reloadTime: 310,
    narration: "The new hero is live without losing the current state.",
  },
  {
    id: "spring",
    before: "Curves.linear",
    after: "Curves.elasticOut",
    reloadTime: 420,
    narration: "A curve changes the feeling, not the architecture.",
  },
] as const;

/**
 * Copy for the interactive experience. Shared portfolio facts (name, hero,
 * projects, work history) live in profile.ts and chapters.ts so the static
 * fallback and this experience never drift apart.
 */
export const experienceLabels = {
  skipLink: "Skip to work",
  statusLabel: "Available for work",
  ideFile: "portfolio.dart",
  ideTab: "main.dart",
  hotReloadTitle: "hot_reload.dart",
  deviceLabel: "Live device",
  deviceCaption: "A live device — it boots when the code does.",
  scrollHint: "Keep scrolling — next: hot reload",
  hero: {
    primaryAction: "Talk about a mobile product",
    secondaryAction: "See selected work",
    proofKicker: "Live product",
  },
  hook: {
    statusTyping: "typing main.dart",
    statusReady: "compiled / ready",
    narration: "The first frame is already a working app.",
  },
  hotReload: {
    kicker: "hot_reload.dart / 3 edits",
    headingBefore: "Change a line.",
    headingEmphasis: "Feel the shift.",
    statusWaiting: "waiting for edit",
    statusLive: "compiled / live",
    statusReloading: "hot reload",
    narration: "This is hot reload. I change a line, the app transforms. I live here.",
    defaultNarration: "Every edit is a small decision with an immediate result.",
  },
  work: {
    kicker: "Selected work",
  },
  chapter: {
    statusCompiling: "compiling…",
    tryHint: "Try it — tap the phone",
    deviceCaption: "Assembled live from the code on the left.",
  },
  archive: {
    kicker: "Archive",
    heading: "More builds",
    summary: "Smaller experiments and prototypes — kept honest about what they are.",
  },
  timeline: {
    kicker: "Where I've worked",
  },
  contact: {
    kicker: "Contact",
    command: "flutter run --target=lets-talk.dart",
    readyLine: "contact compiled · 1 email · 0 dependencies",
  },
  footer: {
    staticLink: "View static portfolio",
  },
} as const;
