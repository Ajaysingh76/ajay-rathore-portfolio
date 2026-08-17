# "Field Notes" — Portfolio Plan

> **Status (2026-08-16, later): the field-notes redesign is the product.** The hot-reload IDE concept (chapters typing code into a live device) was replaced by an editorial **field-notes** experience: an InterfaceCover hero staging real screens with hand-drawn ink annotations ("real screens / rough notes — the work starts before the code"), four scroll-driven FieldNotesScenes (headline → screen study board with scroll-activated screens and ink → decision notes → outcome proof → under-the-hood `<details>` with the real Dart), WorkArchive, Timeline, and Contact. The playable phone mockups were tried inside the studies and deliberately removed — the studies stay editorial; the real apps are the proof links. A cinematic layer adds staggered hero reveals, board parallax, clip-reveals, full-bleed outlined marquee interludes between studies, count-up metrics, film grain, and magnetic actions. Structure: all editorial content lives in `content/` (`study` field on chapters; the earlier `code` field feeds the under-the-hood panel), dead IDE/device/flow modules and their CSS were deleted after each pivot, and `TypingEngine` shrank to the one live helper. Reduced motion snaps everything to rest; chapter content stays server-rendered for crawlers (tests enforce it). Local note: `vinext start` (this version) passes no worker env — use `npm run dev` locally.

**One-liner:** A scroll-driven split-screen experience — an IDE writes real Flutter code on the left while a device live-reloads the result on the right — ending with fully playable versions of my apps. The portfolio doesn't describe my work; it *performs* the way I work.

**Why this wins:** The medium is the claim. Flutter's signature feature is sub-second hot reload; this site makes the visitor *watch* apps assemble from code. No mobile developer has this portfolio. It hooks in under 2 seconds, has one screenshot-worthy signature moment, and runs on DOM/CSS transforms (no WebGL) so it stays 60fps on phones.

---

## 1. Experience storyboard

The whole site is one continuous scroll (≈ 8–10 viewport-heights per chapter). A persistent split-screen layout:

```
┌───────────────────────────────┬────────────────────┐
│  IDE panel (~55% width)       │  Device (~45%)     │
│  line numbers · syntax colors │  iPhone-style      │
│  code types itself on scroll  │  frame, live-      │
│  ⚡ hot-reload stamps          │  reloads on edits  │
└───────────────────────────────┴────────────────────┘
```

### Scene 0 — Boot (max 1.2s, once per visitor)
- Terminal-style flash: `flutter run --target=portfolio.dart` → `Building…`
- Instantly resolves to the split screen. Skippable by tap/scroll. Never repeats (sessionStorage). *(We killed the old boot screen — this is a 1-second wink, not a gate.)*

### Scene 1 — The hook (first 2 seconds of scroll)
IDE types:

```dart
import 'package:ajay/portfolio.dart';

void main() {
  runApp(
    const AjayRathore(
      role: 'Software Engineer',
      focus: ['mobile', 'web'],
      ships: true,
    ),
  );
}
```

The instant `runApp(` completes, the device boots: splash → home screen with name, title, availability. Device status bar shows the visitor's real local time and a battery icon labeled "Available for work".

### Scene 2 — First hot reload (**the signature moment**)
Pinned section; each scroll step performs one edit. Every edit stamps a reload time on the IDE (`⚡ 240ms`), teaching non-developers what they're watching:

1. `primaryColor: Color(0xFF111111)` → `Color(0xFFFF6B4A)` — the entire device recolors with a ripple from the edit point.
2. Add `heroTag: 'work'` — hero art flies into the device.
3. `curve: Curves.linear` → `Curves.elasticOut` — everything starts to bounce.
4. Narration line fades in on the margin: *"This is hot reload. I change a line, the app transforms. I live here."*

### Scenes 3–6 — Project chapters (4 chapters, one grammar)
Projects: **Nutraize · Foodie Flow · 7 Min Workout · Sell Gaming Gear**. (Mini eCommerce and Tic Tac Toe are cut as chapters; Tic Tac Toe survives as an easter egg — see Scene 7.)

Every chapter follows the same 5-beat grammar:

1. **Compile stamp** — IDE prints `✓ Compiling nutraize · Flutter · Supabase · AI` like build output.
2. **Core code types in** — the real (simplified) heart of the app: e.g. Nutraize's scan state machine, Foodie Flow's cart BLoC, Workout's interval timer, Sell Gaming Gear's form model.
3. **The app assembles** — device screen goes skeleton → wireframe → real UI (real screenshots revealed with clip-path wipes timed to code lines).
4. **Interactive finale** — the device expands full-screen and becomes fully tappable: 3–5 tap guided flow of the real app (Nutraize: shutter → detected macros animate → logged, streak increments; Workout: one real 30-second interval with timer and cue; Foodie: add to cart → checkout success).
5. **Metric stamp** — compiler-style verdict: `✓ 15s scan-to-macro · live on Android` / `✓ 3 tested state boundaries · unit tested`. One hard metric per project, visible without interaction.

