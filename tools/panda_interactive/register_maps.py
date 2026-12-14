"""Register the eight Panda suitability maps to one frame (the elevation map's site outline), so they can be
overlaid exactly, one layer on another (user 2026-12-14 "一层层完全匹配的overlay").
Method: site silhouette per map (ink -> close gaps of dashed outlines -> fill holes -> open away thin lines),
then scale + shift (no rotation) that maximises silhouette overlap (IoU) with the reference.
Input (read-only): A3 02_Processed/Links_500ppi/A3_12v20_05..12. Output: public/projects/panda-window/interactive/reg-*.png
(transparent white, same canvas) and reg_report.txt next to this script. Rerun safe.
Run: python -I register_maps.py <Links_500ppi dir> <website root> [check.jpg]"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, root = sys.argv[1], sys.argv[2]
out = os.path.join(root, 'public/projects/panda-window/interactive')
names = {'elevation': '05_elevation_analysis', 'slope': '06_slope_analysis', 'planting': '07_planting_analysis',
         'suitability': '08_suitability_analysis', 'homestead': '09_villagers_homestead_range', 'farmland': '10_basic_farmland_range',
         'roads': '11_original_road_network', 'construction': '12_suitable_construction_land'}
K = 3  # work at 3x for sub-pixel care
def silhouette(im, r=7):
    # the site is everything not reachable from the image border through blank paper;
    # ink is first grown by r so dashed outlines close, then shrunk back; thin lines outside are opened away
    ink = np.asarray(im.convert('L')) < 248
    grown = ndi.binary_dilation(ink, iterations=r)
    lab, _ = ndi.label(~grown)
    border = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
    g = ~np.isin(lab, list(border))
    g = ndi.binary_erosion(g, iterations=r)
    g = ndi.binary_opening(g, iterations=10)
    lab, n = ndi.label(g)
    if n > 1: g = lab == (np.argmax(ndi.sum(g, lab, range(1, n + 1))) + 1)
    return g
ims = {k: Image.open(os.path.join(src, f'A3_12v20_{v}.jpg')).convert('RGB') for k, v in names.items()}
sil = {k: silhouette(v) for k, v in ims.items()}
ref = sil['elevation']; H, W = ref.shape
PAD = 30; CW, CH = W + 2 * PAD, H + 2 * PAD
def place(mask_or_im, s, dx, dy, size):
    # image scaled by s, its origin put at (dx, dy) on the canvas
    w, h = size
    return (round(w * s), round(h * s)), (round(dx), round(dy))
def warp_mask(m, s, dx, dy):
    im = Image.fromarray((m * 255).astype(np.uint8)).resize((max(1, round(m.shape[1] * s)), max(1, round(m.shape[0] * s))), Image.Resampling.BILINEAR)
    c = Image.new('L', (CW, CH), 0); c.paste(im, (round(dx), round(dy))); return np.asarray(c) > 127
R = warp_mask(ref, 1, PAD, PAD)
def iou(a, b): return (a & b).sum() / max(1, (a | b).sum())
report = []; params = {}
for k, m in sil.items():
    # initial guess from area and centroid
    s0 = np.sqrt(R.sum() / m.sum()); cy, cx = ndi.center_of_mass(m); ry, rx = ndi.center_of_mass(R)
    best = (-1, s0, rx - cx * s0, ry - cy * s0)
    for step_s, step_t, rounds in ((0.02, 6, 3), (0.006, 2, 3), (0.002, 0.7, 3)):
        for _ in range(rounds):
            _, s, dx, dy = best
            for ss in (s - step_s, s, s + step_s):
                for ddx in (dx - step_t, dx, dx + step_t):
                    for ddy in (dy - step_t, dy, dy + step_t):
                        v = iou(R, warp_mask(m, ss, ddx, ddy))
                        if v > best[0]: best = (v, ss, ddx, ddy)
    params[k] = best; report.append(f'{k}: IoU {best[0]:.3f} scale {best[1]:.4f} shift {best[2]:.1f},{best[3]:.1f}')
SC = 1400 / CW  # output width 1400 px
for k, (v, s, dx, dy) in params.items():
    im = ims[k]
    big = im.resize((round(im.width * s * SC * 2), round(im.height * s * SC * 2)), Image.Resampling.LANCZOS)
    c = Image.new('RGB', (round(CW * SC * 2), round(CH * SC * 2)), 'white'); c.paste(big, (round(dx * SC * 2), round(dy * SC * 2)))
    c = c.resize((round(CW * SC), round(CH * SC)), Image.Resampling.LANCZOS)
    c.save(os.path.join(out, f'reg-{k}.jpg'), quality=86, optimize=True, progressive=True)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'reg_report.txt'), 'w').write(f'canvas {round(CW*SC)}x{round(CH*SC)}\n' + '\n'.join(report) + '\n')
print('\n'.join(report))
if len(sys.argv) > 3:  # check sheet: each map with the reference outline in red
    edge = R ^ ndi.binary_erosion(R, iterations=2)
    tiles = []
    for k, (v, s, dx, dy) in params.items():
        t = np.asarray(Image.open(os.path.join(out, f'reg-{k}.jpg')).resize((CW, CH))).copy(); t[edge] = (255, 0, 0); tiles.append(Image.fromarray(t))
    S = Image.new('RGB', (4 * CW, 2 * CH), 'white')
    for i, t in enumerate(tiles): S.paste(t, ((i % 4) * CW, (i // 4) * CH))
    S.save(sys.argv[3])
