#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif for ARA 1713.

Draws the dark pink platform attempt cards (squat / bench / deadlift,
opener-second-third) mirroring the real page, with the deterministic
demo numbers. Pillow only; no network.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

BG = (23, 10, 18)
CARD = (42, 18, 33)
CARD2 = (30, 12, 24)
PINK = (244, 114, 182)
PINK_D = (219, 39, 119)
PINK_XD = (131, 24, 67)
LIGHT = (253, 242, 248)
MUTED = (231, 184, 208)
FAINT = (192, 132, 168)

LIFTS = [
    ("Squat", "training max 172.5 kg", [("1 · Opener", "157.5", "91.3%"), ("2 · Second", "167.5", "97.1%"), ("3 · Third", "175", "101.45%")]),
    ("Bench press", "training max 92.5 kg", [("1 · Opener", "85", "91.89%"), ("2 · Second", "90", "97.3%"), ("3 · Third", "95", "102.7%")]),
    ("Deadlift", "training max 202.5 kg", [("1 · Opener", "185", "91.36%"), ("2 · Second", "197.5", "97.53%"), ("3 · Third", "205", "101.23%")]),
]
SHADES = [PINK_XD, PINK_D, PINK]


def font(size, bold=False):
    return ImageFont.truetype(BOLD if bold else FONT, size)


def rounded(d, box, radius, fill=None, outline=None, width=1):
    d.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_frame(highlight=-1, total="475"):
    W, H = 1280, 800
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # soft pink glows
    for cx, cy, r, a in [(1120, -60, 420, 60), (60, 820, 380, 45)]:
        for i in range(r, 0, -14):
            d.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(244, 114, 182, max(0, a - i // 8)))
    # header
    rounded(d, [48, 40, 118, 110], 18, fill=PINK)
    d.text((83, 75), "1713", font=font(22, True), fill=(42, 10, 28), anchor="mm")
    d.text((140, 44), "Powerlifting Meet Planner", font=font(38, True), fill=LIGHT)
    d.text((140, 90), "Attempt selection and total planner — platform cards, computed locally.",
           font=font(19), fill=MUTED)
    # language pills
    x = 1020
    for label, on in [("EN", True), ("PT", False), ("ES", False)]:
        rounded(d, [x, 48, x + 62, 88], 20, fill=PINK if on else (255, 255, 255, 18),
                outline=(244, 114, 182, 140))
        d.text((x + 31, 68), label, font=font(17, True),
               fill=(42, 10, 28) if on else (249, 168, 212), anchor="mm")
        x += 72
    # hero
    rounded(d, [48, 140, 1232, 292], 24, fill=(255, 255, 255, 12), outline=(244, 114, 182, 70))
    d.text((80, 162), "PLANNED TOTAL (THIRDS)", font=font(16, True), fill=FAINT)
    d.text((78, 186), f"{total} kg", font=font(84, True), fill=PINK)
    pills = ["Floor · openers 427.5 kg", "Secure · seconds 455 kg", "DOTS 486.67",
             "Class 69 · 0.6 kg under", "Maya Ribeiro · 68.4 kg"]
    px, py = 560, 176
    for p in pills:
        w = d.textlength(p, font=font(17)) + 34
        if px + w > 1200:
            px, py = 560, py + 52
        rounded(d, [px, py, px + w, py + 40], 20, fill=(244, 114, 182, 34),
                outline=(244, 114, 182, 110))
        d.text((px + w / 2, py + 20), p, font=font(17), fill=LIGHT, anchor="mm")
        px += w + 12
    # attempt cards
    cw, gap, y0 = 384, 16, 322
    for ci, (name, tm, attempts) in enumerate(LIFTS):
        x0 = 48 + ci * (cw + gap)
        rounded(d, [x0, y0, x0 + cw, y0 + 400], 24, fill=CARD, outline=(244, 114, 182, 90))
        d.text((x0 + 26, y0 + 22), name, font=font(27, True), fill=LIGHT)
        d.text((x0 + 26, y0 + 58), tm, font=font(17), fill=MUTED)
        ay = y0 + 96
        for ai, (role, kg, pct) in enumerate(attempts):
            hot = highlight == ci * 3 + ai
            fill = (244, 114, 182, 90) if hot else (0, 0, 0, 90)
            rounded(d, [x0 + 22, ay, x0 + cw - 22, ay + 78], 16, fill=fill)
            d.rectangle([x0 + 22, ay + 10, x0 + 28, ay + 72], fill=SHADES[ai])
            d.text((x0 + 44, ay + 14), role.upper(), font=font(14, True), fill=(249, 168, 212))
            d.text((x0 + 44, ay + 34), kg, font=font(40, True), fill=LIGHT)
            d.text((x0 + cw - 44, ay + 44), pct, font=font(17), fill=MUTED, anchor="ra")
            ay += 88
        d.text((x0 + 26, ay + 4), "WARM-UP RAMP", font=font(13, True), fill=FAINT)
    d.text((48, 748), "Local and private · 127.0.0.1:17130 · EN / PT / ES · zero dependencies",
           font=font(17), fill=FAINT)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(highlight=8).save(ASSETS / "print.png")
    frames = []
    totals = ["427.5", "455", "475"]
    for i in range(9):
        frames.append(draw_frame(highlight=i, total=totals[min(2, i // 3)]))
    frames += [draw_frame(highlight=8, total="475")] * 3
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=420, loop=0, optimize=True)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
