---
name: optimize-photos
description: Add, replace, or remove photography images and keep the optimized JPEG assets and the static data file in sync. Use whenever files under public/photos change or a photo collection needs updating.
---

# Optimize & sync photography

Use this when photos are added, replaced, renamed, or removed, or when a gallery/collection
needs to change. Context: `.agents/context/image-pipeline.md` and `.agents/context/frontend.md`.

## Steps

1. **Place the source files** under `public/photos/Work/<Folder>/` (or `public/photos/` for root assets). Folders map to galleries:
   - `Work/People/Studio/`, `Work/People/Location/` → `peopleSubcategories` entries (and curated references in `peoplePhotos` for `/photo/work/people`).
   - `Work/Motorsport/` → `workCategories` `motorsport` entry (`/photo/work/motorsport`).
   - `Work/Documentary/` → `workCategories` `documentary` entry (`/photo/work/documentary`) and optional `documentaryProjects` subfolders (`/photo/work/documentary/<projectSlug>`).
   - `Work/Landscape/` → `workCategories` `landscape` entry (`/photo/work/landscape`).
   - `Work/Commissioned/<Project Slug>/` → a `photoCommissioned` entry (`cover.jpg` or first image is cover, optional `tag?: 'Fashion' | 'Events' | 'Headshots'` and `client?: string`).
   - Curated portfolio highlights (`portfolioPhotos` on `/photo/work`) and root `peoplePhotos` reference canonical paths inside the subfolders above (avoid duplicating JPEGs on disk).
   HEIC/HEIF files are automatically converted to JPG by the optimizer (via `sips`), replacing
   the original in-place before JPEG optimization.

2. **Regenerate optimized derivatives:**
   ```bash
   npm run photos:optimize
   ```
   This wipes and rebuilds `public/photos/optimized/`. Confirm the expected
   `[optimized] ... -> ...` lines and final count.

3. **Sync the data file** `src/data/photography.ts`:
   - Add/remove `PhotoAsset` entries (`{ title, src }`) with `src` = the original
     `/photos/Work/<Folder>/<file>` path (NOT the optimized path — the UI maps to optimized at
     runtime via `getOptimizedPhotoSrc` / `getViewerPhotoSrc`).
   - For a new people subcategory, add a `WorkCategory` to `peopleSubcategories`.
   - For curated root-level people frames on `/photo/work/people`, reference canonical paths in `peoplePhotos`.
   - For curated portfolio highlights on `/photo/work`, reference canonical paths in `portfolioPhotos`.
   - For a new commissioned project (headshots, fashion editorial/campaign, or event coverage), add a `PhotoProject` to `photoCommissioned` (`slug`, `label`, `coverSrc`, optional `tag`/`client`, `photos`).

4. **Verify:**
   ```bash
   npm run typecheck
   npm run lint:check
   npm test
   npm run build
   ```
   Spot-check routes: `/photo`, `/photo/work`, `/photo/work/people`, `/photo/work/people/<subcategory>`, `/photo/work/motorsport`, `/photo/work/documentary`, `/photo/work/landscape`, `/photo/work/commissioned`, `/photo/work/commissioned/<projectSlug>`.

## Notes

- Source photos under `public/photos/` (outside `optimized/`) are gitignored and kept locally for re-optimization; commit only changes under `public/photos/optimized/`.
- Do not hand-edit anything in `public/photos/optimized/`; it is generated.
- If large monitors look soft, raise `GRID_MAX_WIDTH` / `VIEWER_MAX_HEIGHT` in `scripts/optimize-photos.cjs` and rerun.
- After the change, follow the `sync-context` skill if routing or the data model changed.
