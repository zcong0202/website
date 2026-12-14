# Panda Window interactive assets (2026-12-14)
Purpose: images for `src/components/interactive/A3Layers.astro` (aerial, one layer's labels at a time; clickable layer plans)
and `A3Overlay.astro` (suitability maps stacking up, then merging into the park framework).
Input (read-only): `E:\AUS_Transdisciplinary_Design_Portfolio\10_Thread_A_Research_and_Planning\A3_Panda_Window_Tianhua_2020\02_Processed\Links_500ppi`
(A3_12v20_05–16 maps and icons, A3_11_layer1–4 plans, A3_01_aerial_board2_native.jpg).
Output: `public/projects/panda-window/interactive/*.jpg`. The aerial is cropped to the book figure's framing (fit: scale 1.01, shift 4, 8 px at 2000 px wide).
Run: `python -I build_assets.py <Links_500ppi> E:/Personal_Website [--check]`. Rerun safe (overwrites only its outputs); `--check` writes marker check images to the current folder.
Label text: final book p30. Aerial points: measured on the book figure (story/four-layers.jpg). Plan points: A3 p11 v14 data (p11_v14_data.json).
- zones-book.jpg: right part of story/restore-forest@zoom.jpg (x from 1336/2000), the book's zone map and succession charts with their labels.
