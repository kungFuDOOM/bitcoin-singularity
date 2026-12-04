"""Rebuilds public/assets from art-source (requires Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageChops

root = Path(__file__).resolve().parent.parent
src, out = root / "art-source", root / "public" / "assets"
out.mkdir(parents=True, exist_ok=True)

# Coin face: crop so the coin circle is exactly inscribed in the square.
coin = Image.open(src / "coin_face.jpg").convert("RGB")
cx, cy, r = 511, 512, 497
coin.crop((cx - r, cy - r, cx + r, cy + r)).resize((768, 768), Image.LANCZOS).save(out / "coin_face.jpg", quality=90)

# Robot face: cut out the mask silhouette (alpha) and extract the red glow (emissive).
robot = Image.open(src / "robot_face.jpg").convert("RGB")
half = [(512, 40), (690, 38), (790, 120), (835, 240), (850, 385), (868, 385), (862, 520),
        (822, 640), (800, 760), (735, 830), (665, 925), (600, 975), (512, 985)]
poly = half + [(1024 - x, y) for x, y in reversed(half)]
mask = Image.new("L", robot.size, 0)
ImageDraw.Draw(mask).polygon(poly, fill=255)
box = (156, 30, 868, 992)
face = robot.crop(box)
alpha = mask.filter(ImageFilter.GaussianBlur(1.5)).crop(box)
rgba = face.convert("RGBA")
rgba.putalpha(alpha)
rgba.resize((384, 512), Image.LANCZOS).save(out / "robot_face.png", optimize=True)
r_, g_, b_ = face.split()
red = ImageChops.subtract(r_, g_).point(lambda v: 0 if v < 45 else min(255, int((v - 45) * 1.8)))
black = Image.new("L", face.size, 0)
Image.merge("RGB", (red, red.point(lambda v: v // 12), black)).resize((384, 512), Image.LANCZOS).save(out / "robot_glow.jpg", quality=88)

Image.open(src / "keyart.jpg").convert("RGB").save(out / "keyart.jpg", quality=84, optimize=True, progressive=True)
print("assets ok")
