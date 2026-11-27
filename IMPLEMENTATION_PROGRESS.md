# Implementation progress

## Certificate integration — November 26, 2026

- Source discovered at `Z:\PORTFOLIO\public\documents\certifications`: 23 flat PDFs, all inspected using extracted text and rendered pages, including seven image-only Microsoft documents.
- Integrated **23/23**: Infosys 12, Microsoft Learn 7, MongoDB 3, Intellipaat SQL 1. Unmatched: **0**. Missing portfolio records: **0**. Conflicts: **0**.
- Copied into the existing slug-specific `certificate.pdf` paths using exclusive creation. All originals remain unchanged; source/destination SHA-256 hashes agree. Rerunning `node scripts/integrate-certificates.mjs` confirmed all 23 as already present without overwrite.
- Existing credential references and availability manifest already support these paths. No files under `src/`, UI/design, hero, projects, animations, dependencies, routing or deployment configuration were edited.
- Content-reviewed titles, printed dates, four readable credential IDs, extracted text and hashes are recorded in `scripts/certificate-matches.json` and `certificate-integration-report.json`. Unknown dates/IDs are not inferred; Intellipaat's printed date remains explicitly an issue date. Existing UI metadata remains unchanged because the requested application changes are limited to asset references.
- Remaining: Oracle Cloud Infrastructure 2025 Certified Generative AI Professional certificate; optional Intellipaat Data Science enrollment/progress evidence for ongoing training. No final Data Science certificate is requested or claimed. All 25 certificate image slots remain optional.
- Updated `ASSET_CHECKLIST.md` and `ASSET_FOLDER_GUIDE.md` with current statuses, mappings and repeatable organization instructions. Current whole-project inventory: 108 registered paths, 26 available, 82 absent (60 images + 22 PDFs), including the previously supplied portrait, résumé and offer letter.
- Validation: `npm run typecheck` passed; `npm run build` passed (existing large 3D chunk warning only). `npx playwright test tests/learning.spec.ts`: **7 passed (1.4 minutes)**, including every credential route, issuer/type filters, mobile/keyboard checks and evidence controls. Production preview (`PORTFOLIO_PREVIEW=1`, same suite filtered to `every credential`): **1 passed (32.3 seconds)**, covering all 25 routes and all 23 PDFs again against the compiled site.
- Every supplied PDF returned HTTP 200 with `application/pdf` and a PDF header; downloaded bytes matched both the source and organized copy. All preview controls worked; real new-tab navigation returned the PDF. Headless Chromium's native PDF viewer uses an internal `about:blank` URL, so that assertion checks the actual navigation response rather than browser-internal viewer URLs. Native PDF drawing on physical browsers was not manually inspected.
- Final SHA-256 comparison confirmed **all 103 original source/public/configuration files unchanged**, including every original PDF; the only new public files are the 23 organized copies. All 108 checklist rows match physical availability (26 available). Original, destination and built-copy hashes match for every certificate. Local validation summary: `test-results/certificate-validation.json`.
- Updated the existing credential detail test to check actual PDF availability, HTTP 200/application-pdf responses, preview iframe controls, real new-tab opening, and native downloads with byte-hash equality. The two missing documents retain their existing absent-file state.
- No deployment or GitHub push performed.

The implementation and verification sections below describe earlier work and its historical asset availability. The November 26 inventory and results above supersede their original missing-file counts.

## Completed implementation

- React, TypeScript, Vite, Tailwind, Three.js, React Three Fiber, Drei, GSAP/ScrollTrigger, Lucide, and React Router foundation.
- Local fonts and centralized design tokens.
- Short, skippable introduction with reduced-motion and session handling.
- Desktop and keyboard-accessible mobile navigation for all eight destinations.
- Editorial hero with real interactive computation lattice, lazy loading, error boundary, and static fallbacks.
- Dedicated local portrait slot and intentional unavailable state.
- Project, About exploration, résumé availability, email, and social actions.
- About storytelling, three interests, supplied education, graduation, and CGPA.
- Experience timeline and four reusable detail views at `/experience/:slug`.
- Five featured projects, fourteen case-study routes, and a searchable project collection.
- Technical Skills with five disciplines, selectable technologies, and project/experience context.
- Credential browser and 25 detailed credential/learning records, with issuer/type/search controls.
- Microsoft Learn profile snapshot and seven learning completion records.
- Robotics, Leadership & Awards, Hackathons, and 17 milestone detail records.
- Reusable image galleries, on-demand PDF evidence previews, file availability states, and a 404 page.
- Completed Contact with functional mailto, supplied GitHub/LinkedIn links, local résumé access/availability, and return navigation.
- Separated factual content and reusable components.
- Supporting asset directories and project documentation.

