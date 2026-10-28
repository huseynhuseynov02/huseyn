"""Remove the flat gray backdrop from the stylized bust."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
src = Path(
    r"C:\Users\User\.cursor\projects\c-Users-User-projects-huseyn-portfolio\assets"
    r"\c__Users_User_AppData_Roaming_Cursor_User_workspaceStorage_23b3d8970ce2353f33f61e156d305a75_images_Gemini_Generated_Image_848r1j848r1j848r-cc54c044-c759-4254-bb33-efad99e3e478.jpg"
)
rgb = np.asarray(Image.open(src).convert("RGB")).astype(np.int16)
h, w = rgb.shape[:2]
r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
lum = (0.2126 * r + 0.7152 * g + 0.0722 * b)
neutral = (np.abs(r - g) < 10) & (np.abs(g - b) < 10)
wall = neutral & (lum > 34) & (lum < 78)

wall_flat = np.ascontiguousarray(wall).ravel()
bg = np.zeros(h * w, dtype=np.uint8)
q = np.empty(h * w, dtype=np.int32)
tail = 0


def add(i):
    global tail
    if 0 <= i < h * w and wall_flat[i] and bg[i] == 0:
        bg[i] = 1
        q[tail] = i
        tail += 1


for x in range(w):
    add(x)
    add((h - 1) * w + x)
for y in range(h):
    add(y * w)
    add(y * w + (w - 1))

head = 0
while head < tail:
    i = int(q[head])
    head += 1
    y, x = divmod(i, w)
    if x > 0:
        add(i - 1)
    if x + 1 < w:
        add(i + 1)
    if y > 0:
        add(i - w)
    if y + 1 < h:
        add(i + w)

mask = bg.reshape(h, w).astype(bool)
ys, xs = np.where(mask)
dil = mask.copy()
for dy in range(-2, 3):
    for dx in range(-2, 3):
        if dx * dx + dy * dy > 4:
            continue
        dil[np.clip(ys + dy, 0, h - 1), np.clip(xs + dx, 0, w - 1)] = True

alpha = np.where(dil, 0, 255).astype(np.uint8)
alpha = np.asarray(Image.fromarray(alpha, "L").filter(ImageFilter.GaussianBlur(0.8)))
ys, xs = np.where(alpha > 20)
pad = 8
y0, y1 = max(0, int(ys.min()) - pad), min(h, int(ys.max()) + 1 + pad)
x0, x1 = max(0, int(xs.min()) - pad), min(w, int(xs.max()) + 1 + pad)
crop = rgb[y0:y1, x0:x1].astype(np.uint8)
a = alpha[y0:y1, x0:x1]
out = ROOT / "portrait-bust.png"
Image.fromarray(np.dstack([crop, a]), "RGBA").save(out)
preview = Image.new("RGB", out and crop.shape[1::-1], (8, 8, 12))
cut = Image.fromarray(np.dstack([crop, a]), "RGBA")
preview.paste(cut, mask=cut.split()[-1])
preview.save(ROOT / "portrait-bust-preview.png")
print(f"saved {crop.shape[1]}x{crop.shape[0]} bg {mask.mean():.2%}")