Chapters connect via an **app-switcher transition** (cards fan out like iOS multitasking, next app zooms forward). Between chapters, the skills ticker runs as a terminal `apt list`-style strip.

### Scene 7 — Refactor to contact
- IDE runs: `refactor contact --from=everything`
- All site elements collapse/sping into a single contact card: `flutter run --target=lets-talk.dart` → email button (mailto), LinkedIn, GitHub, optional CV download.
- **Easter egg:** Konami code (or typing `play`) anywhere launches a mini Tic Tac Toe — a callback to the real project, playable in a floating device.

---

## 2. Design system

| Token | Value |
|---|---|
| IDE theme | Deep charcoal (`#0D1117`-family), syntax palette matched to each project accent |
| App accents | coral `#FF6B4A` · mint · lavender (carried over from current site) |
| Typeface — IDE | JetBrains Mono / Fira Code (variable, subset) |
| Typeface — UI | Keep Fraunces (display) + Space Grotesk (already installed via fontsource) |
| Motion language | Springs everywhere (`spring(1, 80, 12)` feel), 150–350ms for UI, scroll-driven for chapters |
| Device renderer | One iPhone-style frame component, CSS-drawn (notch, bezel, shadow), 390×844 logical, scales via `clamp()` |
| Sound | Optional soft keystroke/RELOAD ticks — off by default, toggle persisted in localStorage |

---

## 3. Technical architecture

Stack: **unchanged** — existing Next-compatible React + TypeScript + vinext + CSS. No WebGL. Target: zero new runtime dependencies (hand-rolled scroll engine); GSAP only if hand-rolled pinning proves unstable.

```
app/
  page.tsx                  → composes <Experience/> or <FallbackSite/>
  experience/
    Experience.tsx          — scroll orchestrator (1 root rAF loop)
    scenes/
      Boot.tsx  Hook.tsx  HotReload.tsx  Chapter.tsx  Contact.tsx
    device/
      DeviceFrame.tsx       — the phone chassis
      DeviceScreen.tsx      — theme/state consumer, renders app states
      flows/                — per-project interactive finale (state machines)
    ide/
      IdePanel.tsx          — editor chrome, gutter, tabs
      TypingEngine.ts       — rAF typewriter: variable cadence, rare typo+backspace
      SyntaxToken.tsx       — lightweight Dart highlighter (regex-based)
    ChapterEngine.tsx       — drives a chapter's timeline from data
    scroll/
      useScrollProgress.ts  — sticky-pin + progress (0..1) per scene
    sound/                  — tiny WebAudio blips, lazy-loaded
  fallback/
    FallbackSite.tsx        — cleaned-up version of current site (see §6)
content/
  profile.ts                — name, links, availability
  chapters.ts               — TYPED chapter data (code snippets, stamps,
                              screenshots, metrics, flow configs)
  code-snippets/*.dart      — real simplified Dart per project
public/
  project-media/            — real screenshots (AVIF+WebP+JPEG, sized)
  og.jpg                    — new OG image (split-screen moment)
tests/
  rendered-html.test.mjs    — extended (see §7)
  chapters.test.mjs         — content schema validation
```

**Key mechanics**

- **Scroll orchestration:** scenes are `position: sticky` sections; one rAF loop reads `scrollY`, maps to per-scene progress, writes CSS custom properties (`--p`, `--edit-n`) and drives the typing engine. Transform/opacity only — no layout thrash.
- **Typing engine:** emits characters at 18–45ms cadence with bursts/pauses at line ends; a `.skip()` method jumps to complete. Scroll-up = rewind (scrub), scroll-down fast = complete instantly.
- **Hot-reload visuals:** device is themed by CSS custom properties; an "edit" = tween one property + a radial ripple from the device edge. Reload-time stamps are pre-authored numbers (240–600ms) — honest, representative of real reloads.
- **Data-driven chapters:** `chapters.ts` schema drives everything; adding/editing a project never touches components.
- **Progressive enhancement:** first paint is server-rendered (hero + first code block visible without JS scroll). All text content exists in the DOM for crawlers.

**Performance budget (enforced, not hoped):** LCP < 2.0s · CLS < 0.05 · 60fps scroll on mid-range Android · JS < 150KB gzip · images AVIF/WebP with fallback, lazy-loaded below fold.

---

## 4. What the user must supply (blocking for Phase 3)

