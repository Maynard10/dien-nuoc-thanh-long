"""Tạo ảnh responsive & ảnh chia sẻ từ ảnh gốc. Chạy: python scripts/images.py (cần Pillow)."""
from PIL import Image, ImageDraw
import os
root = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')
b = os.path.join(root, 'banners')
hero = Image.open(os.path.join(b, 'hero.webp')).convert('RGB')
for w in (768, 1280):
    h = round(hero.height * w / hero.width)
    hero.resize((w, h), Image.LANCZOS).save(os.path.join(b, f'hero-{w}.webp'), 'WEBP', quality=78, method=6)
# Ảnh chia sẻ 1200x630: nền navy, ảnh minh họa bên phải.
og = Image.new('RGB', (1200, 630), (4, 26, 59))
h = 630; w = round(hero.width * h / hero.height)
og.paste(hero.resize((w, h), Image.LANCZOS), (1200 - w, 0))
og.save(os.path.join(b, 'og.jpg'), 'JPEG', quality=82, optimize=True, progressive=True)
# Icon ứng dụng: nền navy, giọt nước xanh + tia sét cam (đơn giản hóa từ logo).
for s in (192, 512):
    im = Image.new('RGB', (s, s), (7, 38, 83)); d = ImageDraw.Draw(im); k = s / 100
    d.polygon([(48*k,14*k),(24*k,52*k),(46*k,52*k),(36*k,86*k),(76*k,40*k),(54*k,40*k),(64*k,14*k)], fill=(255,121,0))
    d.ellipse([16*k,46*k,40*k,70*k], fill=(7,86,201)); d.polygon([(28*k,30*k),(17*k,54*k),(39*k,54*k)], fill=(7,86,201))
    im.save(os.path.join(b, f'icon-{s}.png'), 'PNG', optimize=True)
print('images ok')
