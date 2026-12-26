# Odo Notes — Website

Marketing and download site for **Odo Notes**, a calm, private, local-first note-taking app for Mac, Windows, and Linux. The site presents the product's features, philosophy, beta program, FAQ, and legal pages, and links visitors to desktop installers hosted on GitHub Releases.

**Live product tagline:** *"A quiet space for thoughts to connect."*

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, product story, feature highlights |
| `/features` | Full feature tour, grouped by category (Writing, Connections, Stats, Organizing, History, Voice & media, Focus, Templates) |
| `/beta` | Beta download page with per-platform installers, known limitations, and a feedback form |
| `/about` | The five principles behind Odo Notes |
| `/faq` | Frequently asked questions |
| `/privacy` | Privacy policy (local-first, no accounts, no tracking) |
| `/legal` | Terms of use and beta software notice |

## What Odo Notes is

A desktop note-taking app designed to stay out of your way:

- **No accounts, no setup** — open it and write immediately; notes stay on your computer (no cloud sync yet).
- **Rich writing** — headings, lists, checklists, tables, highlights, or plain Markdown; import/export text and Markdown, print-ready PDFs.
- **Idea linking** — type `[[` to link notes; unlinked "ghost notes" appear as dashed nodes until created.
- **Knowledge Graph** — visualize how notes relate to each other.
- **Organization** — folders, tags, starred notes, fast search, and six starter templates (Quick Note, Meeting Notes, Daily Journal, Project Brief, Reading Notes, Idea Capture).
- **Safety** — trash with restore, autosave, automatic version snapshots (up to 50 per note).
- **Voice & media** — attach images/audio up to 25 MB, in-note audio playback, and dictation.
- **Personalization** — accent colors and light/dark themes.

Current beta limitations (also listed on the site): flat folders only, no cloud sync, no mobile app, exact-match search, and voice-to-text depends on the connected speech service.

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8** (with `@vitejs/plugin-react`, `@tailwindcss/vite`)
- **Tailwind CSS 4**, **Framer Motion** (page transitions, reveals), **lucide-react** icons
- Client-side routing via `history.pushState` — no router dependency
- Dark/light theming via a custom `ThemeContext`

## Project structure

```
src/
  App.tsx               # routing shell, page transitions, download modal
  config/site.ts        # brand copy, routes/SEO meta, download targets
  data/odoData.ts       # templates, principles, FAQ, feature categories, limitations
  context/ThemeContext.tsx
  components/           # brand, layout, sections, diagrams, interactive, motion
  pages/                # one component per route
public/assets/          # logo and imagery
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run lint       # tsc --noEmit typecheck
```

## Configuration

Most owner-swappable content lives in `src/config/site.ts`: feedback email, GitHub issues URL, download links per platform, SEO route metadata, and nav links.

## Download links

Beta installers (`.dmg`, `.exe`, `.msi`, `.deb`, `.rpm`, `.AppImage`) are served from the [Odo-Notes-App releases](https://github.com/dolomary47-glitch/Odo-Notes-App/releases) page; URLs are defined in `DOWNLOAD_TARGETS` in `src/config/site.ts`.
