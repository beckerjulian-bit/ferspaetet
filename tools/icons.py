# Erzeugt die App-Icons (PNG) für die Web-App: Pixel-Wecker auf Nachthimmel, Zeiger auf 8:01.
# Start im Projektordner:  python3 tools/icons.py   →  icons/icon-180.png, icon-192.png, icon-512.png, icon-maskable-512.png
# Braucht Pillow (pip install pillow). Das Motiv sitzt mittig in einem 32×32-Raster, alles Wichtige
# im inneren Kreis, damit es auch als „maskable“ Icon (runde Maske unter Android) nicht abgeschnitten wird.
import os, math
from PIL import Image

N = 32
BG_TOP, BG_BOT = (36, 32, 92), (74, 52, 120)
COL = {
    'k': (29, 26, 23),     # Kontur
    'r': (217, 71, 59),    # Wecker rot
    'R': (160, 44, 38),    # Wecker Schatten
    'w': (244, 244, 244),  # Zifferblatt
    'g': (200, 200, 210),  # Zifferblatt Schatten
    'y': (255, 210, 63),   # Glocken gelb
    'Y': (200, 150, 30),
    's': (255, 255, 255),  # Sterne
    'b': (90, 200, 240),   # Zeigerspitze
}

def grid():
    g = [[None] * N for _ in range(N)]
    def put(x, y, c):
        if 0 <= x < N and 0 <= y < N: g[y][x] = c
    cx, cy = 15.5, 17.5
    # Glocken oben links/rechts
    for (bx, by) in ((8, 7), (23, 7)):
        for y in range(by - 4, by + 4):
            for x in range(bx - 4, bx + 4):
                d = (x - bx + .5) ** 2 + (y - by + .5) ** 2
                if d <= 14: put(x, y, 'k' if d > 7 else ('Y' if y >= by + 1 else 'y'))
    # Bügel
    for x in range(12, 20): put(x, 5, 'k')
    put(15, 6, 'k'); put(16, 6, 'k')
    # Füße
    for (fx, d) in ((9, -1), (22, 1)):
        put(fx, 27, 'k'); put(fx + d, 28, 'k'); put(fx + 2 * d, 28, 'k')
    # Gehäuse
    for y in range(N):
        for x in range(N):
            d = math.hypot(x + .5 - cx - .5, y + .5 - cy - .5)
            if d <= 10.5:
                if d > 9.5: put(x, y, 'k')
                elif d > 7.6: put(x, y, 'R' if (x + y) > 34 else 'r')
                elif d > 6.8: put(x, y, 'k')
                else: put(x, y, 'g' if (x + y) > 40 else 'w')
    mx, my = 16, 18
    # Stundenmarken
    for a in range(0, 360, 90):
        r = math.radians(a)
        put(round(mx + math.sin(r) * 5.6 - .5), round(my - math.cos(r) * 5.6 - .5), 'k')
    # Minutenzeiger auf 12 (8:01 → fast senkrecht), Stundenzeiger Richtung 8
    for i in range(0, 6): put(mx - 1 + (0 if i < 5 else 0), my - 1 - i, 'k')
    a = math.radians(240 + 0.5)
    for i in range(0, 5):
        put(round(mx - .5 + math.sin(a) * i), round(my - .5 - math.cos(a) * i), 'k')
    put(mx - 1, my - 6, 'b')
    put(mx - 1, my - 1, 'r')
    # Sterne
    for (x, y) in ((3, 3), (27, 2), (29, 13), (2, 18), (5, 29), (28, 27), (20, 1)):
        put(x, y, 's')
    return g

def render(size, m=0):
    # m = Rand in Rasterpunkten rundherum (für maskable: Motiv kleiner, Hintergrund läuft weiter)
    g, M = grid(), N + 2 * m
    img = Image.new('RGB', (M, M))
    px = img.load()
    for y in range(M):
        t = y / (M - 1)
        bg = tuple(round(BG_TOP[i] + (BG_BOT[i] - BG_TOP[i]) * t) for i in range(3))
        for x in range(M):
            c = g[y - m][x - m] if m <= x < M - m and m <= y < M - m else None
            px[x, y] = COL[c] if c else bg
    return img.resize((size, size), Image.NEAREST)

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, 'icons')
os.makedirs(out, exist_ok=True)
for s in (180, 192, 512):
    render(s).save(os.path.join(out, f'icon-{s}.png'), optimize=True)
render(512, m=4).save(os.path.join(out, 'icon-maskable-512.png'), optimize=True)
print('ok')
