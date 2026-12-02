"""Draws the Günlük Dua emblem: the Canterbury cross (kaynak-512.png) with a larger Turkish flag medallion inside a
gold compass rose at its centre. Usage: python3 tools/amblem/make.py OUT.png [size] [flag_radius_px_of_512]
Used: radius 42 for the large home-page emblem (img/amblem.webp), 56 for the app icons and the header logo."""
import math, sys, os
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
RED, WHITE, GOLD, GOLD_D, GOLD_L, LEAD, WINE = (227,10,23,255), (255,255,255,255), (214,170,84,255), (166,118,44,255), (240,210,140,255), (36,20,14,255), (120,10,24,255)
def make(size=512, rf=30.0):
    S = 4096; k = S / 512.0
    im = Image.open(os.path.join(HERE, 'kaynak-512.png')).convert('RGBA').resize((S, S), Image.LANCZOS)
    d = ImageDraw.Draw(im); cx = cy = 256 * k
    def P(x, y): return (cx + x * k, cy + y * k)
    def circ(r, fill, x=0, y=0): d.ellipse((cx + (x - r) * k, cy + (y - r) * k, cx + (x + r) * k, cy + (y + r) * k), fill=fill)
    # compass rose: 8 two-tone points behind the flag, cardinal long, diagonal short
    def point(ang, L, w):
        a = math.radians(ang); ux, uy = math.sin(a), -math.cos(a); px, py = -uy, ux
        tip = (ux * L, uy * L); l = (px * w + ux * (rf * .55), py * w + uy * (rf * .55)); r = (-px * w + ux * (rf * .55), -py * w + uy * (rf * .55))
        o = 1.1; tipo = (ux * (L + o * 1.6), uy * (L + o * 1.6))
        d.polygon([P(*tipo), P(l[0] + px * o, l[1] + py * o), P(0, 0), P(r[0] - px * o, r[1] - py * o)], fill=LEAD)
        d.polygon([P(*tip), P(*l), P(0, 0)], fill=GOLD_L); d.polygon([P(*tip), P(0, 0), P(*r)], fill=GOLD_D)
    for ang in (45, 135, 225, 315): point(ang, rf + 14, 6.5)
    for ang in (90, 180, 270): point(ang, rf + 20, 8.5)
    point(0, rf + 15, 8.5)
    # small cross on the north point, as on the Compass Rose of the Anglican Communion
    top = -(rf + 15); arm = 3.4
    for (x0, y0, x1, y1) in ((-1.9, top - 12.5, 1.9, top + 1.5), (-5.2, top - 9.6, 5.2, top - 5.8)):
        d.rectangle((*P(x0 - 1.1, y0 - 1.1), *P(x1 + 1.1, y1 + 1.1)), fill=LEAD)
    for (x0, y0, x1, y1) in ((-1.9, top - 12.5, 1.9, top + 1.5), (-5.2, top - 9.6, 5.2, top - 5.8)):
        d.rectangle((*P(x0, y0), *P(x1, y1)), fill=GOLD)
    # the flag medallion
    circ(rf + 4.2, LEAD); circ(rf + 3.2, GOLD); circ(rf + .9, WINE); circ(rf, RED)
    R = .547 * rf; ox = -.5 * R               # crescent and star fill the disc; the star sits in the crescent's mouth
    circ(R, WHITE, ox); circ(.8 * R, RED, ox + .25 * R)
    sx, ro = ox + 1.45 * R, .55 * R; ri = ro * .382
    d.polygon([P(sx + (ro if i % 2 == 0 else ri) * math.cos(math.pi + i * math.pi / 5), (ro if i % 2 == 0 else ri) * math.sin(math.pi + i * math.pi / 5)) for i in range(10)], fill=WHITE)
    return im.resize((size, size), Image.LANCZOS)
if __name__ == '__main__':
    out = sys.argv[1]; size = int(sys.argv[2]) if len(sys.argv) > 2 else 512; rf = float(sys.argv[3]) if len(sys.argv) > 3 else 42
    make(size, rf).save(out)
