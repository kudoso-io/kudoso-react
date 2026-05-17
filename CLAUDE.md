# @kudoso/react — Claude Code Context

## What this is

An open-source React component package that embeds a [Kudoso](https://kudoso.io)
testimonial wall in any React 18+/19 or Next.js app. Published to npm as
`@kudoso/react`.

During development this lives in a subdirectory (`kudoso-react/`) of the main
`kudoso` repo. It is its own standalone repo: `git init` inside this folder and
push it to its own GitHub repository under the Kudoso org. Nothing here imports
from the parent repo at build time.

## Stack

- TypeScript (strict), React (peer dependency, >=18)
- Build: `tsup` -> dual ESM + CJS bundles + `.d.ts`
- Zero runtime dependencies

## Relationship to the main Kudoso app

This package is a **client of the main app's public embed API**. It renders the
same testimonial wall that `public/embed.js` renders in the main repo, but as a
native React component instead of a `<script>` tag.

It calls exactly **one** public, unauthenticated, CORS-enabled endpoint:

```
GET {origin}/api/embed/{campaignId}     (origin defaults to https://kudoso.io)
```

No secrets, no auth, no API keys. That is why this is safe to open-source.

## SYNC CONTRACT — keep aligned with the main repo

The source of truth for embed behaviour is **`public/embed.js`** in the main
`kudoso` repo (endpoint: `src/app/api/embed/[campaignId]/route.ts`). A pinned
snapshot of that file lives at **`reference/embed.js`** here for diffing.

When any of the following change in the main repo, mirror the change here:

| Changed in main repo                                   | Update here                                                        |
| ------------------------------------------------------ | ------------------------------------------------------------------ |
| Embed API response shape (`api/embed/[campaignId]`)    | `src/types.ts` (`Testimonial`, `CampaignMeta`, `EmbedResponse`)    |
| Option names / defaults (the `data-*` attrs in embed.js)| `TestimonialWallProps` in `src/types.ts` + defaults in `src/TestimonialWall.tsx` |
| Theme colours (the `c` object in embed.js)             | `getTheme()` in `src/theme.ts`                                     |
| Card markup / layout CSS                               | `src/TestimonialCard.tsx` / `buildCss()` in `src/TestimonialWall.tsx` |

**Drift check:** diff `reference/embed.js` against the live `public/embed.js` in
the main repo. After mirroring any change, refresh `reference/embed.js` with the
new snapshot so the next diff is clean.

## Prop -> embed.js `data-*` attribute map

| `@kudoso/react` prop | `embed.js` attribute        |
| -------------------- | --------------------------- |
| `campaignId`         | `data-testimonial-campaign` |
| `origin`             | `data-origin`               |
| `theme`              | `data-theme`                |
| `layout`             | `data-layout`               |
| `columns`            | `data-columns`              |
| `max`                | `data-max`                  |
| `showRating`         | `data-show-rating`          |
| `showDate`           | `data-show-date`            |
| `showVideo`          | `data-show-video`           |
| `accent`             | `data-accent`               |
| `radius`             | `data-radius`               |
| `fontFamily`         | `data-font`                 |
| `animation`          | `data-animation`            |

## Known divergences from embed.js (intentional, v0.1.0)

- **Marquee** animation is not ported. `embed.js` supports `animation="marquee"`;
  this package supports `'none'` and `'fade'` only.
- **Carousel** is native horizontal scroll only. `embed.js` adds prev/next
  buttons and autoplay; not ported yet.
- **Video** uses the native `<video controls>` player. `embed.js` has a custom
  play-overlay player.
- The **"Powered by kudoso" badge always renders**, exactly like `embed.js`. Do
  NOT add a prop to hide it: badge removal is a Pro entitlement handled by the
  main app, per its pricing FAQ. Adding a free opt-out here would undercut that.

When closing any of these gaps, update this section and the README props table.

## Conventions

- No runtime dependencies. `react` / `react-dom` are peer deps only.
- SSR-safe: no `document` / `window` / `IntersectionObserver` access at module
  scope. All DOM work happens inside `useEffect`. Browser-only APIs are feature
  -detected (see the fade effect in `TestimonialWall.tsx`).
- `'use client'` is injected into the published bundle as a build banner via
  `tsup.config.ts` (it is NOT placed in source files: esbuild strips module-level
  directives during bundling). This makes the package importable from Next.js
  Server Components.
- Exports are named only (`TestimonialWall`). No default export, to avoid the
  mixed named/default interop warning for CJS consumers.
- Zero-config: the component must keep working with only `campaignId`.
- Styling: inline styles for theme colours; one scoped `<style>` per instance
  (`buildCss()`) for things inline styles cannot do (responsive masonry, hover,
  fade). Class names are prefixed `kt-` and scoped by a `useId()`-derived class.

## Commands

```bash
npm install        # install dev dependencies
npm run dev        # tsup in watch mode
npm run build      # produce dist/ (ESM + CJS + types)
npm run typecheck  # tsc --noEmit
npm publish        # prepublishOnly runs the build
```

## Before the first publish

- Reserve the `@kudoso` scope on npm (npm organisation, or a scoped account).
- Set the real GitHub org/repo in `package.json` `repository.url` and `bugs.url`
  (currently the placeholder `kudoso-io/kudoso-react`).
- `npm publish` needs `publishConfig.access: "public"` (already set) because the
  package is scoped.
