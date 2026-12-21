"""Local static server that mimics GitHub Pages: /About serves About.html."""
import http.server, os, sys
DOCS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs")
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=DOCS, **k)
    def send_head(s):
        p = s.path.split("?")[0]
        if p != "/" and not os.path.splitext(p)[1] and os.path.isfile(os.path.join(DOCS, p.lstrip("/") + ".html")):
            s.path = p + ".html"
        return super().send_head()
    def log_message(s, *a): pass
http.server.ThreadingHTTPServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8765), H).serve_forever()
