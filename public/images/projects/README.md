# Project media

No real project screenshots or photographs have been supplied. The showcase contains labeled concept diagrams and an illustrative Desk Buddy enclosure, not fabricated screenshots or finished-product evidence.

Each record in `src/data/projects.ts` registers an optional image at `<slug>/overview.webp` relative to this directory:

- `corelink`
- `water-monitoring`
- `customer-churn`
- `yolo-object-detection`
- `esp32-desk-buddy`
- `pest-classification-cnn`
- `malaria-detection-cnn`
- `netflix-analysis-recommendation`
- `covid-analysis-forecasting`
- `web-scraping-python`
- `socio-economic-dashboard`
- `mini-drone`
- `micro-mouse`
- `line-follower`

Add only genuine material. Use the registered path, or update the record's `media` array with accurate public paths, descriptions, and captions. JPG, JPEG, PNG, WebP, and AVIF are supported. Register multiple records to enable the gallery's thumbnails and image navigation.

The asset manifest activates gallery images only when the files exist. Missing media gets a descriptive state with no broken file link. A failed image is removed from the gallery; the remaining images remain usable. Rebuild production output after adding files.

Repository and demo URLs belong in the optional `repository` and `demo` fields in the project record, only after real URLs are supplied. No demo URL or project repository is inferred from the owner's GitHub profile.
