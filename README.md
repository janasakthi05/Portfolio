# JANASAKTHI P — A Portfolio Film

A dark, cinematic personal portfolio structured like a prestige short film — featuring 8 scroll-choreographed scenes, a lazy-loaded Three.js volumetric projector beam, GSAP ScrollTrigger + Lenis smooth scroll, Web Audio ambient synthesizer, keyboard shortcuts, and a vertical story layout on mobile.

## Tech Stack

- **Framework:** React 18, Vite, TypeScript
- **Styling:** Tailwind CSS + CSS custom properties (`#050507`, `#0E0E12`, `#F2EEE6`, `#F5B041`, `#2DD4BF`, `#E5484D`)
- **Motion & Scroll:** GSAP + ScrollTrigger, Lenis, Framer Motion
- **3D Hero (Lazy-loaded):** React Three Fiber + Drei + Three.js (with automatic 2D canvas & CSS gradient fallback)
- **Icons:** Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Portfolio Content

All editable portfolio content lives inside `src/data/`:

- **Projects (`src/data/projects.ts`)**
  Update project titles, descriptions, stack chips, `posterTheme`, `liveUrl`, and `githubUrl`.
  - Clicking a project poster opens `liveUrl` in a new tab (`target="_blank" rel="noopener noreferrer"`).
  - If `liveUrl` is empty (`""`), clicking opens the Details modal with a **"Live demo coming soon"** notice.
- **Certificates (`src/data/certificates.ts`)**
  Update titles, issuers, years, `file` paths, and optional `verifyUrl` links.
- **Bio, Skills, Journey, Achievements & Contact (`src/data/portfolio.ts`)**
  Update your narrative, cast sheet, camera-kit skill groups, timeline frames, achievements, email, phone, and social URLs.

## Adding Assets

- **Portrait Photo:** Place your portrait at `public/photo.jpg` (referenced in `src/data/portfolio.ts`).
- **Resume PDF:** Place your resume at `public/Janasakthi_P_Resume.pdf`.
- **Certificate Files:** Place certificate PDFs or images inside `public/certificates/` matching the filenames in `src/data/certificates.ts` (see `public/certificates/README.md` for the exact list). Missing files safely display a friendly fallback message instead of a 404.

## Changing Your Production Domain

When moving to a custom domain, update the URL in:

1. `public/robots.txt` (`Sitemap:` URL)
2. `public/sitemap.xml` (`<loc>` URL)
3. `index.html` (if you choose to add canonical or absolute `og:url` / `og:image` URLs)

## Keyboard Shortcuts & Easter Egg

- `C` — Open / close Chapters menu
- `P` — Jump to Featured Presentations (Projects)
- `Esc` — Close any active modal, lightbox, or drawer
- `←` / `→` — Navigate certificates inside the lightbox
- Type `action` anywhere outside form fields to trigger the clapperboard sequence