## Verification

- Dependencies installed successfully; npm reported zero vulnerabilities at installation.
- All direct package versions are pinned; `npm ci --dry-run --ignore-scripts --offline` confirmed that the manifest and lockfile agree.
- `npm run build` passed, including strict TypeScript compilation.
- The Vite development server served HTTP 200 at `http://127.0.0.1:5173/`.
- All 46 Chromium/Playwright scenarios pass, including all earlier regression checks, 18 axe page scans, content validation, and Contact/performance/responsive checks. Detailed final results are recorded below.
- Responsive coverage spans 320, 390, 760, 768, 1024, 1366, 1440, 1920, and 2560 pixels across the combined suite; not every route is tested at every size.
- Confirmed intro dismissal, no replay on internal navigation, résumé availability messaging, portrait placeholder, email link, and all eight navigation destinations.
- Reduced motion skips the introduction, serves the static lattice, and avoids loading the 3D module.
- Visually reviewed desktop and mobile captures, including the rendered interactive lattice; corrected its camera orientation during review.
- Captures are generated in `test-results/` by the browser tests.
- Strict TypeScript and the production build pass after final integration. Historical per-phase results below describe their corresponding implementation stage.

## Known limitations

- The real portrait and résumé have not been supplied. Their intentional placeholder/availability states remain active.
- Experience photographs and supporting documents have not been supplied. The RAS starting month/duration and CIA Club calendar dates remain unconfirmed.
- Credential PDFs/images, achievement photographs/records, completion dates, credential IDs, and credential/Microsoft Learn verification/profile URLs have not been supplied.
- Real project media, repository/demo URLs, measured results, and some technical/contribution details have not been supplied. Concept diagrams and the Desk Buddy enclosure are labeled as illustrative.
- The shared lazy 3D runtime is about 920 kB minified (243 kB gzip); Vite reports a chunk-size warning. Scene code is split into separate chunks. Rendering uses on-demand frames, capped DPR, and off-screen canvas unmounting; the page content remains independent of WebGL.
- Three.js emits an upstream `Clock` deprecation warning through the current React Three Fiber version; it does not interrupt rendering.
- Browser verification uses Chromium on Windows. Firefox, Safari, and physical mobile devices have not been checked.
- No form backend, analytics, deployment configuration, or remote service is included.

## Remaining work — deliberately outside this phase

- Add genuine credential/milestone evidence, completion dates, and verification links; confirm unspecified competition/membership dates.
- Add named Coursera, Other Training, or individual badge records only when supplied.
- Add genuine project media, repository/demo links, documented individual contributions, development accounts, and evaluation/results when supplied.
- Add the real portrait and verified résumé.
- Add genuine experience photographs/documents and confirm the remaining period details when available.
- Optional owner review of the final local site before any separately authorized deployment.

## Constraints

Local-only project. No deployment, remote repository, or code push. No Vercel configuration. No invented professional claims or stock portrait. Missing evidence is explicitly identified.

## Experience implementation

- Added all four supplied entries with factual periods, organizations, responsibilities, capabilities, and related events/projects.
- Preserved the distinction between Atria University and Atria Institute of Technology.
- RAS starting month and duration remain unconfirmed; CIA Club uses the supplied fourth-semester period.
- EDITH 1.0 participation is explicitly user-reported (180+ students), with no attendance evidence claimed.
- Internship work is distinguished from personal technical projects.
- Added a scroll-animated timeline, reduced-motion fallback, direct detail routes, native keyboard-accessible links, timeline return anchors, next navigation, and invalid-slug handling.
- Added reusable `ExperienceDetail` and `ExperienceAttachment`, typed content, image/PDF availability detection, missing-material descriptions, and image-error handling.
- No photographs, offer letter, event records, or certificates have been fabricated. All current experience asset slots remain unavailable until real files are supplied.
- No new dependencies and no unnecessary changes to previously completed sections.

### Experience verification

