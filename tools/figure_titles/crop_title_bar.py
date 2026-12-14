"""Crop the book's black panel-title bar off the top of story figures (user 2026-12-14:
"图上的标题要裁掉重新在网页上给文字和编号 所有项目统一"). The title and number are now web text.
Usage: python -I crop_title_bar.py <site_root> <slug> <name> [<name> ...]
For each name, crops <name>.jpg and <name>@zoom.jpg in public/projects/<slug>/story/, after copying
the originals to _superseded/story_titlebars_2026-12-14/<slug>/ (never overwritten if already there).
Rerun safe: an image with no bar at the top is left alone."""
import sys, os, shutil, numpy as np
from PIL import Image
root, slug, names = sys.argv[1], sys.argv[2], sys.argv[3:]
src = os.path.join(root, 'public', 'projects', slug, 'story')
bak = os.path.join(root, '_superseded', 'story_titlebars_2026-12-14', slug)
os.makedirs(bak, exist_ok=True)
def bar_cut(im):
    g = np.asarray(im.convert('L'), float); h, w = g.shape
    left = g[:, : int(w * 0.35)]
    dark = (left < 45).mean(1)
    rows = np.where(dark[: int(h * 0.2)] > 0.04)[0]
    if not len(rows): return None
    top = rows[0]; end = top
    while end + 1 < h and dark[end + 1] > 0.04: end += 1
    if end - top < h * 0.012 or end - top > h * 0.12: return None   # not a title bar
    # the bar must start at the left edge and be solid
    if (g[top:end, : int(w * 0.02) + 4] < 45).mean() < 0.3: return None
    ink = (g < 225).mean(1)
    nxt = end + 1
    while nxt < h and ink[nxt] < 0.003: nxt += 1
    return max(end + 1, nxt - max(2, int(h * 0.006)))
for n in names:
    for suf in ('', '@zoom'):
        p = os.path.join(src, n + suf + '.jpg')
        if not os.path.exists(p): continue
        im = Image.open(p); cut = bar_cut(im)
        if cut is None: print('no bar', n + suf); continue
        b = os.path.join(bak, n + suf + '.jpg')
        if not os.path.exists(b): shutil.copy2(p, b)
        im.convert('RGB').crop((0, cut, im.width, im.height)).save(p, quality=90)
        print('cropped', n + suf, 'top', cut, 'of', im.height)