1. High-res screenshots of each app (dark-mode preferred; 3–6 per project).
2. Confirmed metrics per project (one hard number each — or approval to use scope metrics like "12 guided exercises", "3 tested state boundaries").
3. Approval of simplified code snippets (agent drafts from public repos, user reviews).
4. Final decision: CV download link? Domain/URL to deploy at.

---

## 5. Agent execution plan

Working rhythm: the agent works phase by phase, each phase ends with a **runnable artifact** and explicit acceptance criteria. Three human checkpoints (⭐) where the user tries it and approves before the next phase starts. Tests and `npm run build` must pass at the end of every phase.

### Phase 0 — Foundation & guardrails (0.5 day)
- Extract all content from `app/page.tsx` into `content/` (typed schema).
- Define `Chapter` types; port current site to `app/fallback/FallbackSite.tsx` untouched.
- Add Lighthouse CI script; record baseline scores.
- ✅ *Acceptance:* `npm run build && npm test` green; zero content left in page.tsx besides composition.

### Phase 1 — Vertical slice: the hook ⭐ (2–3 days) — **go/no-go gate**
- Build: Boot flash → split-screen shell → TypingEngine → DeviceFrame with theme props → Scene 1 (runApp boot) → Scene 2 (recolor + bounce edits + reload stamps + narration).
- Ship behind `/preview` route or feature flag; production still serves current site.
- ✅ *Acceptance:* typing never janks at 60fps; recolor ripple lands within one frame of edit; works with keyboard-only scroll; reduced-motion shows static equivalent; Lighthouse ≥ 90 on /preview.
- ⭐ **User checkpoint: does the first hot-reload moment feel magic?** If no → iterate here before anything else.

### Phase 2 — Chapter engine (2–3 days)
- Chapter grammar: compile stamp, skeleton→wireframe→real reveal, metric stamp, app-switcher transition, interactive finale harness (tap-flow state machine with step config), skills ticker between chapters.
- One demo chapter using Nutraize assets.
- ✅ *Acceptance:* chapter fully driven by `chapters.ts` data; finale flows accept 3–5 configured steps; transition reversible on scroll-up.

### Phase 3 — Content fill (1–2 days) — *blocked on §4 inputs*
- Draft simplified Dart snippets per project → user reviews.
- All 4 chapters filled with real screenshots + metrics.
- Replace placeholder-driven projects: Sell Gaming Gear gets real screenshots or is dropped to the fallback site only.
- ✅ *Acceptance:* every metric is real; every screenshot is a real capture; no placeholder boxes anywhere.

### Phase 4 — Ending, polish & delight (1–2 days)
- Scene 7 refactor-to-contact; contact card interactions.
- Micro-interactions pass: magnetic buttons, cursor attention, focus states.
- Sound design (opt-in), Tic Tac Toe easter egg, Konami handler.
- New OG image + JSON-LD carryover; `metadataBase` + canonical URL.
- ✅ *Acceptance:* easter egg playable; sound respects persistence + autoplay policy; zero console errors.

### Phase 5 — Hardening & launch (1 day)
- QA matrix: Chrome/Safari/Firefox + iOS Safari + mid-range Android (real device if possible).
- Reduced-motion + low-power fallback: auto-switch to FallbackSite when `prefers-reduced-motion`, `saveData`, or low battery.
- Perf tuning to budget; PWA manifest; final `npm run build && npm test`; deploy via existing Sites workflow; README updated.
- ✅ *Acceptance:* budget met on 3G-fast profile; deploy green; fallback route reachable at `/?static=1`.

**Total: ~8–12 working days of agent time, 3 human checkpoints.**

### Risk register

| Risk | Mitigation |
|---|---|
| Scroll jank | transforms only, single rAF, passive listeners, no images above LCP uncompressed |
| SEO invisibility | server-rendered text mirror, JSON-LD, static fallback route |
| Typing fatigue | every scene skippable; persistent "Skip to content" link; scroll-down-fast completes instantly |
| Scope creep | chapters hard-capped at 4; easter eggs only in Phase 4 |
| Mobile perf | fallback story mode auto-activates on weak devices; PWA-cached |

---

## 6. What happens to the current site

It survives as **FallbackSite** (served for reduced-motion/weak devices and `/?static=1`) with the fixes from the earlier review applied in Phase 0: the "26 builds" inconsistency, "Lab" nav label, `<details>`-hidden outcomes, and `next/image`. Nothing is lost; everything is upgraded.

## 7. Testing strategy

- Extend `tests/rendered-html.test.mjs`: asserts name/links/metrics present in server HTML (SEO guarantee).
- New `chapters.test.mjs`: validates content schema (every chapter has metric, ≥3 screenshots, valid snippet path).
- Manual QA matrix per phase; interaction flows tested via keyboard and touch.
- Lighthouse CI gate on every phase end.