- `npm run typecheck`: passed.
- Local `/experience` response: HTTP 200.
- `npm run build`: passed, including TypeScript compilation. The pre-existing lazy 3D bundle-size warning remains; no new build errors.
- `npx playwright test`: all eight scenarios passed (four Experience checks plus four foundation regression checks).
- Experience checks covered all four records, correct organizations/periods, user-reported EDITH participation, internship context, missing evidence without broken requests, direct links/reload/history, next/return navigation, unknown-slug handling, reduced motion, and keyboard entry.
- No horizontal overflow in timeline or detail layouts at 320, 390, 760, and 1024 pixels; desktop checked at 1440 pixels.
- Browser-intercepted synthetic fixtures verified image opening, image/PDF downloads, offer-letter labeling, and failed-image recovery. No fixture media was added to public evidence directories; the test harness is absent from the production build.
- Visually reviewed desktop timeline and mobile internship detail screenshots in `test-results/`.
- Local test server stopped after verification. Run `npm run dev` to view `/experience` again. No deployment or code push.

## Projects implementation

- Added five featured projects in the supplied order with alternating description placement on the desktop horizontal track.
- Added ScrollTrigger pinning, vertical-scroll-linked horizontal motion, restrained perspective, direct/previous/next controls, keyboard reveal, and hash-based return to a selected project.
- Desktop enhancement requires at least 1100×720, a fine pointer, hover, and no reduced-motion preference. Other environments use a readable vertical flow. The initial layout also works without the pin enhancement.
- Pin wrapper cleanup runs during layout cleanup before React removes the route, resolving the navigation issue found during verification.
- About and Experience animation cleanup now also runs during layout cleanup, preventing outgoing triggers from being refreshed against cleared refs. This is the only necessary change to their implementation; their content, styling, and motion are preserved. The desktop regression check explicitly rejects GSAP scope warnings.
- Added original labeled concept diagrams. The new R3F scene is limited to an illustrative Desk Buddy enclosure, with demand rendering, viewport gating, capped DPR, and static/WebGL fallbacks. Voice hardware is not represented as completed.
- Added all nine additional projects to a searchable/filterable fourteen-project collection.
- Added unique `/projects/:slug` routes and a reusable case-study structure with project-specific overview, problem, objectives, stack, architecture scope, implementation, challenges, contributions, evaluation, results, media, and code/demo availability.
- CoreLink includes the supplied multi-role, screening, semantic matching, scoring, interview, authentication, authorization, and logging scope.
- Water-system completion is labeled user-reported; the five-member team, sixth semester, approximate March–May 2026, and college support are retained. No ratings or hardware specifications are invented.
- Desk Buddy remains a personal project, with speaker, microphone, and amplifier functionality labeled planned. It is distinct from internship responsibilities.
- Unknown datasets, individual tasks, implementation specifics, results, and URLs remain explicitly unspecified. Additional projects are not given invented frameworks or outcomes.
- Added native View Transition enhancement with normal-link and reduced-motion fallbacks, full project previous/next navigation, and return links.
- Added multi-image galleries with thumbnail selection, scoped arrow keys, native modal enlargement, Escape/focus restoration, missing-file filtering, and failed-image recovery.
- Updated factual master, design guide, README, and media instructions. No new dependencies and no deployment.

### Projects verification

- `npm run typecheck`: passed.
- `npm run build`: passed; only the shared 3D runtime size warning remains.
- Local `/projects`: HTTP 200.
- Targeted desktop checks passed for scroll progression, alternating composition, direct selection, actual enclosure rendering, detail navigation/return, keyboard reveal, reduced-motion changes, and responsive pin cleanup.
- Targeted checks passed for all fourteen routes, unique factual content, media availability, reported/planned labels, project previous/next, and invalid-slug handling.
- Mobile search, filters, keyboard entry, and no-overflow checks passed at 320, 390, 760, 1024, 1440, and 1920 pixels with reduced motion.
- Browser-only synthetic media verified thumbnails, keyboard selection, modal enlargement, Escape, restored focus, and failed-image recovery. Fixture code/media are absent from production output.
- `npx playwright test`: all fourteen tests passed (approximately 1.4 minutes), including all existing foundation and Experience regressions and the explicit rejection of GSAP scope warnings. The final run has no stale-scope warnings; the known upstream Three.js Clock warning remains.
- The new WebGL-failure test confirms that the Desk Buddy illustration and project navigation remain usable without a rendering context.
- Reviewed desktop captures of the first/second alternating panels, the actual interactive enclosure render, and a mobile case study. Captures are in `test-results/`.
- No real project media or repository/demo URLs were fabricated. No production fixture code or media was introduced.
- Local test server stopped after verification. Run `npm run dev`, then open `/projects`. No deployment, remote repository, or code push.

