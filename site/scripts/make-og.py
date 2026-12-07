from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT.parent / "src" / "fonts" / "Inter.ttf"
OUT = ROOT / "public" / "og.png"

W, H = 1200, 630
img = Image.new("RGB", (W, H), "#080d17")
px = np.array(img).astype(np.float32)

y, x = np.mgrid[0:H, 0:W]

def glow(cx, cy, radius, color, strength):
    d = np.sqrt((x - cx) ** 2 + (y - cy) ** 2)
    a = np.clip(1 - d / radius, 0, 1) ** 2 * strength
    for i in range(3):
        px[:, :, i] += color[i] * a

glow(190, 90, 620, (37, 99, 235), 0.55)
glow(1040, 40, 520, (6, 182, 212), 0.35)
glow(1100, 580, 460, (37, 99, 235), 0.18)

# faint grid
grid = ((x % 40 == 0) | (y % 40 == 0)).astype(np.float32) * 0.035
px += (np.array([148, 163, 184], dtype=np.float32) * grid[:, :, None])

img = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8))
d = ImageDraw.Draw(img, "RGBA")


def font(size, bold=False):
    f = ImageFont.truetype(str(FONT), size)
    try:
        f.set_variation_by_name("SemiBold" if bold else "Regular")
    except Exception:
        pass
    return f


# logo mark
d.rounded_rectangle((72, 70, 136, 134), radius=18, fill=(37, 99, 235))
d.rounded_rectangle((88, 88, 120, 93), radius=2.5, fill=(255, 255, 255))
d.rounded_rectangle((88, 99, 110, 104), radius=2.5, fill=(255, 255, 255))
d.rounded_rectangle((88, 110, 116, 115), radius=2.5, fill=(255, 255, 255))

# wordmark
word = font(38, bold=True)
d.text((154, 82), "Anywhere", font=word, fill=(241, 245, 249))
w1 = d.textlength("Anywhere", font=word)
d.text((154 + w1, 82), "Flex", font=word, fill=(96, 165, 250))

# pill
pill = font(15)
label = "v1.0.2   ·   4,300+ class variants   ·   MIT"
tw = d.textlength(label, font=pill)
d.rounded_rectangle((74, 168, 74 + tw + 40, 202), radius=17, fill=(18, 35, 63), outline=(37, 99, 235, 120))
d.ellipse((90, 181, 98, 189), fill=(34, 197, 94))
d.text((108, 174), label, font=pill, fill=(147, 197, 253))

# headline
h1 = font(62, bold=True)
d.text((72, 242), "Build any layout,", font=h1, fill=(241, 245, 249), stroke_width=1, stroke_fill=(241, 245, 249))
d.text((72, 318), "anywhere.", font=h1, fill=(96, 165, 250), stroke_width=1, stroke_fill=(96, 165, 250))

# subtitle
sub = font(22)
d.text((74, 424), "Flexbox, grid, spacing, typography and motion", font=sub, fill=(163, 176, 194))
d.text((74, 456), "in one tiny, theme-native package.", font=sub, fill=(163, 176, 194))

# code card
d.rounded_rectangle((742, 238, 1128, 496), radius=18, fill=(11, 18, 32), outline=(30, 42, 61, 255), width=2)
d.rounded_rectangle((742, 238, 1128, 282), radius=18, fill=(15, 23, 42))
d.rectangle((742, 266, 1128, 282), fill=(15, 23, 42))
for i, color in enumerate([(248, 113, 113), (251, 191, 36), (52, 211, 153)]):
    d.ellipse((762 + i * 18, 252, 770 + i * 18, 260), fill=color)
d.text((820, 249), "dashboard.html", font=font(12), fill=(100, 116, 139))

code = font(14)
lines = [
    ('<section', (125, 211, 252), ' class="surface-card p-4"', (196, 181, 253), '>', (226, 232, 240)),
    ('  <div', (125, 211, 252), ' class="flex justify-content-between"', (196, 181, 253), '>', (226, 232, 240)),
    ('    <span', (125, 211, 252), ' class="text-4xl font-bold"', (196, 181, 253), '>', (226, 232, 240)),
    ('      Revenue', (134, 239, 172), '', (134, 239, 172), '', (134, 239, 172)),
    ('    </span>', (125, 211, 252), '', (125, 211, 252), '', (125, 211, 252)),
    ('  </div>', (125, 211, 252), '', (125, 211, 252), '', (125, 211, 252)),
    ('</section>', (125, 211, 252), '', (125, 211, 252), '', (125, 211, 252)),
]
yy = 306
for parts in lines:
    xx = 768
    for text, color in zip(parts[::2], parts[1::2]):
        if not text:
            continue
        d.text((xx, yy), text, font=code, fill=color)
        xx += d.textlength(text, font=code)
    yy += 25

# footer
d.text((74, 560), "anywhere-flex", font=font(16, bold=True), fill=(96, 165, 250))
d.text((74, 586), "Utility-first CSS for Anywhere UI", font=font(14), fill=(124, 138, 161))

img.save(OUT, optimize=True)
print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")
