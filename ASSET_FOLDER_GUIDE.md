# Portfolio asset folder guide

Updated: November 26, 2026. Root: `Z:\PORTFOLIO`. The tree uses existing application paths. The certificate integration created 23 slug folders and copied genuine PDFs into them; flat originals were preserved. Of 108 registered asset paths, 26 are available and 82 remain absent. No design or application source changed.

## Certificates are already organized automatically

The discovered source is `Z:\PORTFOLIO\public\documents\certifications` (23 PDFs directly inside it). All 23 have been inspected and copied to their corresponding existing `public/documents/certifications/<credential-slug>/certificate.pdf` paths. **No manual folder creation or renaming is needed for these files.** Original PDFs remain available under their original filenames.

Run `node scripts/integrate-certificates.mjs` to repeat the reviewed organization safely. It preserves originals, never overwrites destination PDFs, checks exact file hashes, tolerates case/punctuation/spacing variations in reviewed filenames, and reports unmatched files, changed source bytes, missing records and conflicts. It requires Node 22.18+ (current environment: Node 24), with no added npm dependencies. New documents need a content review before they can be added to `scripts/certificate-matches.json`; a filename alone cannot authorize a match.

See [ASSET_CHECKLIST.md](ASSET_CHECKLIST.md#certificate-integration--november-26-2026) for all 23 original-to-destination mappings and [certificate-integration-report.json](certificate-integration-report.json) for hashes, printed dates, IDs and source content. The existing `src/data/credentials.ts` references and `src/utils/learningAssets.ts` glob already connect these paths, so no UI or asset-reference edits were necessary. Rebuilding activates the copies in production output. Original PDF contents/orientation are unchanged.

Remaining credential destinations:

- `public/documents/certifications/oracle-generative-ai-professional-2025/certificate.pdf`: genuine Oracle certificate still needed.
- `public/documents/certifications/intellipaat-data-science/training-record.pdf`: optional enrollment/progress evidence for ongoing training; no completion certificate is claimed.

There are no unmatched supplied PDFs or missing course records. Optional certificate image previews are not required for PDF preview, open or download. Coursera/Other Training have no named records requiring uploads.

## Open these folders first

| Folder to open | Exact file to put inside | Format | Current support |
| --- | --- | --- | --- |
| `Z:\PORTFOLIO\public\images\profile` | `ganesh-profile.jpg` | Real JPG photo, suggested 800 × 1000 px | Already supported; replaces the portrait placeholder. |
| `Z:\PORTFOLIO\public\documents` | `ganesh-donawad-resume.pdf` | Updated genuine PDF résumé | Already supported; activates the Hero/Contact native download. |
| `Z:\PORTFOLIO\public\images\projects\<project-slug>` | `overview.webp` | Real WebP screenshot/photo | Registered per project; all 14 concrete slugs appear below. |
| `Z:\PORTFOLIO\public\documents\certifications\<credential-slug>` | `certificate.pdf` | Original genuine PDF | 23 PDF copies integrated; Oracle missing; ongoing Intellipaat training-record.pdf optional. No image conversion needed. |
| `Z:\PORTFOLIO\public\images\certifications\<credential-slug>` | `certificate.webp` | Optional genuine WebP certificate image | Registered except ongoing Intellipaat: training-record.webp. A PDF alone is fine. |
| `Z:\PORTFOLIO\public\documents\experience` | See each exact subfolder/file below | Genuine PDFs | Offer/event/club records; not assumed completion certificates. |
| `Z:\PORTFOLIO\public\images\experience` | See each exact subfolder/file below | Genuine JPG photographs | Already supported with the current paths. |
| `Z:\PORTFOLIO\public\documents\achievements\<milestone-slug>` | `record.pdf` | Genuine PDF record matching that event/award/membership | Already supported; generic filename does not establish document type. Label accurately. |
| `Z:\PORTFOLIO\public\images\achievements\<milestone-slug>` | `photo.webp` | Genuine WebP photograph or properly labeled supporting image | Already supported; 17 concrete slugs below. |

Angle-bracket placeholders in this introductory table are replaced by the exact existing slugs in the tree and checklist. These are not new filename guesses. **Do not put the résumé in documents/resume, certificates in documents/certificates, internship files in documents/internship, or awards in documents/awards:** those example structures are not referenced by this application.

## Exact existing upload structure

Every leaf name below comes directly from the current data records. All personal files are optional for rendering, and PDF/image alternatives do not both have to be supplied. The same genuine evidence may be relevant to experience and achievement views; those views currently register separate paths. Records within one compatible manifest scope can reference the same physical file by updating their data. However, the Experience and Achievement manifests do not overlap: sharing a single file across those two areas would require a future helper change, or a copy at both currently registered paths. This certificate integration makes neither change. Credentials and Achievements already share a combined manifest.

```text
public/
  favicon.svg                                  [AVAILABLE]
  images/
    profile/
      ganesh-profile.jpg
    projects/
      corelink/
        overview.webp
      water-monitoring/
        overview.webp
      customer-churn/
        overview.webp
      yolo-object-detection/
        overview.webp
      esp32-desk-buddy/
        overview.webp
      pest-classification-cnn/
        overview.webp
      malaria-detection-cnn/
        overview.webp
      netflix-analysis-recommendation/
        overview.webp
      covid-analysis-forecasting/
        overview.webp
      web-scraping-python/
        overview.webp
      socio-economic-dashboard/
        overview.webp
      mini-drone/
        overview.webp
      micro-mouse/
        overview.webp
      line-follower/
        overview.webp
    experience/
      cultural-committee/
        outreach.jpg
      cia-club-robotics/
        robotics.jpg
      ieee-ras/
        edith-1-event.jpg
      beyonders-studio/
        prototype.jpg
    certifications/
      infosys-ai-first-software-engineering/
        certificate.webp
      infosys-prompt-engineering/
        certificate.webp
      infosys-gpt3-developers/
        certificate.webp
      infosys-openai-gpt-models/
        certificate.webp
      infosys-ai-for-all/
        certificate.webp
      infosys-generative-ai-for-all/
        certificate.webp
      infosys-introduction-nlp/
        certificate.webp
      infosys-identity-governance/
        certificate.webp
      infosys-network-security/
        certificate.webp
      infosys-security-standards/
        certificate.webp
      infosys-introduction-cyber-security/
        certificate.webp
      infosys-information-security/
        certificate.webp
      intellipaat-microsoft-sql/
        certificate.webp
      intellipaat-data-science/
        training-record.webp
      mongodb-basics/
        certificate.webp
      mongodb-atlas/
        certificate.webp
      mongodb-document-model/
        certificate.webp
      microsoft-manage-secure-power-bi/
        certificate.webp
      microsoft-data-analytics/
        certificate.webp
      microsoft-dax-semantic-models/
        certificate.webp
      microsoft-model-power-bi/
        certificate.webp
      microsoft-prepare-visualize-power-bi/
        certificate.webp
      microsoft-prepare-data-analysis/
        certificate.webp
      microsoft-design-reports/
        certificate.webp
      oracle-generative-ai-professional-2025/
        certificate.webp
    achievements/
      robo-soccer-first-prize/
        photo.webp
      robo-soccer-tumakuru/
        photo.webp
      robo-soccer-mangaluru/
        photo.webp
      robo-soccer-coimbatore/
        photo.webp
      robo-soccer-presidency-university/
        photo.webp
      robo-sumo-coimbatore/
        photo.webp
      robo-sumo-presidency-university/
        photo.webp
      cia-robotics-club/
        photo.webp
      ieee-ras-leadership/
        photo.webp
      ieee-student-membership/
        photo.webp
      edith-1/
        photo.webp
      vigyanrang-2-robo-soccer/
        photo.webp
      cultural-committee-promotion/
        photo.webp
      paytm-ai-hackathon/
        photo.webp
      mini-drone/
        photo.webp
      micro-mouse/
        photo.webp
      line-follower/
        photo.webp
  documents/
    ganesh-donawad-resume.pdf
    experience/
      cultural-committee/
        event-record.pdf
      cia-club-robotics/
        club-record.pdf
      ieee-ras/
        edith-1-record.pdf
      beyonders-studio/
        offer-letter.pdf
    certifications/
      infosys-ai-first-software-engineering/
        certificate.pdf
      infosys-prompt-engineering/
        certificate.pdf
      infosys-gpt3-developers/
        certificate.pdf
      infosys-openai-gpt-models/
        certificate.pdf
      infosys-ai-for-all/
        certificate.pdf
      infosys-generative-ai-for-all/
        certificate.pdf
      infosys-introduction-nlp/
        certificate.pdf
      infosys-identity-governance/
        certificate.pdf
      infosys-network-security/
        certificate.pdf
      infosys-security-standards/
        certificate.pdf
      infosys-introduction-cyber-security/
        certificate.pdf
      infosys-information-security/
        certificate.pdf
      intellipaat-microsoft-sql/
        certificate.pdf
      intellipaat-data-science/
        training-record.pdf
      mongodb-basics/
        certificate.pdf
      mongodb-atlas/
        certificate.pdf
      mongodb-document-model/
        certificate.pdf
      microsoft-manage-secure-power-bi/
        certificate.pdf
      microsoft-data-analytics/
        certificate.pdf
      microsoft-dax-semantic-models/
        certificate.pdf
      microsoft-model-power-bi/
        certificate.pdf
      microsoft-prepare-visualize-power-bi/
        certificate.pdf
      microsoft-prepare-data-analysis/
        certificate.pdf
      microsoft-design-reports/
        certificate.pdf
      oracle-generative-ai-professional-2025/
        certificate.pdf
    achievements/
      robo-soccer-first-prize/
        record.pdf
      robo-soccer-tumakuru/
        record.pdf
      robo-soccer-mangaluru/
        record.pdf
      robo-soccer-coimbatore/
        record.pdf
      robo-soccer-presidency-university/
        record.pdf
      robo-sumo-coimbatore/
        record.pdf
      robo-sumo-presidency-university/
        record.pdf
      cia-robotics-club/
        record.pdf
      ieee-ras-leadership/
        record.pdf
      ieee-student-membership/
        record.pdf
      edith-1/
        record.pdf
      vigyanrang-2-robo-soccer/
        record.pdf
      cultural-committee-promotion/
        record.pdf
      paytm-ai-hackathon/
        record.pdf
      mini-drone/
        record.pdf
      micro-mouse/
        record.pdf
      line-follower/
        record.pdf
```

## Supported formats versus current filenames

| Consumer | Recognized extensions (lowercase) | Default expected filename / action |
| --- | --- | --- |
| Portrait | .jpg, .jpeg, .png, .webp | ganesh-profile.jpg. For another extension, change profile.portrait in src/data/portfolio.ts to the actual public URL. No AVIF/SVG portrait support in the current glob. |
| Résumé | .pdf | ganesh-donawad-resume.pdf directly under public/documents. No DOCX or nested résumé folder support. |
| Project galleries | .jpg, .jpeg, .png, .webp, .avif | overview.webp by default; other filename/extension needs an actual project.media entry. No PDF, SVG or video gallery records. |
| Experience attachments | .jpg, .jpeg, .png, .webp, .avif, .pdf | Use the concrete filename in the tree; set kind image/pdf consistently. Images open/download; PDFs open/download rather than embedded inline previews. |
| Credentials / achievements | .jpg, .jpeg, .png, .webp, .avif, .pdf | Use each evidence src and kind. PDFs support on-demand inline preview plus open/download. Image and PDF work independently. |
| Videos / audio / 3D model files | No external-file consumer implemented | No expected filename or registered upload folder. MP4/WebM are future video recommendations, not supported drop-in assets. Current 3D is code-native. |

Do not change a file extension without a real conversion. If you have an original PNG, keep it and update that data src instead of renaming PNG bytes to .webp. Keep existing PDF certificates as PDF; there is no need to make image duplicates. The UI may still truthfully say no image was supplied while its PDF controls work.

## How asset management already works

| Source/configuration | Purpose | How to add assets |
| --- | --- | --- |
| src/data/portfolio.ts | profile.portrait and profile.resume | Keep current exact defaults for no data changes, or change the URL to another supported actual file. |
| src/data/projects.ts | Each project.media array; optional repository/demo URLs | Add accurate src/alt/caption for extra images; provide actual repository/demo URLs when available. |
| src/data/experience.ts | Each photographs/documents array | Add correctly labeled image/pdf attachments with description/alt and matching kind. |
| src/data/credentials.ts | Credential constructor generates evidence defaults; credentials and verificationUrl | Drop files at generated defaults. For per-record extra evidence or a different extension, edit that record’s evidence array after construction or adapt the helper to accept an override. No component rewrite is needed. |
| src/data/milestones.ts | evidence(slug) generates photo.webp and record.pdf | Drop files at defaults; customize a specific evidence array for extra images, posters, card scans or PDFs. |
| src/utils/projectAssets.ts | Glob: /public/images/projects/**/*.{jpg,jpeg,png,webp,avif} | Filters project.media to real local images; scanning a folder does not create gallery entries. |
| src/utils/experienceAssets.ts | Glob: /public/{images,documents}/experience/**/*.{jpg,jpeg,png,webp,avif,pdf} | Activates registered real experience files. |
| src/utils/learningAssets.ts | Glob: /public/{images,documents}/{certifications,achievements}/**/*.{jpg,jpeg,png,webp,avif,pdf} | Activates registered credential/milestone evidence. |
| src/components/Portrait.tsx and ResumeAction.tsx | Dedicated profile and flat-document globs | Detect exact profile paths; render truthful fallback when absent. |

This is centralized content-driven asset management, distributed by area; no new manifest, directory restructure or component rewrite is required for supported photos/PDFs. A single universal manifest could be considered later, but is unnecessary for uploads and is not introduced for this integration. Unregistered videos, project PDFs, gallery SVGs and new explicit fields like credential IDs would need separately requested implementation work.

### Add a registered default for other assets

For the 23 reviewed certificate PDFs, use the automatic command above. For other assets:

1. Open the exact Windows folder from ASSET_CHECKLIST.md (create the displayed subfolder if absent).
2. Put the genuine file inside with the exact expected filename and correct encoded format.
3. Restart Vite if its existing manifest does not refresh automatically after a new file is added. Existing globs are evaluated at dev/build time; production output must always be rebuilt.
4. Check the associated detail route. Run npm run build when producing a refreshed local production build. Do not edit dist/ directly.

Public URL example: `Z:\PORTFOLIO\public\images\projects\corelink\overview.webp` maps to `/images/projects/corelink/overview.webp`. Data uses forward-slash public URLs without the public prefix or a Windows drive, even though files are copied using Windows paths.

### Add another genuine gallery image without component changes

The following is a **new registration example**, not an existing expected filename. Substitute your actual file name. In CoreLink’s media array in src/data/projects.ts:

```ts
// New entry only after the actual image exists in the CoreLink image folder:
{ src: '/images/projects/corelink/<actual-file-name>.png',
  alt: 'Accurate description of the real screenshot',
  caption: 'Accurate explanation of the supplied screenshot' }
```

Add extra experience photographs/documents the same way using their typed arrays. For credential or achievement evidence, use kind: 'image' or kind: 'pdf' and an accurate label in evidence. A genuine poster or membership card is labeled as such; it is not silently presented as an event photograph or prize certificate. Multiple registered images automatically enable the existing gallery controls.

## Evidence handling and empty categories

- Beyonders’ current offer belongs at `Z:\PORTFOLIO\public\documents\experience\beyonders-studio\offer-letter.pdf`. A genuine completion certificate needs a separate documents entry and accurate name/label; there is no existing expected completion filename.
- Intellipaat ongoing Data Science uses training-record.*. Do not place a fabricated final certificate there or mark the program completed without actual confirmation.
- Coursera and Other Training have no named records or expected files. Linux is only a skill. Supply actual credential details first; there is no Linux certificate path to fill. A verified Linux training record could use the current Other Training issuer category, with the real issuer explained in its record; a dedicated issuer label needs a later type/category change.
- Microsoft Learn’s seven existing completions use their exact credential slugs. The 26 badges/7 trophies/Level 7 snapshot is not an instruction to create 33 badge/certificate files. Aggregate profile evidence has no separate current slot.
- RAS leadership and IEEE Student Membership do not establish each other’s membership status. Provide appropriate dates and actual membership evidence rather than substituting unrelated documents.

For the full item-by-item status, issuer, verification state, project suggestions and priority table, read [ASSET_CHECKLIST.md](ASSET_CHECKLIST.md). The 108 registered paths in this tree match evaluated application data; 26 are available, including the 23 integrated certificates. The additional favicon is available. No design, UI, motion, application data or routing changes were made. No files were deployed or pushed.
