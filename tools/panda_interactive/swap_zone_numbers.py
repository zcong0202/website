"""Swap the zone numbers in the map labels (user 2026-12-14: "stream corridor 是1 hill是2").
The book map reads '2 Green corridor…' and '1 Native planting…'; the web figure numbers the stream corridor 1.
The two digits are the same typeface, so each glyph is lifted (as a whiteness mask) from one label box and
laid into the other on its box colour. Runs on zmap/zcor/zhub.jpg in place; run once, right after build_zones.py (it edits its output)."""
import sys
import numpy as np
from PIL import Image
d = sys.argv[1].rstrip('/') + '/public/projects/panda-window/interactive/'
W = {'cor': (893, 598, 913, 642), 'hub': (490, 294, 508, 338)}   # x0, y0, x1, y1 windows around each digit (zmap px)

def glyph(a, w):
    x0, y0, x1, y1 = w
    sub = a[y0:y1, x0:x1].astype(float)
    lo = sub.min(2)
    box = np.median(sub[lo < 150].reshape(-1, 3), 0)          # the label's green
    alpha = np.clip((lo - box.min()) / (255 - box.min()), 0, 1)
    ys, xs = np.where(alpha > .5)
    return box, alpha[ys.min():ys.max() + 1, xs.min():xs.max() + 1], (x0 + xs.min(), x0 + xs.max(), y0 + ys.max())   # left, right, baseline

base = np.asarray(Image.open(d + 'zmap.jpg').convert('RGB'))
g = {k: glyph(base, w) for k, w in W.items()}
for name, keys in (('zmap.jpg', ('cor', 'hub')), ('zcor.jpg', ('cor',)), ('zhub.jpg', ('hub',))):
    a = np.asarray(Image.open(d + name).convert('RGB')).astype(float)
    for k in keys:
        other = 'hub' if k == 'cor' else 'cor'
        box = g[k][0]; m = g[other][1]; oldl, right, bottom = g[k][2]
        x0, y0, x1, y1 = W[k]
        a[y0:y1, x0:x1] = box   # clear the old digit (the window holds only the digit on its box colour)
        h, w = m.shape; ty = bottom - h + 1
        left = oldl if w <= right - oldl + 1 else right - w + 1   # narrower: same start; wider: keep the gap to the next word
        a[ty:ty + h, left:left + w] = a[ty:ty + h, left:left + w] * (1 - m[..., None]) + 255 * m[..., None]
    Image.fromarray(a.round().astype(np.uint8)).save(d + name, quality=92)
    print(name, 'done')
