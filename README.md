# Ganesh Donawad — developer portfolio

A local React + TypeScript portfolio with an editorial hero, interactive 3D, About, Experience timeline, horizontal Projects showcase, Skills, Credentials, Microsoft Learn, Robotics/Leadership/Hackathon records, and Contact.

## Run locally

Use Node.js 22.12+ (Node 24 LTS recommended) and npm.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite, normally http://localhost:5173. This project is local-only and has no deployment configuration.

```sh
npm run typecheck
npm run build
npm run preview
```

## Structure

```text
src/
  animations/     Opening sequence
  components/     Navigation, portrait, résumé, shared records, evidence/PDF/gallery controls
  data/           Profile, experiences, projects, skills, credentials, and milestones
  hooks/          Motion preference, project scrolling, and coordinated reveal motion
  pages/          Main sections, case studies, credential/milestone details, and 404
  sections/       Hero and About
  styles/         Tokens and responsive component styles
  three/          Interactive lattice, Desk Buddy concept, and static fallbacks
  types/          Experience, project, credential, milestone, and media contracts
  utils/          Local media availability
public/
  images/         Profile and future section assets
  documents/      Future résumé PDF
tests/            Browser behavior and regression checks
```

## Customize

- Facts and links: `src/data/portfolio.ts`
- Colors, fonts, spacing: `src/styles/tokens.css`
- Portrait: `public/images/profile/ganesh-profile.jpg`
- Résumé: `public/documents/ganesh-donawad-resume.pdf`

Absent assets display intentional states. Adding those files activates the real portrait and résumé link; rebuild for production output.

## Routes and scope

`/` implements Home and About. `/experience` is the four-entry timeline; `/experience/:slug` opens a full detail view. `/projects` contains five featured projects and a searchable collection of fourteen projects; `/projects/:slug` opens a factual case study.

- `/skills`: five disciplines, project-supported technologies, and interactive context links.
- `/credentials`: issuer/type/search filtering for 25 credential and learning records.
- `/credentials/:slug`: credential details, dates/status, topics, verification availability, and evidence controls.
- `/achievements`: 17 award, participation, leadership, membership, event, and project-exploration records.
- `/achievements/robotics`: robotics records and related project/experience links.
- `/achievements/leadership`: leadership, involvement, membership, and the reported award.
- `/achievements/hackathons`: Paytm AI Hackathon participation.
- `/achievements/microsoft-learn`: reported profile metrics and seven learning completions.
- `/achievements/:slug`: individual milestone details and evidence galleries.

`/contact` concludes the portfolio with a functional email action, supplied GitHub/LinkedIn profiles, local résumé availability, and return links. There is no contact form or backend. Unknown paths and unknown detail slugs show the established 404. The main navigation stays compact; achievement subsections have their own native-link navigation.

### Experience content and evidence

Edit `src/data/experience.ts` for supplied role facts and attachment records. Add only real supporting files in `public/images/experience/` and `public/documents/experience/`; the README in each folder lists the optional paths. Existing slots activate only when files are present, and production output must be rebuilt after adding them. Multiple images and PDF records are supported. Missing assets display descriptive states without file links. Internship offer letters must be labeled as offers, never as completion certificates.

### Projects and media

Edit `src/data/projects.ts` for project facts, technology tags, and case-study content. Each record has a unique slug, optional `repository`/`demo` URLs, and a `media` array. Add genuine screenshots or photographs under `public/images/projects/` and register them in that array; supported formats and default paths are documented in that directory's README. Rebuild production output after adding files.

On wide, tall, pointer-based desktops the featured sequence progresses horizontally with vertical scrolling. Mobile, short viewports, reduced motion, and touch-primary devices get a vertical layout. Native links, direct project controls, and collection search provide alternative navigation. Showcase diagrams and the Desk Buddy enclosure are explicitly illustrative; they are not supplied screenshots or product evidence.

### Skills, credentials, and milestone records

Edit `src/data/skills.ts`, `src/data/credentials.ts`, and `src/data/milestones.ts`. Skill links reflect the supplied project stacks or evaluation scope; proficiency percentages are not assigned. Credential types distinguish professional certification, course completion, Microsoft Learn completion, learning badges, and ongoing training. Coursera and Other Training stay empty until genuine records are supplied. Individual badge records are not inferred from Microsoft Learn totals.

Add genuine credential and achievement files under `public/images/certifications/`, `public/documents/certifications/`, `public/images/achievements/`, and `public/documents/achievements/`. Each folder has instructions for the registered file slots. Evidence is registered in each record's `evidence` array. Only existing files activate image galleries, on-demand PDF previews, open links, and downloads. Rebuild after adding files.

Completion dates and verification links are optional data fields and must be supplied rather than inferred. The Oracle title year is not used as its completion date. The Intellipaat data science program remains ongoing. The first Robo-Soccer prize is kept separate from participation records and the dated Vigyanrang 2.0 event. All unavailable media has descriptive states.

## Browser checks

```sh
npx playwright install chromium
npm run test:e2e
```

The test suite starts a local dev server if needed. It covers all 14 project, 4 experience, 25 credential, and 17 milestone detail routes; navigation, filters, keyboard focus, galleries, PDF previews/downloads, WebGL fallback, deferred 3D loading, touch scrolling, animation cleanup, Contact, and résumé availability/download behavior. Axe scans cover 18 representative pages; responsive checks span 320–2560 pixels. Synthetic attachment fixtures exist only in browser tests and are excluded from production. Screenshots are written under `test-results/` (ignored). No lint command is configured; strict TypeScript checks unused imports and parameters.

The real portrait, résumé, and all registered supporting media/documents remain absent. See the final integration report in `IMPLEMENTATION_PROGRESS.md` for the asset inventory, complete project routes, verification results, and remaining limitations. This local QA does not include real-device, Safari/Firefox, or manual screen-reader certification.

See `PORTFOLIO_MASTER.md`, `DESIGN_REFERENCE.md`, and `IMPLEMENTATION_PROGRESS.md` for factual sources, design decisions, and completion status.
