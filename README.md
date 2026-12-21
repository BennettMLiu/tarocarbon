# tarocarbon.com

Static copy of the Taro Carbon site, moved off Framer to GitHub Pages. GitHub Pages serves `docs/`.

- `docs/*.html` and `docs/_ext/`: the Framer pages and every asset they load (JS modules, fonts, images), rewritten to local paths so nothing loads from Framer.
- `docs/Training-Series.html`: the Agricultural Training Series page. Plain HTML and CSS in the site's style, no Framer code.
- `tools/mirror.py`: downloads the live Framer pages and assets (only works while the Framer site is up).
- `tools/build.py`: rewrites the mirrored files for self-hosting. Re-run after `mirror.py`.
- `tools/fetch_feather.py`: downloads the Feather icon modules Framer loads at runtime.
- `tools/serve.py`: local server that maps `/About` to `About.html` like GitHub Pages does. `python3 tools/serve.py 8765`.
