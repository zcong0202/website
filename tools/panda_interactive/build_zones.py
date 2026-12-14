"""Panda 2.3 zone map split into highlight layers (user 2026-12-14: Stream corridor and Hill meadow sections must
answer the map's line and points). From interactive/zones-book.jpg (book crop): zmap.jpg = the map without the
succession charts; zcor.jpg = only the dark-green stream corridor and its label 2; zhub.jpg = only the forest-hub
rings and label 1. Colour split: green, saturation > .45; dark (value < .62) = corridor, mid = hubs. Rerun safe.
Run: python -I build_zones.py <website root>"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
d = os.path.join(sys.argv[1], 'public/projects/panda-window/interactive')
im = Image.open(os.path.join(d, 'zones-book.jpg')).convert('RGB').crop((0, 89, 1319, 858))
a = np.asarray(im).astype(float) / 255
r, g, b = a[..., 0], a[..., 1], a[..., 2]; mx = a.max(2); s = (mx - a.min(2)) / np.maximum(mx, 1e-6)
green = (g >= r) & (g >= b) & (s > 0.45)
mid = green & (mx >= 0.62) & (s > 0.6)
hub = ndi.binary_dilation(mid, iterations=4) & (green | (a.min(2) > 0.9))   # rings with their white centres and label text
dark = green & (mx < 0.62) & ~ndi.binary_dilation(mid, iterations=6)
dark = ndi.binary_opening(dark, iterations=1)
lab, n = ndi.label(ndi.binary_dilation(dark, iterations=3)); sizes = ndi.sum(dark, lab, range(1, n + 1))
cor = np.isin(lab, [i + 1 for i, v in enumerate(sizes) if v > 400]) & (green | (a.min(2) > 0.85))   # big pieces: line, arrows, label 2 with text
def tidy(m, keep=300):
    # drop specks; a near-rectangular piece (a label box) keeps its whole box so the text inside stays sharp
    lab, k = ndi.label(ndi.binary_dilation(m, iterations=2)); out = np.zeros_like(m)
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        piece = (lab[sl] == i) & m[sl]; area = piece.sum()
        if area < keep: continue
        h, w = piece.shape
        if h * w > 8000 and area / (h * w) > 0.6: out[sl] = True
        else: out[sl] |= piece
    return out
cor, hub = tidy(cor), tidy(hub)
# label boxes: solid green blocks that survive a wide opening; each goes whole into the layer its colour belongs to
for m, lay in ((green & (mx < 0.62), 'cor'), (green & (mx >= 0.62), 'hub')):
    solid = ndi.binary_opening(ndi.binary_closing(m, iterations=6), structure=np.ones((25, 25)))
    for sl in ndi.find_objects(ndi.label(solid)[0]):
        if (sl[1].stop - sl[1].start) > 300:   # label boxes are wide; smaller blocks are pieces of the other label
            # tighten to rows/columns that are mostly the box's own green (the closing can grab hatching around it)
            sub = m[sl]; rows = np.where(sub.mean(1) > 0.5)[0]; cols = np.where(sub.mean(0) > 0.5)[0]
            box = (slice(sl[0].start + rows[0] - 1, sl[0].start + rows[-1] + 2), slice(sl[1].start + cols[0] - 1, sl[1].start + cols[-1] + 2))
            (cor if lay == 'cor' else hub)[box] = True
            print(lay, 'label box', box[0], box[1])
def save(m, n):
    o = np.ones_like(a); o[m] = a[m]; Image.fromarray((o * 255).astype('uint8')).save(os.path.join(d, n), quality=88)
im.save(os.path.join(d, 'zmap.jpg'), quality=88); save(cor, 'zcor.jpg'); save(hub, 'zhub.jpg')
print(im.size)
