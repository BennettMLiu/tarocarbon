import re, os, sys, urllib.request, urllib.parse, concurrent.futures as cf
OUT = sys.argv[1]
PAGES = ["/", "/Reforestation", "/Contact", "/About", "/About-us", "/Grasslands", "/Paddies"]
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"
HOSTS = ["framerusercontent.com", "fonts.gstatic.com", "app.framerstatic.com", "fonts.googleapis.com"]
ABS = re.compile(r'https://(?:' + "|".join(re.escape(h) for h in HOSTS) + r')/[^\s"\'`()<>\\,]+')
REL = re.compile(r'["\'`](\.\.?/[^"\'`\s]+?\.(?:m?js|css|json))["\'`]')
TEXT_EXT = (".mjs", ".js", ".css", ".json", ".html", ".svg")
def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()
def local_path(url):
    p = urllib.parse.urlsplit(url)
    path = urllib.parse.unquote(p.path)
    return os.path.join(OUT, "_ext", p.netloc, path.lstrip("/"))
def clean(u):
    u = u.replace("&amp;", "&")
    return u.split("?")[0].split("#")[0]
seen = set(); queue = []
def add(u):
    u = clean(u)
    if u.endswith("/") or u in seen: return
    seen.add(u); queue.append(u)
pages = {}
for pg in PAGES:
    html = fetch("https://tarocarbon.com" + pg).decode("utf-8")
    pages[pg] = html
    for m in ABS.findall(html): add(m)
failed = []
def get(u):
    try:
        data = fetch(u)
    except Exception as e:
        return u, None, str(e)
    return u, data, None
while queue:
    batch, queue[:] = queue[:], []
    with cf.ThreadPoolExecutor(16) as ex:
        for u, data, err in ex.map(get, batch):
            if data is None:
                failed.append((u, err)); continue
            lp = local_path(u); os.makedirs(os.path.dirname(lp), exist_ok=True)
            open(lp, "wb").write(data)
            if u.endswith(TEXT_EXT):
                t = data.decode("utf-8", "replace")
                for m in ABS.findall(t): add(m)
                for m in REL.findall(t): add(urllib.parse.urljoin(u, m))
for pg, html in pages.items():
    name = "index.html" if pg == "/" else pg.lstrip("/") + ".html"
    open(os.path.join(OUT, "_orig_" + name), "w").write(html)
print("assets:", len(seen), "failed:", len(failed))
for f in failed: print("FAIL", f)