## Skills, credentials, and achievements implementation

- Implemented all six requested areas using the existing visual language and navigation structure.
- Added the full supplied skills inventory, additional known project technologies, selectable project context, and mobile context links. No proficiency percentages or rankings.
- Added 25 credential/learning records: 12 Infosys, 2 Intellipaat, 3 MongoDB, 7 Microsoft Learn, and 1 Oracle.
- Kept professional certification, course certificates, Microsoft Learn completions, learning badges, and ongoing training distinct. The Learning Badge type is ready for actual named records, without inventing any from aggregate totals.
- Kept Coursera and Other Training categories available with descriptive empty states.
- Added a dedicated Microsoft Learn view with owner-reported 26 badges, 7 trophies, Level 7, and seven learning completions. No live profile verification or capture date is asserted.
- Added 17 milestone records, including 14 robotics records, 5 records in Leadership & Awards, and Paytm AI Hackathon participation. Category views overlap where appropriate; these are not separate counts of unique achievements.
- Preserved the reported first prize at Atria Institute of Technology without assigning it to any undated city/university participation record.
- Kept Vigyanrang 2.0 Robo-Soccer dated April 24, 2026, distinct from the earlier Cultural Committee work. Individual role and event outcome are not invented.
- Retained CIA Club/IEEE RAS context and existing experience links; kept IEEE Student Membership dates/current status unspecified.
- Added a reusable evidence viewer with genuine-file detection, multi-image gallery support, native enlargement, on-demand PDF preview, and open/download links. No certificate or award evidence has been generated.
- Reused existing gallery behavior through an optional context label; no visual/interaction changes to the existing project gallery default.
- Added shared record/header/empty-state components and coordinated reduced-motion-aware GSAP entrances with layout cleanup.
- Lazy-loaded new section/detail route components and their shared styles. Main JavaScript is approximately 455 kB minified (151 kB gzip), below the previous phase's approximately 462 kB. The existing shared 3D-runtime size warning remains.
- Updated factual master, design reference, README, and four credential/achievement asset guides. No dependencies or deployment added.

### Current-phase verification

- `npm run typecheck`: passed.
- `npm run build`: passed after route splitting, including strict TypeScript compilation. Only the shared 3D-runtime chunk-size warning remains.
- New-page HTTP check: `/credentials` returned 200.
- Targeted checks passed for all 25 credential routes, all 17 milestone routes, mobile layouts/keyboard entry, skills context, Microsoft Learn metrics/types, credential filters, dates/outcomes, and related work.
- Corrected the filter select's accessible name and the test's expected robotics count during review.
- Synthetic browser-only media verified gallery selection/enlargement, PDF preview activation/hiding, download behavior, and new-tab file links. No test media was added under public evidence folders.
- Production output contains no synthetic learning-evidence test fixtures.
- `npx playwright test`: all 21 tests passed (approximately 2.1 minutes), including every pre-existing regression scenario.
- Covered all 25 credential detail routes, all 17 milestone details, Microsoft Learn snapshot/type accuracy, known/unknown dates, issuer/type/search filters, empty categories, ongoing training, related project/experience links, keyboard activation/focus, PDF controls, and image galleries.
- No horizontal overflow on tested new index/detail routes at 320, 390, 760, and 1024 pixels. Existing responsive checks also continue through 1920 pixels.
- Visually reviewed the desktop Skills and Microsoft Learn pages and a mobile credential detail. Captures are in `test-results/`.
- No new runtime/scope warnings were observed. Existing upstream Three.js Clock deprecation and shared 3D-runtime build-size warning remain documented.
- Local verification server stopped. Run `npm run dev`, then open `/skills`, `/credentials`, or `/achievements`. No deployment, remote repository, or code push.

## Final integration and QA — November 24, 2026

### Completed sections and working interactions

Opening, Hero, About, Experience, Projects, Project Case Studies, Skills, Certifications/Credentials, Microsoft Learn, Robotics, Leadership & Awards, Hackathons/Achievements, and Contact are integrated. Existing editorial layout, typography, palette, content, and working interactions are retained.

