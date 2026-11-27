# Design reference

## Concept

“Intelligence, engineered.” An original editorial composition with generous space, strong typography, restrained technical details, and a computation lattice that connects the software and engineering narrative. The portrait has its own small, angled photographic mount and never overlaps the main name or the 3D scene.

## Tokens and typography

Central tokens: `src/styles/tokens.css`. Warm white `#f7f8f2`, charcoal `#23271f`, muted olive `#59654d`, electric lime `#d0f15c`, and a slightly darker About surface. Secondary text olives were darkened during contrast QA while preserving the palette, large display treatment, surfaces, spacing, and component composition. Space Grotesk handles expressive display type; Manrope handles body copy. Fonts are served locally through Fontsource. System monospace is reserved for secondary technical details. Tailwind v4 is integrated with Vite; composed component styles live in `src/styles/index.css`.

## Components and behavior

- `Navigation`: all eight destinations, active states, mobile disclosure, Escape support, focus containment, and scroll locking. Resizing into desktop navigation closes the disclosure and releases scroll locking.
- `Opening`: GSAP character reveal and upward exit, about 1.6 seconds; click or key immediately dismisses it. Session storage prevents repeat visits from replaying it. It never captures pointer events or locks page scrolling, and has a 1.8-second timeout plus a CSS visibility backstop. Reduced motion skips it. The 3D module loads after introduction completion so renderer setup cannot delay the opening.
- `Hero`: primary identity, concise introduction, project and résumé actions, About scroll action, real social links, and reserved portrait.
- `ComputationScene`: real React Three Fiber geometry; four connected 5×5 computation layers with instanced nodes. Pointer response settles and stops rendering. Orthographic framing adapts to the viewport. No remote assets, postprocessing, shadows, or continuous animation loop.
- `SystemFallback`: SVG diagram for reduced motion, WebGL failure, and lazy loading.
- `About`: readable narrative, three parallel engineering interests, and factual education details. ScrollTrigger moves the content slightly without hiding it.
- `Footer`: working email, contact route, and supplied social profiles.
- `Contact`: editorial conclusion, prominent email action, supplied social profile links, résumé availability/download, and return links. No form or backend. All main destinations are implemented; only unknown routes use the 404.

## Motion and accessibility

Semantic landmarks, one main heading per page, visible focus, a skip link, keyboard navigation, route titles, and reduced-motion support. No fake loading progress or cursor replacement. The hero remains usable while 3D JavaScript loads. Body text stays visible if animation is interrupted. Mobile uses a single-column flow and a smaller dedicated portrait.

## Replacing assets

Add the real portrait or résumé at the documented paths. Vite's asset globs detect availability without producing a missing-file network request. Rebuild after adding assets to a production bundle. The portrait has fixed dimensions to avoid layout shifts; an image load error also restores its placeholder.

## Experience extension

The existing warm-white/olive editorial system continues at `/experience`. A single vertical timeline connects generous, typographic entries instead of introducing another card grid. All four entries remain in the supplied order; unknown dates are not used to infer a chronology or ongoing status. A restrained GSAP ScrollTrigger progress line follows scrolling, and rows move slightly into place without hiding their text. Reduced motion renders a static, fully readable timeline.

`ExperiencePage` renders typed records from `src/data/experience.ts`. Native links open `/experience/:slug`. The reusable `ExperienceDetail` receives an experience record and renders role, organization, period, responsibilities, capabilities, related work, and supporting material. Detail views have direct URLs, route focus handling, next-experience navigation, and a return link to the corresponding timeline anchor. Invalid slugs use the established 404.

`ExperienceAttachment` supports image previews, full-size image links, PDF opening, and downloads. An eager local asset manifest prevents links to files that have not been supplied. Missing items get explicit, descriptive states; image loading failures restore an unavailable state. The internship offer-letter slot is accurately labeled and never presented as a completion certificate. Attachment instructions live in `public/images/experience/README.md` and `public/documents/experience/README.md`.

Styles are scoped to `.experience-*` in `src/styles/experience.css`. Desktop uses a period rail and content column; mobile uses a single reading column with the timeline line preserved. Buttons and native links remain keyboard accessible; no modal or extra keyboard gesture is required to read an entry. Existing Home, About, introduction, 3D, navigation, and footer behavior is retained.

## Projects extension

The original type, palette, spacing tokens, navigation, and footer continue at `/projects`. Five featured projects form a horizontal editorial sequence on desktops with a fine pointer, a viewport at least 1100px wide and 720px high, and no reduced-motion preference. Description placement alternates above/below each visual. Vertical scrolling translates the track with GSAP ScrollTrigger; visual perspective stays within 2.5 degrees and shallow depth. Previous/next and named project buttons offer direct selection. A skip link goes directly to the collection.

`useProjectShowcase` owns pinning, selection, keyboard reveal, hash return, responsive media matching, and cleanup. Pinning uses a layout-effect lifecycle so the wrapper is restored before React removes the route. Card geometry is cached at setup/refresh, and quick setters update restrained depth without repeated layout reads on every scroll frame. Small screens, short viewports, touch-primary devices, reduced motion, and the initial non-enhanced layout use a vertical flow with every project still readable. No wheel event is captured or prevented.

