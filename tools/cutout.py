"""Cut the portrait off the wall and build a face depth map."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
src = Image.open(ROOT / "portrait.jpg").convert("RGB")
src.thumbnail((860, 1140), Image.Resampling.LANCZOS)
rgb = np.asarray(src).astype(np.float32)
h, w = rgb.shape[:2]
r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
warm = r - b
mx = np.maximum(np.maximum(r, g), b)
mn = np.minimum(np.minimum(r, g), b)
sat = np.where(mx > 1, (mx - mn) / np.maximum(mx, 1), 0)

# Pale wall, including the brighter curtain. Nose shine is similar in color
# but is not connected to the border, so the flood does not reach it.
wall = (lum > 122) & (warm < 57) & (sat < 0.36) & (b > 105) & (g > r * 0.84)

wall_flat = np.ascontiguousarray(wall).ravel()
bg_flat = np.zeros(h * w, dtype=np.uint8)
q = np.empty(h * w, dtype=np.int32)
tail = 0


def add(i):
    global tail
    if 0 <= i < h * w and wall_flat[i] and bg_flat[i] == 0:
        bg_flat[i] = 1
        q[tail] = i
        tail += 1


for x in range(w):
    add(x)
    add((h - 1) * w + x)
for y in range(h):
    add(y * w)
    add(y * w + w - 1)

head_i = 0
while head_i < tail:
    i = int(q[head_i])
    head_i += 1
    y, x = divmod(i, w)
    if x > 0:
        add(i - 1)
    if x + 1 < w:
        add(i + 1)
    if y > 0:
        add(i - w)
    if y + 1 < h:
        add(i + w)

bg = bg_flat.reshape(h, w).astype(bool)

ys, xs = np.where(bg)
dil = bg.copy()
for dy in range(-2, 3):
    for dx in range(-2, 3):
        if dx * dx + dy * dy > 5:
            continue
        dil[np.clip(ys + dy, 0, h - 1), np.clip(xs + dx, 0, w - 1)] = True

pale = (lum > 168) & (warm < 58) & (g > r * 0.86)
shadow = (lum > 82) & (lum < 168) & (warm < 38) & (g > r * 0.84)
rows_i = np.arange(h)[:, None]
person = ~dil
person &= ~(pale & (rows_i < int(h * 0.30)))
person &= ~shadow
alpha = np.where(person, 255, 0).astype(np.uint8)
alpha = np.asarray(Image.fromarray(alpha, "L").filter(ImageFilter.GaussianBlur(0.7)))

ys, xs = np.where(alpha > 24)
pad = 6
y0, y1 = max(0, int(ys.min()) - pad), min(h, int(ys.max()) + 1 + pad)
x0, x1 = max(0, int(xs.min()) - pad), min(w, int(xs.max()) + 1 + pad)
crop = rgb[y0:y1, x0:x1].astype(np.uint8)
a = alpha[y0:y1, x0:x1]
Image.fromarray(np.dstack([crop, a]), "RGBA").save(ROOT / "portrait-cut.png")

hh, ww = a.shape
rc, gc, bc = crop[:, :, 0].astype(np.float32), crop[:, :, 1].astype(np.float32), crop[:, :, 2].astype(np.float32)
lum_c = 0.2126 * rc + 0.7152 * gc + 0.0722 * bc
skin = (a > 180) & ((rc - bc) > 36) & (lum_c > 80) & (lum_c < 220) & (gc < rc * 0.82)
row_count = skin.sum(axis=1)
wide = row_count > max(30, row_count.max() * 0.42)
ys = np.where(wide)[0]
if len(ys) == 0:
    raise SystemExit("no face band")
cuts = np.where(np.diff(ys) > 28)[0] + 1
ranges = np.split(ys, cuts)
band = max(ranges, key=lambda c: row_count[c].sum())
face_top = max(0, int(band[0]) - 8)
face_bot = min(hh - 1, int(band[-1]) + 48)
face = skin[face_top:face_bot]
sy, sx = np.where(face)
cx = float(np.median(sx))
fw = max(40.0, float(np.percentile(sx, 96) - np.percentile(sx, 4)))
fh = float(face_bot - face_top)
cy = face_top + fh * 0.56

grid_y = np.arange(hh, dtype=np.float32)[:, None]
grid_x = np.arange(ww, dtype=np.float32)[None, :]
nx = (grid_x - cx) / (fw * 0.50)
ny = (grid_y - cy) / (fh * 0.55)
dome = np.clip(1.0 - (nx * nx * 0.92 + ny * ny), 0, 1) ** 0.72

nose_y = face_top + fh * 0.58
nose = np.exp(-((grid_x - cx) ** 2) / (2 * (fw * 0.075) ** 2) - ((grid_y - nose_y) ** 2) / (2 * (fh * 0.11) ** 2))
brow = np.exp(-((grid_y - (face_top + fh * 0.30)) ** 2) / (2 * (fh * 0.07) ** 2)) * np.clip(1.15 - np.abs(nx), 0, 1)
chin = np.exp(-((grid_x - cx) ** 2) / (2 * (fw * 0.26) ** 2) - ((grid_y - (face_top + fh * 0.92)) ** 2) / (2 * (fh * 0.10) ** 2))
cheek = np.exp(-((np.abs(grid_x - cx) - fw * 0.22) ** 2) / (2 * (fw * 0.12) ** 2) - ((grid_y - (face_top + fh * 0.52)) ** 2) / (2 * (fh * 0.16) ** 2))

hair = (a > 160) & (lum_c < 72) & (grid_y < face_top + fh * 0.22)
hair_y = np.clip((face_top + fh * 0.15 - grid_y) / (fh * 0.55), 0, 1)
hair_vol = hair_y * np.exp(-(nx ** 2) / 1.15) * hair

below = np.clip((grid_y - (face_top + fh * 1.02)) / (fh * 0.35), 0, 1)
flatten = 1.0 - below * 0.82

depth = (dome * 0.62 + nose * 0.42 + brow * 0.10 + chin * 0.14 + cheek * 0.08 + hair_vol * 0.7) * flatten
depth *= (a > 20).astype(np.float32)
peak = float(depth.max()) or 1.0
depth = depth / peak
depth_img = Image.fromarray(np.clip(depth * 255, 0, 255).astype(np.uint8), "L")
depth_img = depth_img.filter(ImageFilter.GaussianBlur(2.6))
depth_img.save(ROOT / "portrait-depth.png")

preview = Image.new("RGB", (ww, hh), (8, 8, 12))
cut = Image.fromarray(np.dstack([crop, a]), "RGBA")
preview.paste(cut, mask=cut.split()[-1])
preview.save(ROOT / "portrait-on-black.png")

print(f"crop {ww}x{hh} face {cx:.0f},{cy:.0f} band {face_top}-{face_bot} fw {fw:.0f} fh {fh:.0f}")
