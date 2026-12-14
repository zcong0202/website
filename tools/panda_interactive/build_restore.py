"""Panda Window restore sections for the step-through (user 2026-12-14: layers cycle in one place).
Each stage of a section is padded to one canvas, bottom-aligned (the ground line sits at the bottom of every stage).
Also copies the zone map and the two succession charts. Input (read-only): A3 02_Processed/Links_500ppi/A3_12v20_17..25.
Output: public/projects/panda-window/interactive/sec*.jpg, zones.jpg, succ-*.jpg. Rerun safe.
Run: python -I build_restore.py <Links_500ppi dir> <website root> [check.jpg]"""
import sys, os
from PIL import Image
src, root = sys.argv[1], sys.argv[2]
out = os.path.join(root, 'public/projects/panda-window/interactive')
def save(im, n): im.convert('RGB').save(os.path.join(out, n), quality=86, optimize=True, progressive=True)
W = 1200
checks = []
for sec, ids in (('a', ('17_section_06_01_stage_0', '18_section_06_01_stage_1', '19_section_06_01_stage_2')),
                 ('b', ('20_section_06_02_stage_0', '21_section_06_02_stage_1', '22_section_06_02_stage_2'))):
    ims = [Image.open(os.path.join(src, f'A3_12v20_{i}.jpg')).convert('RGB') for i in ids]
    ims = [im.resize((W, round(im.height * W / im.width)), Image.Resampling.LANCZOS) for im in ims]
    H = max(im.height for im in ims)
    for k, im in enumerate(ims):
        c = Image.new('RGB', (W, H), 'white'); c.paste(im, (0, H - im.height)); save(c, f'sec{sec}{k}.jpg'); checks.append(c)
for n, f in (('zones', '23_zone_map'), ('succ-natural', '24_succession_chart_0'), ('succ-fast', '25_succession_chart_1')):
    im = Image.open(os.path.join(src, f'A3_12v20_{f}.jpg'))
    if im.width > 1400: im = im.resize((1400, round(im.height * 1400 / im.width)), Image.Resampling.LANCZOS)
    save(im, n + '.jpg')
if len(sys.argv) > 3:  # stages of each section blended on top of each other, to judge the ground fit
    import numpy as np
    S = []
    for s in (0, 3):
        a = [np.asarray(checks[s + k], dtype=float) for k in range(3)]
        S.append(Image.fromarray(np.minimum.reduce(a).astype('uint8')))
    T = Image.new('RGB', (W, S[0].height + S[1].height + 20), 'white'); T.paste(S[0], (0, 0)); T.paste(S[1], (0, S[0].height + 20)); T.save(sys.argv[3])
