# Project rules

- The browser tab icon is public/favicon.png cropped from the Komach logo's "K" box; keep the explicit link in index.html (with a cache-busting query) so old cached icons are replaced.
- The logo is a transparent PNG (black mark); use it as-is on light backgrounds and with `invert` on dark ones.
- Portfolio collections live in src/assets/gallery/<collection>/ as CDN pointers; the file named *_cover.* is the collection's cover, and src/components/portfolioCollections.ts lists titles and order. Why: adding photos later only needs new pointers in a folder.