- Contact now has the real `mailto:ganeshdonawad007@gmail.com`, supplied GitHub/LinkedIn profile URLs, résumé access, and project/home return links. No form, backend, or external messaging service was added.
- The local résumé action downloads `/documents/ganesh-donawad-resume.pdf` when a genuine PDF is present. Its current absence is explicit, with an email request action. No résumé or certificate was fabricated to make a button appear functional.
- Desktop navigation, keyboard/touch mobile disclosure, Escape/focus containment, skip link, section anchors, all detail links, previous/next/return controls, filters/search, skill context, and invalid-route recovery work.
- Image galleries support thumbnails, arrow keys, enlargement, Escape, and focus restoration. Supplied PDFs activate on-demand previews and native open/download controls. Browser-only fixtures exercise these branches without introducing public evidence.
- Resizing an open mobile menu to desktop releases scroll locking. Lazy-loaded anchor targets receive correct scrolling/focus; changing motion preference preserves position. Lazy-route download failure leaves navigation usable and offers reload.
- Existing GSAP setup/cleanup, opening dismissal, horizontal pin removal, route transitions, reduced motion, WebGL fallbacks, and touch scrolling over the scene were checked. Abandoned Contact placeholder rendering was removed; the working 404 remains.
- Secondary text contrast was corrected within the olive palette. A missing intermediate heading in the Hackathons view was added for screen-reader hierarchy. Visual review also corrected the second Contact link's inherited desktop border/padding on mobile.

### Performance review

The existing lattice uses instanced nodes; both scenes use modest geometry, no downloaded textures, capped DPR, on-demand rendering, and off-screen canvas removal. Desk Buddy scene JavaScript now waits until the illustration is near the viewport. Reduced motion avoids scene loading/rendering. Its rendering settles after interaction rather than running continuously. Horizontal depth updates use cached measurements and quick setters; event handlers, observers, frames, GSAP contexts, and pin wrappers have cleanup. Learning/detail/Contact routes remain lazy-loaded, images are lazy where appropriate, and PDF embeds open on demand.

The built entry is approximately 301 kB minified / 92 kB gzip, with a separate GSAP/ScrollTrigger chunk of 153 kB / 59 kB gzip. The shared deferred Three/R3F runtime remains approximately 920 kB / 243 kB gzip; the build warning is retained rather than hidden. This is a remaining bundle optimization opportunity, not a failed build.

### Project routes

Every route below supports direct loading and project-specific content, with previous/next/collection navigation:

| Project | Route |
| --- | --- |
| CoreLink | `/projects/corelink` |
| Water Monitoring | `/projects/water-monitoring` |
| Customer Churn Prediction | `/projects/customer-churn` |
| Object Detection using YOLO | `/projects/yolo-object-detection` |
| ESP32-S3 Desk Buddy | `/projects/esp32-desk-buddy` |
| Pest Classification using CNN | `/projects/pest-classification-cnn` |
| Early Detection of Malaria using CNN | `/projects/malaria-detection-cnn` |
| Netflix Content Analysis & Recommendation | `/projects/netflix-analysis-recommendation` |
| COVID-19 Analysis & Forecasting | `/projects/covid-analysis-forecasting` |
| Web Scraping with Python | `/projects/web-scraping-python` |
| Socio-Economic Analytics Dashboard | `/projects/socio-economic-dashboard` |
| Mini Drone Development | `/projects/mini-drone` |
| Micro-Mouse Robot | `/projects/micro-mouse` |
| Line Follower Robot | `/projects/line-follower` |

Other routes: `/`, `/#home`, `/#about`, `/experience`, `/experience/:slug`, `/skills`, `/credentials`, `/credentials/:slug`, `/achievements`, `/achievements/robotics`, `/achievements/leadership`, `/achievements/hackathons`, `/achievements/microsoft-learn`, `/achievements/:slug`, and `/contact`.

### Content validation and remaining placeholders

All master records are represented: **14 projects, 4 experience records, 25 credentials/learning records, and 17 distinct milestones**, plus the complete skill inventory, education, supplied contact information, and Microsoft Learn snapshot. Milestone categories overlap; category counts are not additional unique achievements. User-reported participation/completion/awards remain labeled. Planned Desk Buddy audio, internship versus personal work, course versus professional credentials, and unknown dates/results remain distinct. No additional college names, metrics, demo URLs, prizes, or completion evidence were invented.

