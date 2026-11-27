# Experience supporting documents

No supporting documents have been supplied. The interface does not claim that these files exist.

Optional slots, relative to this directory:

- `cultural-committee/event-record.pdf`: a real supporting Vigyanrang event record.
- `cia-club-robotics/club-record.pdf`: a real supporting CIA Club record.
- `ieee-ras/edith-1-record.pdf`: a real EDITH 1.0 event or attendance record.
- `beyonders-studio/offer-letter.pdf`: the actual internship **offer letter**, if supplied.

The last slot is explicitly labeled “Internship offer letter.” It is not a completion certificate and does not verify completion. Do not substitute a fabricated certificate. If another genuine document is provided, add an accurately labeled record to `src/data/experience.ts` instead of reusing a misleading label.

Registered PDFs that exist at build time get open/download links. Absent documents have descriptive placeholders and no file link. Production output must be rebuilt after adding documents. Keep URLs under `/documents/experience/` and review which information you want to make public before adding files.
