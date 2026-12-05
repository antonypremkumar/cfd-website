# CFD website redesign — step-by-step log

Rebuilding https://computational-fluid-dynamics.com/ from a fresh Astro blog starter into the
"engineering notebook" design, one step at a time.

- Design canvas: https://claude.ai/artifact/CaaJYTa8sLT9qZDavT2ePf (Home, All notes, Post page)
- Local project: `~/Desktop/cfd-website` (fresh `npm create astro@latest -- --template blog`)
- Repo: https://github.com/antonypremkumar/cfd-website (deploys to GitHub Pages on push to `master`)
- Old site: `~/Desktop/etc/cfd-website` → archived repo `antonypremkumar/cfd-website-old`
- In VS Code, the project-root `CLAUDE.md` carries the full design spec for Claude Code.

## Plan
1. ✅ Create a fresh blog-starter project and run it
2. ✅ Remove sample posts, add first real post, set site title (`src/consts.ts`)
3. ✅ Design tokens + self-hosted fonts (`src/styles/global.css`, `BaseHead.astro`)
4. ✅ Header and footer components
5. ✅ Homepage (hero + Navier–Stokes card, topic cards, latest notes)
6. ✅ `topic` field in `src/content.config.ts` + "All notes" page with topic filters
7. ✅ Post layout: table of contents, KaTeX maths (remark-math + rehype-katex), prev/next
8. ✅ Move the real posts over and publish (live since 4 Dec 2026)

## What I learned along the way
- **Frontmatter**: the block between `---` lines at the top of a post. Astro validates it against
  the schema in `src/content.config.ts` (title, description, pubDate are required).
- **`src/consts.ts`**: site title and description used for the browser tab, SEO meta tags and RSS.
- **`BaseHead.astro`**: the shared `<head>` for every page — CSS and font imports live here.
- **CSS custom properties (design tokens)**: define colours/fonts once in `:root`
  (`--accent: #1E40AF`) and use them everywhere with `var(--accent)`.
- **Self-hosting fonts with Fontsource** (`@fontsource-variable/inter` etc.): faster, and visitors'
  browsers don't contact Google — relevant for privacy rules in Germany.
- **`.sr-only`**: hides text visually but keeps it for screen readers.
- **Commit after every step** so any step can be undone.
- **Stale dev cache**: after changing the post format in `src/content.config.ts`, the dev server can
  keep old post data in `.astro/data-store.json`, even after a restart. Delete that file and restart.
- **Astro 7 Markdown**: Astro 7 uses the Sätteri processor by default, which doesn't run remark/rehype
  plugins. KaTeX needs `@astrojs/markdown-remark` installed to bring the classic processor back.
- **Image proportions**: give `<Image>` only a `width`; with both width and height it crops.
- **`package-lock.json`** records every installed package (including their dependencies), so it
  grows a lot when a package with many dependencies is added. Commit it: it makes deploys install
  exactly the tested versions.
- **GitHub Pages custom domain** belongs to one repo at a time. Moving it: remove it from the old
  repo's Settings → Pages, add it to the new one; DNS stays the same.

## Design tokens
| Token | Value |
|---|---|
| bg | #F6F6F2 |
| surface | #FFFFFF |
| border / border-strong | #DEDED6 / #C9C9C0 |
| ink / ink-2 / muted | #16181D / #3F4452 / #5B6070 |
| accent | #1E40AF |
| link / hover | #1E3A8A / #172554 |

Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels, dates).

## Topics
- 01 / theory — Governing equations, Chemical kinetics, Definitions, Derivations
- 02 / methods — Lattice Boltzmann method, OpenFOAM
- 03 / c++ — std::thread not thread safe, Passing variables to a thread, Multithreading, Scoped enums
- 04 / infra — Private cloud infrastructure
