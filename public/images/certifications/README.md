# Credential images

No certificate images or badge images have been supplied. Do not generate official-looking certificates or substitute stock evidence.

Every record in `src/data/credentials.ts` has an image slot:

- `<credential-slug>/certificate.webp` for listed completed credentials/learning records.
- `intellipaat-data-science/training-record.webp` for the ongoing program. This is a training record, not a final completion certificate.

Add only genuine images and accurate labels. JPG, JPEG, PNG, WebP, and AVIF are supported by the asset manifest; update `evidence` paths if using a different extension or additional images. Multiple images enable gallery selection and enlargement. Files become available only when present; absent files get descriptive states. Rebuild production output after adding assets.

Individual Microsoft Learn badge records are not inferred from the aggregate badge count. Add actual badge details to the data before adding a badge image. Coursera and Other Training categories are available for real records when supplied.
