# Image performance pipeline

Two parts: a build-time optimizer that generates JPEG derivatives, and a runtime helper that
maps original paths to optimized ones.

## Folder taxonomy (`public/photos/`)

All gallery photography lives under `public/photos/Work/` (mirrored under `public/photos/optimized/Work/`
and `public/photos/optimized/viewer/Work/`), with zero duplicate JPEGs on disk:

- `Work/People/Studio/` — studio portraits (`/photo/work/people/studio`)
- `Work/People/Location/` — location portraits (`/photo/work/people/location`)
- `Work/Motorsport/` — motorsport frames (`/photo/work/motorsport`)
- `Work/Documentary/` — documentary & street frames (`/photo/work/documentary`) and documentary project folders (`/photo/work/documentary/:projectSlug`)
- `Work/Landscape/` — landscape frames (`/photo/work/landscape`)
- `Work/Commissioned/<slug>/` — commissioned/editorial project folders (`/photo/work/commissioned/:projectSlug`, with `cover.jpg` or first image as card cover)
- Root `public/photos/` utility assets: `selector-background.jpg`, `about-profile.jpg`, `default-placeholder.jpg`, `gold-0011.jpg`.
- Curated reference lists (`portfolioPhotos` on `/photo/work` and `peoplePhotos` on `/photo/work/people`) point to canonical image paths inside these subfolders rather than duplicating files.

## Build-time optimizer

- Script: `scripts/optimize-photos.cjs` (uses `sharp` + macOS `sips`).
- Command: `npm run photos:optimize`.
- Input: recursively scans `public/photos`, skipping the `optimized/` subfolder.
- Supported inputs: `.jpg`, `.jpeg`, `.png`, `.webp`. HEIC/HEIF files (`.heic`, `.heif`) are
  automatically pre-converted to `.jpg` in-place using macOS `sips` before optimization — the
  original HEIC is deleted and replaced by the converted JPG.
- Output: `public/photos/optimized/<same-relative-path>.jpg`. The output folder is wiped
  and regenerated on each run.
- Conversion: JPEG via mozjpeg; `image.rotate()` honors EXIF orientation. All outputs are
  converted to sRGB (`.toColorspace('srgb')`) and tagged with an embedded sRGB ICC profile
  (`.withMetadata({ icc: 'srgb' })`). Grid and viewer tiers both use JPEG `quality: 95`.
- Resize (fit `inside`, `withoutEnlargement: true` — never upscales, preserves aspect ratio):
  - Grid (`optimized/`): max width `900` (height scales proportionally).
  - Viewer (`optimized/viewer/`): max height `1500` (width scales proportionally).

## Runtime source mapping

- Helper: `src/utils/photoOptimization.ts`
  - `getOptimizedPhotoSrc(src)` → grid JPEG under `/photos/optimized/...`
  - `getViewerPhotoSrc(src)` → viewer JPEG under `/photos/optimized/viewer/...` (max height 1500px)
- Behavior: for a `/photos/...` path it returns `/photos/optimized/<path-without-ext>.jpg`;
  any non-`/photos/` path is returned unchanged.

## Where optimized vs original images are used

Grid-tier JPEG (max width 900px, via `getOptimizedPhotoSrc`):

- Photography gallery pages via `PhotoGrid` (`PhotographyPortfolioPage`, `PhotographyWorkCategoryPage`,
  `PhotographyPeoplePage`, `PhotographyPeopleSubcategoryPage`, `PhotographyCommissionedPage`,
  `PhotographyProjectDetailPage`), plus `PhotographyAboutPage`.

Viewer-tier JPEG (max height 1500px, via `getViewerPhotoSrc`):

- `PhotographyImageViewPage`.
- `PhotographyHomePage` hero image (`getViewerPhotoSrc('/photos/selector-background.jpg')`).
- `SiteSelectorPage` photography layer (`getViewerPhotoSrc('/photos/selector-background.jpg')`).
- `UnderConstructionPage` selector background (`getViewerPhotoSrc('/photos/selector-background.jpg')`).

## Git tracking

- Full-resolution source photos under `public/photos/` are gitignored (`public/photos/*` with
  `!public/photos/optimized/` in `.gitignore`) and kept locally as inputs to
  `npm run photos:optimize`.
- Only `public/photos/optimized/` is tracked in git and deployed in CI.

## When photos change

1. Add/replace/remove files under `public/photos/Work/...` (or root `public/photos/`).
2. Rerun `npm run photos:optimize`.
3. Update `src/data/photography.ts` if filenames/collections changed.

The `optimize-photos` skill walks through this end to end.
