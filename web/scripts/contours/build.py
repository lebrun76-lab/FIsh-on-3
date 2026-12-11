"""Builds web/public/bg/hauraki-contours.svg, the faint page background.
Source: LINZ "Depth contour polyline (Hydro, 1:90k - 1:350k)" (data.linz.govt.nz layer 50448, CC BY 4.0), via the
snapshot in the nzsf R package (github.com/quantifish/nzsf, data/depth_contour_polyline_hydro_190k_1350k.rda).
Usage: pip install rdata; curl -L -o d90.rda <that .rda>; python build.py 10,20,30,50 1.5
Area: Hauraki Gulf, 174.55E to 175.65E, 36.15S to 37.05S. Lines simplified (Douglas-Peucker, 1.5 units of 1000).
"""
import rdata, math, warnings, json, sys
warnings.filterwarnings("ignore")
o = rdata.conversion.convert(rdata.parser.parse_file("d90.rda"), default_encoding="utf8")
d = o["depth_contour_polyline_hydro_190k_1350k"]
W, E, S, N = 174.55, 175.65, -37.05, -36.15   # Hauraki Gulf
DEPTHS = [float(x) for x in sys.argv[1].split(",")] if len(sys.argv) > 1 else [10, 20, 50, 100]
TOL = float(sys.argv[2]) if len(sys.argv) > 2 else 1.2
from collections import Counter
k = math.cos(math.radians((S + N) / 2))
VW = 1000; VH = round(VW * (N - S) / ((E - W) * k))
def xy(lon, lat): return ((lon - W) / (E - W) * VW, (N - lat) / (N - S) * VH)
def rdp(pts, eps):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1e-9
    i, dm = 0, 0
    for j in range(1, len(pts) - 1):
        x, y = pts[j]
        dd = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / L if L > 1e-9 else math.hypot(x - x1, y - y1)
        if dd > dm: i, dm = j, dd
    if dm > eps: return rdp(pts[:i + 1], eps)[:-1] + rdp(pts[i:], eps)
    return [pts[0], pts[-1]]
sys.setrecursionlimit(100000)
cnt = Counter()
paths = {dep: [] for dep in DEPTHS}
for dep, g in zip(d["depth"], d["geometry"]):
    if dep not in paths: continue
    arr = [(p[0], p[1]) for p in g] if not hasattr(g, "shape") else [(r[0], r[1]) for r in g]
    # clip: keep runs inside bbox (slightly padded)
    run = []
    runs = []
    for lon, lat in arr:
        if W - .02 <= lon <= E + .02 and S - .02 <= lat <= N + .02: run.append(xy(lon, lat))
        elif run: runs.append(run); run = []
    if run: runs.append(run)
    for r in runs:
        s = rdp(r, TOL)
        if len(s) < 2: continue
        if math.hypot(s[-1][0]-s[0][0], s[-1][1]-s[0][1]) < 4 and len(s) < 4: continue
        paths[dep].append("M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in s))
        cnt[dep] += 1
op = {10: .9, 20: .8, 30: .7, 50: .6}
out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VW} {VH}" preserveAspectRatio="xMidYMid slice">',
       f'<!-- Depth contours {"/".join(str(int(x)) for x in DEPTHS)} m, Hauraki Gulf. Source: LINZ Depth contour polyline (Hydro, 1:90k - 1:350k), CC BY 4.0. Not for navigation. -->',
       '<g fill="none" stroke="#5B7F99" opacity="0.28" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke">']
for dep in DEPTHS:
    out.append(f'<path stroke-opacity="{op.get(int(dep), .6)}" stroke-width="1" d="{"".join(paths[dep])}"/>')
out.append("</g></svg>")
open("hauraki-contours.svg", "w").write("\n".join(out))
print(dict(cnt), VW, VH, len("\n".join(out)))
