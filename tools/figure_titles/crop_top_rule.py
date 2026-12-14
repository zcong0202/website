"""Remove what is left of a book panel title at the top of a story figure (user 2026-12-14 "图上的标题要裁掉"):
 - a thin rule line (the title's underline) sitting alone above the figure, or
 - a black title bar with white text, plus an optional one-line intro under it (pass --bar).
Usage: python -I crop_top_rule.py <site_root> <slug> [--bar] <name> [...]
Crops <name>.jpg and <name>@zoom.jpg in place; originals go to _superseded/story_titlebars_2026-12-14/<slug>/
(an existing backup is never overwritten). Leaves the image alone if the pattern is not found. Rerun safe."""
import sys, os, shutil, numpy as np
from PIL import Image
root, slug, args = sys.argv[1], sys.argv[2], sys.argv[3:]
bar = '--bar' in args; names = [a for a in args if a != '--bar']
src = os.path.join(root, 'public', 'projects', slug, 'story'); bak = os.path.join(root, '_superseded', 'story_titlebars_2026-12-14', slug)
os.makedirs(bak, exist_ok=True)
def bands(ink):
    out = []; y = 0; h = len(ink)
    while y < h:
        if ink[y]:
            t = y
            while y < h and ink[y]: y += 1
            out.append((t, y))
        else: y += 1
    return out
def cut(im):
    g = np.asarray(im.convert('L'), float); h, w = g.shape
    ink = (g < 200).mean(1) > 0.002; B = bands(ink)
    if not B: return None
    if bar:
        dark = (g < 60).mean(1)
        # the black bar: first band whose rows are mostly dark across part of the width
        for i, (t, b) in enumerate(B[:3]):
            if dark[t:b].mean() > 0.12 and (b - t) < h * 0.2:
                j = i + 1
                if len(B) > j + 1 and (B[j][1] - B[j][0]) < h * 0.06 and dark[B[j][0]:B[j][1]].mean() < 0.05 and '--keepintro' not in args:
                    pass
                nxt = B[j][0] if j < len(B) else h
                return max(b, nxt - max(4, int(h * 0.01)))
        return None
    t, b = B[0]
    if t > h * 0.05 or (b - t) > max(3, h * 0.006) or len(B) < 2: return None
    nxt = B[1][0]
    if nxt - b < 3: return None
    return max(b, nxt - max(4, int(h * 0.012)))
for n in names:
    for suf in ('', '@zoom'):
        p = os.path.join(src, n + suf + '.jpg')
        if not os.path.exists(p): continue
        im = Image.open(p); c = cut(im)
        if c is None: print('none', n + suf); continue
        b = os.path.join(bak, n + suf + '.jpg')
        if not os.path.exists(b): shutil.copy2(p, b)
        im.convert('RGB').crop((0, c, im.width, im.height)).save(p, quality=90); print('cropped', n + suf, 'top', c, 'of', im.height)