There are **108 registered future asset slots**, all currently absent:

| Area | Images missing | PDFs missing |
| --- | ---: | ---: |
| Profile / résumé | 1 | 1 |
| Projects | 14 | 0 |
| Experience | 4 | 4 |
| Credentials / learning | 25 | 25 |
| Achievements / involvement | 17 | 17 |
| Total | 61 | 47 |

These are optional slots, not evidence that the files exist or that every record necessarily has a certificate. Exact supporting paths and accurate labels are documented in the README files under `public/images/` and `public/documents/`. The internship slot is specifically `public/documents/experience/beyonders-studio/offer-letter.pdf`, accurately labeled **offer letter**, never completion certificate. The portrait and résumé paths are `public/images/profile/ganesh-profile.jpg` and `public/documents/ganesh-donawad-resume.pdf`. Local manifests suppress links/requests to missing files; adding genuine files requires rebuilding production output.

Still needed from the owner: real media/documents; RAS start and unspecified club/competition/membership dates; credential completion dates/IDs and verification URLs; Microsoft Learn profile verification/capture date; project repository/demo URLs; documented architecture details, individual contributions, development challenges, testing, and measured results where missing. Coursera, Other Training, and named learning-badge categories remain descriptive empty states until actual records arrive. Concept graphics remain explicitly illustrative.

### Verification results and limits

- `npm run typecheck`: passed, with strict TypeScript and unused import/parameter checks.
- `npm run build`: passed. Only the known deferred 3D chunk-size warning remains.
- `npx playwright test`: **46 passed in approximately 3.3 minutes**. All earlier regressions pass, including every project/experience/credential/milestone detail route.
- Axe scans of **18 representative pages** found no violations for the configured WCAG A/AA and best-practice rules after contrast corrections. This is automated coverage, not a claim of full WCAG conformance.
- Responsive layouts cover phone, tablet, laptop, desktop, and large-monitor sizes through 2560 px. Checks include no horizontal page overflow, portrait placement, detail layouts, touch-primary vertical projects, and actual touch scrolling across WebGL.
- Keyboard entry, focus indicators, native dialog Escape/focus restoration, PDF controls, image failures, missing assets, 404s, intro timing, route titles, reduced motion, deferred 3D requests, idle rendering, and trigger cleanup pass.
- Local production-preview smoke: **7 passed**, covering built-site navigation, all 14 project routes, all 25 credential routes, all 17 milestone routes, mobile behavior, opening, actual lattice rendering, and WebGL failure recovery.
- The asset inventory and final responsive capture checks were rerun after improving test synchronization. Screenshots and machine-readable axe/asset reports are under `test-results/`; they are local generated artifacts. Final Home and Contact desktop/mobile captures were visually reviewed.
- After the final mobile Contact spacing correction, the production build passed again and all three targeted Contact accessibility/interaction/responsive checks passed.
- Production output was checked for synthetic résumé/evidence fixture markers; none are present. The only new package is pinned development-only `@axe-core/playwright`; installation reported zero vulnerabilities.
- No lint script is configured. No unresolved application runtime errors or GSAP scope warnings were found. The existing upstream Three.js Clock deprecation remains non-blocking.
- Chromium on Windows with viewport/touch emulation is verified. Safari, Firefox, physical devices, and manual screen-reader testing remain unverified. External account availability and actual email delivery were not asserted; provided profile targets and `mailto` wiring were checked.

### Local run instructions and delivery

```sh
npm ci
npm run dev
# Open the Local URL printed by Vite, normally http://localhost:5173
npm run typecheck
npm run build
npm run preview
```

For browser QA: `npx playwright install chromium`, then `npm run test:e2e`. For the built-site smoke checks in PowerShell:

```powershell
$env:PORTFOLIO_PREVIEW='1'
npx playwright test tests/portfolio.spec.ts tests/projects.spec.ts tests/learning.spec.ts --grep 'desktop story|mobile navigation|direct project detail|WebGL failure|all fourteen|every credential|all achievement details'
Remove-Item Env:PORTFOLIO_PREVIEW
```

Keep full fixture tests on the dev server; preview mode is for the selected production-compatible smoke scenarios. Verification servers were stopped after QA. The code is complete for the requested integration scope; genuine content/evidence additions and documented platform checks remain. No deployment, GitHub push, or Vercel configuration was performed.