About and Experience scroll-animation setup/cleanup also use layout effects. This clears their outgoing triggers before the new pinned gallery refreshes and prevents stale-scope warnings during route navigation. Their content, layout, and animation behavior remain the same.

`ProjectVisual` supplies original code-native concept diagrams for recruitment, floating water detection, churn modeling, and object detection. Labels explicitly distinguish these from screenshots and measured results. `DeskBuddyScene` is the only new genuine 3D render: an illustrative enclosure with OLED-style expression and touch area. It does not depict completed audio. Its JavaScript is requested only near the viewport; it renders on demand, unmounts its off-screen canvas, caps DPR, and has SVG fallbacks for loading, WebGL errors, and reduced motion.

The full collection uses searchable/filterable editorial rows and includes all fourteen projects. `ProjectCaseStudy` renders shared structure with project-specific factual records: overview, problem, objectives, stack, architecture scope, implementation, challenges, contributions, evaluation, results, media, and code/demo availability. Scope/workflow maps are labeled according to evidence. Unknowns remain specific to the project. Previous/next navigation spans the full collection.

`ProjectLink` uses native View Transitions where supported for a brief shared-visual/root transition. It preserves modifier clicks, native links, keyboard activation, and reduced-motion behavior. Unsupported browsers navigate normally. Detail section links remain native hash anchors, and project titles remain contextual after section navigation.

`ProjectGallery` supports multiple images, thumbnails, previous/next, scoped arrow-key selection, native modal enlargement, Escape, and focus restoration. `projectAssets.ts` filters out unavailable files before rendering; failed images are removed without losing remaining content. Asset instructions are in `public/images/projects/README.md`. Styles are isolated in `src/styles/projects.css`; no dependencies or remote services were added.

## Skills, learning, and involvement extension

`src/styles/learning.css` continues the existing typography, warm-white/olive palette, borders, spacing tokens, and editorial hierarchy. New pages use shared `LearningHeader`, `RecordLink`, `RecordEmpty`, and `AchievementNavigation` components. They introduce no extra top-level navigation links or decorative 3D. Subsections are ordinary routes linked from the existing Credentials and Achievements destinations.

`SkillsPage` pairs five discipline rows with selectable technology buttons and a project-context panel. It links only supplied project-stack/evaluation context and provides the documented CAD internship connection. Additional tools come from existing project records. Desktop keeps context beside the skills; mobile provides links back to the context panel after a selection. There are no proficiency percentages, rankings, or skill progress bars.

`CredentialsPage` has issuer navigation, search, type filtering, and a restrained Oracle spotlight. It preserves seven issuer categories, including honest empty states for Coursera and Other Training. `CredentialDetail` distinguishes issuer, completion date, type, record status, title-derived topic labels, verification availability, and real evidence. Microsoft Learn completions have their own type so course/path completions are not mislabeled as paid professional certifications or individual badges. Ongoing data science training does not claim final completion. Oracle's title year is not inferred as its date.

`MicrosoftLearnPage` displays an explicitly owner-reported snapshot (26 badges, 7 trophies, Level 7) and the seven supplied learning titles. No individual badge records, capture date, live profile URL, or verification status are fabricated.

`MilestonesPage` powers the all-records, Robotics, Leadership & Awards, and Hackathons views. `MilestoneDetail` presents the actual category, context, known or unknown date, recorded outcome, explanation, evidence, and related experience/project routes. A single reported first-prize spotlight is distinguished from participation, membership, organizing contributions, and project exploration. The dated April 24, 2026 event is not used to date another record. Cultural promotion remains participation rather than an invented leadership title.

`EvidenceViewer` and `learningAssets.ts` support genuine certificate/achievement images and PDFs. Existing local files activate galleries, enlargement, and open/download links; PDF embedding is on demand with alternate file links. Missing material receives descriptive states without requests to absent files. `ProjectGallery` accepts an optional context label for credential/achievement use; default project behavior is unchanged. Test fixtures do not become portfolio evidence.

`useSectionReveal` coordinates restrained vertical entrance motion using GSAP/ScrollTrigger and layout cleanup. Text is never hidden by opacity, reduced motion bypasses animation, and filters remain usable throughout. Existing main sections, navigation, project pinning, and 3D scenes retain their implementation and behavior.

Skills/Credentials/Achievements/Contact route components and their styles load on demand through a shared Suspense outlet. Navigation and the existing page shell remain available during loading. A route error boundary offers reload and leaves navigation available if a lazy import fails.

## Final integration behavior

`RouteEffects` handles page titles, route focus, scroll reset, and delayed hash targets after lazy route loading. A bounded observer waits for the target, then disconnects; navigation/unmount also clears observers, timers, and frames. Changing only the reduced-motion preference does not reset scroll position or replace a detail title.

`ResumeAction` serves a native download from `/documents/ganesh-donawad-resume.pdf` only if the local asset manifest contains that file. Otherwise Contact explains that the PDF has not been added and provides an email request action. The compact Hero disclosure retains Escape support and accurate availability text.

Automated QA uses Playwright plus development-only axe. Representative page scans include contrast, landmarks, headings, and accessible names. Existing native dialogs retain Escape, focus restoration, gallery controls, and alternate file actions. Automated checks supplement the documented browser/device limitations; they do not assert complete WCAG conformance.
