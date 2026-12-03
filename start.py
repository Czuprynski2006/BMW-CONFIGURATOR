"""Start the configurator on localhost; no Python packages required."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import webbrowser
import threading
import os
import io
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
os.chdir(ROOT)
LOCAL_THREE = ROOT / 'node_modules' / 'three' / 'build' / 'three.module.js'

class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        path = urlsplit(self.path).path
        if path in ('/', '/index.html') and LOCAL_THREE.is_file():
            html = (ROOT / 'index.html').read_text(encoding='utf-8').replace('https://cdn.jsdelivr.net/npm/three@0.169.0/', './node_modules/three/')
            data = html.encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            return io.BytesIO(data)
        return super().send_head()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

try:
    server = ThreadingHTTPServer(('127.0.0.1', 8000), Handler)
except OSError:
    server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
url = f'http://127.0.0.1:{server.server_port}/'
print('BMW M4 F82:', url, flush=True)
print('Three.js: ' + ('local npm package' if LOCAL_THREE.is_file() else 'online CDN (internet required)'), flush=True)
print('Keep this window open. Ctrl+C to stop.', flush=True)
threading.Timer(0.7, lambda: webbrowser.open(url)).start()
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
