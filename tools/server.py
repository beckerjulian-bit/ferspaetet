# Lokaler Testserver für „Zu spät!“ – liefert alle Dateien ohne Zwischenspeichern aus,
# damit der Browser nach jeder Änderung sofort den neuen Stand lädt.
# Start im Projektordner:  python3 tools/server.py   →  http://127.0.0.1:8123/  (direkt Kapitel 4: /?kapitel=4)
import http.server, functools, os

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
http.server.ThreadingHTTPServer(('127.0.0.1', 8123), functools.partial(NoCache, directory=root)).serve_forever()
