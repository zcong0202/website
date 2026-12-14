"""Build the Panda Window interactive assets (user 2026-12-14: overlay animation for the suitability maps;
layer-by-layer labels on the aerial with clickable layer plans).
Input (read-only): A3 project 02_Processed/Links_500ppi. Output: public/projects/panda-window/interactive/.
Rerun safe: overwrites only its own outputs.
Run: python -I build_assets.py <Links_500ppi dir> <website root> [--check]"""
import sys, os
from PIL import Image, ImageDraw
src, root = sys.argv[1], sys.argv[2]
out = os.path.join(root, 'public/projects/panda-window/interactive'); os.makedirs(out, exist_ok=True)
def save(im, name, q=84): im.convert('RGB').save(os.path.join(out, name), quality=q, optimize=True, progressive=True)
maps = {'elevation': '05_elevation_analysis', 'slope': '06_slope_analysis', 'planting': '07_planting_analysis',
        'suitability': '08_suitability_analysis', 'homestead': '09_villagers_homestead_range', 'farmland': '10_basic_farmland_range',
        'roads': '11_original_road_network', 'construction': '12_suitable_construction_land', 'framework': '13_framework',
        'icon-giant': '14_framework_icon_giant_panda_house', 'icon-red': '15_framework_icon_red_panda_house', 'icon-pheasant': '16_framework_icon_pheasant_house'}
for k, v in maps.items():
    im = Image.open(os.path.join(src, 'A3_12v20_' + v + '.jpg'))
    if im.width > 1400: im = im.resize((1400, round(im.height * 1400 / im.width)), Image.Resampling.LANCZOS)
    save(im, k + '.jpg')
for i, v in enumerate(['layer1_water_IFLA01_02_faded15', 'layer2_planting_IFLA01_03_faded45', 'layer3_gardens_IFLA04_10_faded45', 'layer4_features_IFLA01_04_faded00'], 1):
    save(Image.open(os.path.join(src, 'A3_11_' + v + '.jpg')), f'layer{i}.jpg')
# aerial without labels, cropped to the same framing as the book figure (best fit: scale 1.01, shift 4, 8 px at 2000 px)
a = Image.open(os.path.join(src, 'A3_01_aerial_board2_native.jpg')); f = a.width / 2020
box = (round(4 * f), round(8 * f), round(2004 * f), round(1133 * f))
a = a.crop(box).resize((2400, 1350), Image.Resampling.LANCZOS); save(a, 'aerial.jpg', 82)
if '--check' in sys.argv:
    P = {'A': (609, 799), 'B': (976, 590), 'C': (1037.5, 656.6), 'D': (1213.7, 475.6), 'E': (746.7, 652.3), 'F': (1066.1, 609),
         'G': (1295, 399.5), 'H': (1261.2, 299.4), 'I': (775.6, 828.3), 'J': (1356.9, 223.1)}
    w = Image.open(os.path.join(root, 'public/projects/panda-window/story/four-layers.jpg')).convert('RGB'); d = ImageDraw.Draw(w)
    b = a.resize((2000, 1125)); db = ImageDraw.Draw(b)
    for k, (x, y) in P.items():
        for dd in (d, db): dd.ellipse((x - 9, y - 9, x + 9, y + 9), outline=(255, 0, 0), width=3); dd.text((x + 12, y - 8), k, fill=(255, 0, 0))
    w.save(sys.argv[3] if len(sys.argv) > 4 else 'check_web.jpg'); b.save('check_clean.jpg')
