"""Turn the mirrored Framer site into self-hosted pages in docs/.

- Rewrites framerusercontent / Google Fonts / framerstatic URLs to /_ext/<host>/...
- Framer's image CDN resizes with ?scale-down-to=N; static hosting can't, so each
  resized copy listed in tools/scaled-variants.txt is stored at images/sd-N/<name>
  and Framer's URL helper (lo) is patched to point at those copies.
- Framer's image helpers call new URL(src) with no base, which throws on
  root-relative URLs, so those calls get document.baseURI as base.
- Drops Framer analytics and the on-page editor bar.
"""
import os, re, glob, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")
EXT = os.path.join(DOCS, "_ext")
HOSTS = ["framerusercontent.com", "fonts.gstatic.com", "app.framerstatic.com", "fonts.googleapis.com"]
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"
SD = re.compile(r'(/_ext/framerusercontent\.com/(?:images|assets)/)([A-Za-z0-9_-]+\.[a-z0-9]+)\?scale-down-to=(\d+)')

variants = set()
for line in open(os.path.join(ROOT, "tools", "scaled-variants.txt")):
    m = re.match(r'https://framerusercontent\.com/(images|assets)/([^?]+)\?scale-down-to=(\d+)', line.strip())
    if not m: continue
    kind, name, n = m.groups(); variants.add(n + "/" + name)
    dest = os.path.join(EXT, "framerusercontent.com", kind, "sd-" + n, name)
    if not os.path.exists(dest):
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        req = urllib.request.Request(line.strip(), headers={"User-Agent": UA})
        open(dest, "wb").write(urllib.request.urlopen(req, timeout=60).read())

def rewrite(t):
    for h in HOSTS:
        t = t.replace("https://" + h + "/", "/_ext/" + h + "/")
    return SD.sub(lambda m: m.group(1) + "sd-" + m.group(3) + "/" + m.group(2) if (m.group(3) + "/" + m.group(2)) in variants else m.group(1) + m.group(2), t)

LO_ORIG = "function lo(e,t){try{let n=new URL(e);return t?n.searchParams.set(`scale-down-to`,`${t}`):n.searchParams.delete(`scale-down-to`),n.toString()}catch{return e}}"
LO_NEW = ("function lo(e,t){let m=/^(?:[a-z]+:\\/\\/[^/]+)?(\\/_ext\\/framerusercontent\\.com\\/(?:images|assets)\\/)(?:sd-\\d+\\/)?([^/?#]+)/.exec(e);"
          "if(m)return t&&__TC_SD.has(t+`/`+m[2])?m[1]+`sd-`+t+`/`+m[2]:m[1]+m[2];"
          "try{let n=new URL(e,document.baseURI);return t?n.searchParams.set(`scale-down-to`,`${t}`):n.searchParams.delete(`scale-down-to`),n.toString()}catch{return e}}")
PATCHES = [
    (LO_ORIG, LO_NEW),
    ("let n=new URL(t.src);return n.searchParams.delete(`scale-down-to`)", "let n=new URL(t.src,document.baseURI);return n.searchParams.delete(`scale-down-to`)"),
    ("return new Promise((t,n)=>{try{new URL(e);let r=new Image", "return new Promise((t,n)=>{try{new URL(e,document.baseURI);let r=new Image"),
]
for f in glob.glob(os.path.join(EXT, "**", "*"), recursive=True):
    if not (os.path.isfile(f) and f.endswith((".mjs", ".js", ".css", ".json"))): continue
    t = open(f, encoding="utf-8").read(); n = rewrite(t)
    if os.path.basename(f).startswith("framer.") and f.endswith(".mjs"):
        for a, b in PATCHES:
            if a in n: n = n.replace(a, b)
            elif b not in n: raise SystemExit("patch target missing in %s: %s" % (f, a[:60]))
        decl = "const __TC_SD=new Set(%s);" % repr(sorted(variants)).replace("'", '"')
        n = re.sub(r'^const __TC_SD=new Set\(\[.*?\]\);', '', n)
        n = decl + n
    if os.path.basename(f).startswith("Feather") and "T=`https://framer.com/m/feather-icons/`" in n:
        # Feather icons load at runtime from framer.com; serve local copies (tools/fetch_feather.py)
        n = n.replace("T=`https://framer.com/m/feather-icons/`", "T=`/_ext/framer.com/m/feather-icons/`")
        n = n.replace("import(`${T}${b}.js@0.0.29`)", "import(`${T}${b}.mjs`)")
    if os.path.basename(f).startswith("script_main") and "EditorBar:s===void 0?void 0:" in n:
        # never load Framer's on-page editor bar from framer.com
        n = n.replace("EditorBar:s===void 0?void 0:", "EditorBar:void 0&&")
    if n != t: open(f, "w", encoding="utf-8").write(n)

for f in glob.glob(os.path.join(ROOT, "tools", "framer-original", "_orig_*.html")):
    name = os.path.basename(f)[len("_orig_"):]
    t = open(f, encoding="utf-8").read()
    t = re.sub(r'<script async src="https://events\.framer\.com/script[^>]*></script>', "", t)
    t = re.sub(r'<script>try\{if\(localStorage\.getItem\("__framer_force_showing_editorbar_since"\)\).*?</script>', "", t)
    t = rewrite(t)
    t = re.sub(r'(<meta (?:property|name)="(?:og|twitter):image" content=")/', r'\1https://tarocarbon.com/', t)
    open(os.path.join(DOCS, name), "w", encoding="utf-8").write(t)
    print("wrote", name)
print(len(variants), "scaled variants")
