"""Write src/data/lastmod.json: the real date each page's content last changed, taken from git history of dist/.

A page counts as changed only when its readable content changed: the visible text, the title, the meta description
or the JSON-LD (ignoring dateModified). Site-wide header, menus, sidebar and footer are ignored. Markup-only commits (scripts, asset version hashes, CSS, image hosts)
do not move the date. Run before build.py:  py tools/lastmod.py
"""
import json, os, re, subprocess
from collections import Counter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def git(*a):
    return subprocess.run(["git", *a], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace").stdout

def content(h):
    """Readable content of a built page, without markup, asset hashes or schema dates."""
    if not h:
        return ""
    ld = " ".join(re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', h))
    ld = re.sub(r'"date(Modified|Published)":"[^"]*"', "", ld)
    meta = " ".join(re.findall(r'<title>[\s\S]*?</title>|<meta name="description" content="[^"]*"', h))
    body = re.sub(r"<(script|style|header|nav|footer|aside)\b[\s\S]*?</\1>", " ", h)   # site-wide menus are not page content
    body = re.sub(r"<[^>]+>", " ", body)
    return " ".join((meta + " " + body + " " + ld).split())

files = [f for f in git("ls-files", "dist").splitlines() if f.endswith("index.html")]
out = {}
for f in files:
    hist = [l.split() for l in git("log", "--format=%h %cs", "--", f).splitlines()]   # newest first
    if not hist:
        continue
    date = hist[-1][1]                       # first commit of the page, if its content never changed after
    cur = content(git("show", f"{hist[0][0]}:{f}"))
    for i in range(len(hist) - 1):
        older = content(git("show", f"{hist[i + 1][0]}:{f}"))
        if older != cur:
            date = hist[i][1]
            break
        cur = older
    u = "/" + f[len("dist/"):-len("index.html")].rstrip("/")
    out[u] = date
json.dump(out, open(os.path.join(ROOT, "src", "data", "lastmod.json"), "w"), indent=0, sort_keys=True)
print(len(out), "pages;", dict(sorted(Counter(out.values()).items())))
