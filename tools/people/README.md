# people — low-poly figures for Breathing Light (C1Station)

## Current: pose_people.py (2026-12-14)
- Purpose: pose the user-supplied low-poly male model into four figures:
  - man standing (mid-step);
  - woman standing;
  - man sitting (hands on knees);
  - woman sitting (legs crossed, hands in lap).
- How the woman is made: from the same mesh, with narrower shoulders and waist, wider hips, and hair.
- Rigging: the source has no armature, so the script uses its own linear-blend skin.
- Input: `src_asset/human_male.blend`. The user copied it from Downloads on 2026-12-14. It is likely the OpenGameArt "low poly human male" (listed as CC0); the source and licence are not verified, so confirm before publishing.
- Output: `public/projects/breathing-light/people/{man_stand,woman_stand,man_sit,woman_sit}.glb`.
  - Units are metres; feet at 0.
  - Heights: men 1.76 m, women 1.64 m.
  - Seat contact: man_sit about 0.51 m, woman_sit about 0.46 m.
- Preview PNGs: three views, written to the path given as the second argument.
- Run:
  ```
  D:\Blender\blender.exe -b --factory-startup --disable-autoexec src_asset\human_male.blend -P pose_people.py -- <out_dir> <preview_png>
  ```
- Rerun: safe; it overwrites the four GLBs.

## Superseded: build_people.py
- First attempt: a skeleton with the Skin modifier, then Decimate.
- The user rejected its proportions ("比例完全不对啊").
- Kept for reference; do not use its output.
