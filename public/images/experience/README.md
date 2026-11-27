# Experience photographs

No photographs have been supplied. Do not add stock images or fabricated evidence.

The following optional slots are registered in `src/data/experience.ts`:

| Path relative to this directory | Purpose |
| --- | --- |
| `cultural-committee/outreach.jpg` | Vigyanrang promotional outreach |
| `cia-club-robotics/robotics.jpg` | CIA Club robotics exploration |
| `ieee-ras/edith-1-event.jpg` | EDITH 1.0 event photograph |
| `beyonders-studio/prototype.jpg` | Approved internship design/prototype photograph |

Add real, appropriate images at these paths, or update the attachment records with accurate labels and alt text. JPG, JPEG, PNG, WebP, and AVIF are supported. Additional photographs can be added to each record's `photographs` array. Keep public URLs under `/images/experience/`.

Only files that exist at build time receive open/download links. Missing files render descriptive placeholders; failed image requests render an unavailable state. Rebuild production output after adding files. Do not include material that should not be publicly served: everything in `public/` is accessible to visitors.
