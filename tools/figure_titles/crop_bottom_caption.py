"""Crop the book's printed caption line ("▲ LOOKING NORTH · …") off the bottom of story figures; the caption is
now web text under the figure (user 2026-12-14 "图上的要截掉啊").
Usage: python -I crop_bottom_caption.py <site_root> <slug> <name> [<name> ...]
Crops <name>.jpg and <name>@zoom.jpg in place after copying originals to
_superseded/story_titlebars_2026-12-14/<slug>/ (an existing backup is never overwritten).
Rule: the last ink band at the bottom must be short (a single text line, <= 4% of the height) and sit below a
clear blank gap; otherwise the image is left alone. Rerun safe."""
import sys, os, shutil, numpy as np
from PIL import Image
root, slug, names = sys.argv[1], sys.argv[2], sys.argv[3:]
src = os.path.join(root, 'public', 'projects', slug, 'story')
bak = os.path.join(root, '_superseded', 'story_titlebars_2026-12-14', slug)
os.makedirs(bak, exist_ok=True)
def cut_at(im):
    g = np.asarray(im.convert('L'), float); h, w = g.shape
    ink = (g < 200).mean(1) > 0.002
    y = h - 1
    while y > 0 and not ink[y]: y -= 1            # bottom of the last ink band
    bot = y
    while y > 0 and ink[y]: y -= 1                # top of that band
    top = y + 1
    if bot - top > h * 0.04: return None          # too tall for one caption line
    gap = 0
    while y > 0 and not ink[y]: y -= 1; gap += 1
    if gap < h * 0.01: return None                # caption must be set apart
    return y + 1 + min(gap // 2, max(4, int(h * 0.01)))
for n in names:
    for suf in ('', '@zoom'):
        p = os.path.join(src, n + suf + '.jpg')
        if not os.path.exists(p): continue
        im = Image.open(p); c = cut_at(im)
        if c is None: print('no caption', n + suf); continue
        b = os.path.join(bak, n + suf + '.jpg')
        if not os.path.exists(b): shutil.copy2(p, b)
        im.convert('RGB').crop((0, 0, im.width, c)).save(p, quality=90)
        print('cropped', n + suf, 'to', c, 'of', im.height)
