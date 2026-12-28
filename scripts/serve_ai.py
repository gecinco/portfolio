from pathlib import Path
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from importlib import import_module
from threading import Lock
import sys, json

ROOT = Path(__file__).resolve().parents[1]
HOST = '127.0.0.1:8050'
projects = {}
busy = Lock()
for slug, domain in [('venue-rag','retrieval'),('ops-agent','agent'),('prompt-bench','benchmark')]:
    sys.path.insert(0, str(ROOT.parent / slug))
    module = import_module(f"{slug.replace('-', '_')}.{domain}")
    projects['/run/'+slug] = module.run

class Handler(BaseHTTPRequestHandler):
    def respond(self, code, data):
        html = isinstance(data, str)
        body = (data if html else json.dumps(data)).encode()
        self.send_response(code)
        self.send_header('Content-Type', ('text/html' if html else 'application/json')+'; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Frame-Options','DENY')
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.headers.get('Host') != HOST:
            return self.respond(403,{})
        path = self.path.split('?',1)[0]
        if path in ('/assets/site.js','/assets/site.css'):
            body = (ROOT / path[1:]).read_bytes()
            self.send_response(200)
            self.send_header('Content-Type','text/javascript' if path.endswith('.js') else 'text/css')
            self.send_header('Content-Length',str(len(body)))
            self.end_headers()
            return self.wfile.write(body)
        if path not in ('/', '/index.html'):
            return self.respond(404,{})
        site = (ROOT/'index.html').read_text('utf8')
        self.respond(200,site.replace('<body>', '<meta name="local-demo" content="1"><body>',1))

    def do_POST(self):
        if self.headers.get('Host') != HOST or self.headers.get('Origin') != 'http://'+HOST:
            return self.respond(403, {})
        if self.path not in projects or self.headers.get_content_type() != 'application/json':
            return self.respond(400, {})
        try:
            n = int(self.headers.get('Content-Length', '0'))
            if not 0 < n <= 8192:
                raise ValueError()
            question = json.loads(self.rfile.read(n))['text']
            if not isinstance(question,str) or not 0 < len(question.strip()) <= 600:
                raise ValueError()
        except (ValueError, KeyError, TypeError):
            return self.respond(400, {'error':'Use entre 1 e 600 caracteres.'})
        if not busy.acquire(False):
            return self.respond(429, {'error':'Aguarde o processamento anterior.'})
        try:
            result = projects[self.path](question.strip(), live=True)
        except Exception:
            return self.respond(502, {'error':'Confira se o Ollama e o modelo local estão disponíveis e tente novamente.'})
        finally:
            busy.release()
        self.respond(200, result)

if __name__ == '__main__':
    print('http://'+HOST,flush=True)
    ThreadingHTTPServer(('127.0.0.1',8050),Handler).serve_forever()
