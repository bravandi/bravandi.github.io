# ravandi.ai

Personal site for Cyrus B. Ravandi. Built with [Astro](https://astro.build),
rendered to static HTML at build time, deployed to GitHub Pages on the apex
domain `ravandi.ai`.

One route (`/`), built on the DiligenceBio site's template (Modernist design
system): a nav bar, a scrolling copy column on the left, and the "Emergence"
particle simulation fixed on the right — 340 particles through ten
formations, molecule to DNA to organism.

The previous design (violet gradients, `<story-stage>` knowledge-graph
animation) is kept on the branch `design/emergence-story-v1`.

## Run it

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
npm run preview    # serve dist/ locally
npm run check      # astro check — types and template diagnostics
```

Node 22+.

## Layout

```
public/
  fonts/           Archivo woff2 subsets, self-hosted (no third-party requests)
  images/          cyrus-headshot.jpg (social card), favicons
  settings.json    Runtime knobs for the animation — see Settings
  CNAME            Pins the custom domain on every deploy
  robots.txt       Points at the sitemap
src/
  layouts/
    Base.astro       <head>: title, description, canonical, OG, Person JSON-LD,
                     analytics tags, font preload, page fade-in
    PageShell.astro  One viewport tall: nav on top, scrolling copy column
                     beside a fixed stage panel
  components/
    SiteNav.astro    Header; anchor links into the copy column
    Emergence.astro  The animation canvas, its overlay, and controls
  pages/
    index.astro      The page's copy
  scripts/
    emergence.ts     The particle simulation (identical to DiligenceBio's)
    scrollForward.ts Sends a wheel or drag over the stage to the copy column
    settings.ts      Best-effort fetch of public/settings.json
  styles/
    global.css       Modernist design tokens and component classes
temp/                Local only, git-ignored (resumes, design exports)
```

## Settings

`public/settings.json` retunes the animation at runtime — no rebuild needed.
`speed` is a playback multiplier, `holdTime` is seconds per formation,
`linkStrength` and `mouseForce` shape the particles, `mono` drops the accent
colour. A missing or malformed value falls back to the default in
`src/scripts/emergence.ts`.
