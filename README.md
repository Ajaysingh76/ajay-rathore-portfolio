# Ajay Singh Rathore — Portfolio

Source code for Ajay Singh Rathore's software engineering portfolio. The site is built with Next-compatible React, TypeScript, and vinext, with the visual system implemented in CSS.

## Requirements

- Node.js `>=22.13.0`
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The root route is the interactive "hot reload" experience. The static archive is served automatically for metered connections (`Save-Data`) and on demand at `http://localhost:3000/?static=1`.

## Verify a production build

```bash
npm run build
npm test
```

## Project structure

```text
app/
  page.tsx          Route-level composition only — renders PortfolioRoot
  experience/       The scroll-driven hot-reload portfolio (default homepage)
    PortfolioRoot   Chooses Experience vs FallbackSite (static param, Save-Data)
    Experience.tsx  Boot → hook (hero + live build) → hot reload → work → contact
    scenes/         Hook, HotReload, Work, Timeline, ContactFinale
    ide/            IdePanel + TypingEngine (pure typing/edit math)
    device/         DeviceFrame, DeviceScreen, deviceStages (theme sequence)
    scroll/         Event-driven scroll progress hook
  fallback/         The static archive (auto-served for metered connections / ?static=1)
  globals.css       Layout, responsive styling, image treatment, animation
  layout.tsx        Root document metadata and shell
  chatgpt-auth.ts   Optional Sites sign-in helpers
content/
  profile.ts        Typed identity, navigation, experience, and site copy
  chapters.ts       Typed project/chapter data; `featured` chapters appear in the experience
  experience.ts     Hot-reload source, edit choreography, and experience copy
POSITIONING.md      Working Obviously Awesome positioning canvas
public/
  project-media/    Bundled project screenshots used by the portfolio
tests/              Server-rendered HTML, content-boundary, and asset checks
build/              vinext / Sites build integration
db/                 Optional Drizzle and D1 database scaffolding
worker/             Cloudflare worker entrypoint
vite.config.ts      Local and production vinext configuration
next.config.ts      Next-compatible configuration
package.json        Scripts and dependencies
```

## Editing the portfolio

- Update project descriptions, case studies, links, and stacks in `content/chapters.ts`.
- Update identity, navigation, experience, and site copy in `content/profile.ts`.
- Update colors, layout, responsive behavior, and animations in `app/globals.css`.
- Replace or add project visuals under `public/project-media/`, then update the matching `/project-media/...` path in `content/chapters.ts`.

The screenshots are bundled locally so the hosted portfolio does not depend on third-party image URLs.

## Hosting

`.openai/hosting.json` contains the Sites project metadata used by the connected deployment workflow. Do not commit credentials or generated build output.
