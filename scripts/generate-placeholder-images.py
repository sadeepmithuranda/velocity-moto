from PIL import Image, ImageDraw, ImageFont
import math, os

OUT = "public"
os.makedirs(OUT, exist_ok=True)

INK = (11, 13, 16)
CHARCOAL = (22, 25, 29)
RED = (226, 52, 40)
AMBER = (242, 169, 59)
OFFWHITE = (242, 241, 237)
ASH = (74, 80, 89)

def font(size):
    for path in [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
    ]:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()

def stripes(draw, w, h, base_y, colors, thickness=14, gap=10, skew=40):
    x = -skew * 2
    i = 0
    while x < w + skew * 2:
        c = colors[i % len(colors)]
        draw.polygon(
            [
                (x, base_y + h),
                (x + thickness, base_y + h),
                (x + thickness + skew, base_y),
                (x + skew, base_y),
            ],
            fill=c,
        )
        x += thickness + gap
        i += 1

def category_image(name, sub, filename, seed):
    w, h = 800, 600
    img = Image.new("RGB", (w, h), INK)
    d = ImageDraw.Draw(img)

    # angled charcoal panel
    d.polygon([(0, h * 0.15), (w, 0), (w, h), (0, h)], fill=CHARCOAL)

    # diagonal red accent block, position varies by seed
    off = (seed * 137) % 200 - 100
    d.polygon(
        [
            (w * 0.55 + off * 0.3, h),
            (w * 0.95 + off * 0.3, h),
            (w * 0.65 + off * 0.3, 0),
            (w * 0.30 + off * 0.3, 0),
        ],
        fill=RED,
    )

    # speed stripes signature motif, bottom-left
    stripes(d, w, 46, h - 90, [AMBER, OFFWHITE, RED], thickness=16, gap=12, skew=30)

    # concentric arc suggesting a wheel, subtle
    cx, cy, r = w * 0.22 + (seed * 11 % 40), h * 0.62, 70
    for rr in range(r, r + 3):
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], outline=ASH, width=2)

    f_big = font(46)
    f_small = font(22)
    d.text((48, 40), name.upper(), font=f_big, fill=OFFWHITE)
    d.text((48, 100), sub.upper(), font=f_small, fill=AMBER)

    img.save(os.path.join(OUT, filename), quality=88)

def product_image(name, tag, filename, accent, seed):
    w, h = 900, 700
    img = Image.new("RGB", (w, h), CHARCOAL)
    d = ImageDraw.Draw(img)

    d.rectangle([0, 0, w, h * 0.14], fill=INK)
    d.polygon([(0, h), (w, h), (w, h * 0.78), (0, h * 0.9)], fill=INK)

    # abstract angular "silhouette" built from polygons (not a real vehicle render)
    base_x = w * 0.18 + (seed * 23 % 40)
    body_pts = [
        (base_x, h * 0.62),
        (base_x + 120, h * 0.50),
        (base_x + 260, h * 0.52),
        (base_x + 420, h * 0.44),
        (base_x + 520, h * 0.58),
        (base_x + 470, h * 0.66),
        (base_x + 90, h * 0.68),
    ]
    d.polygon(body_pts, fill=accent)

    # two wheel circles
    for wx in (base_x + 70, base_x + 430):
        d.ellipse([wx - 55, h * 0.62, wx + 55, h * 0.62 + 110], outline=OFFWHITE, width=8)
        d.ellipse([wx - 22, h * 0.62 + 33, wx + 22, h * 0.62 + 77], fill=OFFWHITE)

    stripes(d, w, 40, h - 60, [RED, AMBER, OFFWHITE], thickness=14, gap=10, skew=26)

    f_big = font(52)
    f_small = font(24)
    d.text((44, 34), name.upper(), font=f_big, fill=OFFWHITE)
    d.text((44, 96), tag.upper(), font=f_small, fill=accent)

    img.save(os.path.join(OUT, filename), quality=88)

category_image("Street Bikes", "Everyday Commuters", "cat1.jpg", 1)
category_image("Sport Series", "Track-Bred Performance", "cat2.jpg", 2)
category_image("Scooters", "City Cruisers", "cat3.jpg", 3)
category_image("Adventure", "Built For Distance", "cat4.jpg", 4)

product_image("Vantra 150", "Street • 150cc", "pro1.jpg", RED, 1)
product_image("Corsara RR", "Sport • 155cc", "pro2.jpg", AMBER, 2)
product_image("Glide 125", "Scooter • 125cc", "pro3.jpg", (90, 170, 210), 3)

print("done")
