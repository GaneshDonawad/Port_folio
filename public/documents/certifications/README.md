# Credential documents

No credential PDFs or verification URLs have been supplied.

Registered document paths in `src/data/credentials.ts`:

- `<credential-slug>/certificate.pdf` for listed professional certifications, course completion certificates, and Microsoft Learn learning completions.
- `intellipaat-data-science/training-record.pdf` for the ongoing program. Do not label a training/enrollment record as completion evidence.

Only existing registered files activate preview, open, and download controls. PDF previews are opened on demand, with open/download links for browsers that cannot embed PDFs. Rebuild after adding real documents. All files in `public/` can be accessed by visitors.

Completion dates, IDs, and verification links belong in `src/data/credentials.ts` and must be supplied, not inferred. The year in the Oracle credential title is not an issue date. Microsoft Learn course/path completions remain distinct from professional certifications. An Intellipaat Microsoft SQL training record is not a Microsoft-issued professional certificate.
