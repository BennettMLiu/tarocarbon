"""Download every Feather icon module Framer's Feather component can load, as docs/_ext/framer.com/m/feather-icons/<name>.mjs."""
import os, re, glob, urllib.request, urllib.error, concurrent.futures as cf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "docs", "_ext", "framer.com", "m", "feather-icons")
src = open(glob.glob(os.path.join(ROOT, "docs", "_ext", "framerusercontent.com", "sites", "*", "Feather*.mjs"))[0]).read()
names = re.search(r'w=`(activity\.[^`]+)`\.split', src).group(1).split(".")
os.makedirs(OUT, exist_ok=True)
def get(name):
    try:
        return fetch(name)
    except urllib.error.HTTPError as e:
        print("skip", name, e.code)
def fetch(name):
    stub = urllib.request.urlopen("https://framer.com/m/feather-icons/%s.js@0.0.29" % name, timeout=60).read().decode()
    real = re.search(r'export \* from "(https://framerusercontent\.com/modules/[^"]+)"', stub).group(1)
    open(os.path.join(OUT, name + ".mjs"), "wb").write(urllib.request.urlopen(real, timeout=60).read())
    return name
with cf.ThreadPoolExecutor(16) as ex:
    print(len([n for n in ex.map(get, names) if n]), "of", len(names), "icons")
