#!/usr/bin/env python3
"""Local development and portfolio static server with clean English routing and API mocks."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse
import json
import os
import re
import sys

ROOT = Path(__file__).resolve().parent

LEGACY_REDIRECTS = {
    "/en": "/",
    "/en/": "/",
    "/en/profile": "/profile/",
    "/en/profile/": "/profile/",
    "/en/skills": "/skills/",
    "/en/skills/": "/skills/",
    "/en/skills/custom-wordpress": "/skills/llm-systems/",
    "/en/skills/custom-wordpress/": "/skills/llm-systems/",
    "/en/skills/ui-ux-design": "/skills/ai-agents-rag/",
    "/en/skills/ui-ux-design/": "/skills/ai-agents-rag/",
    "/en/skills/website-redesign": "/skills/data-pipelines/",
    "/en/skills/website-redesign/": "/skills/data-pipelines/",
    "/en/skills/technical-seo": "/skills/backend-cloud/",
    "/en/skills/technical-seo/": "/skills/backend-cloud/",
    "/en/portfolio": "/portfolio/",
    "/en/portfolio/": "/portfolio/",
    "/en/contact": "/contact/",
    "/en/contact/": "/contact/",
    "/en/privacy": "/privacy/",
    "/en/privacy/": "/privacy/",
    "/en/terms-conditions": "/terms-conditions/",
    "/en/terms-conditions/": "/terms-conditions/",
    "/profil": "/profile/",
    "/profil/": "/profile/",
    "/deksiotites": "/skills/",
    "/deksiotites/": "/skills/",
    "/erga": "/portfolio/",
    "/erga/": "/portfolio/",
    "/epikoinonia": "/contact/",
    "/epikoinonia/": "/contact/",
    "/prostasia-dedomenon": "/privacy/",
    "/prostasia-dedomenon/": "/privacy/",
    "/oroi-chrisis": "/terms-conditions/",
    "/oroi-chrisis/": "/terms-conditions/",
}

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")


class PortfolioHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".webp": "image/webp",
        ".woff2": "font/woff2",
        ".woff": "font/woff",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".ico": "image/x-icon",
        ".xml": "application/xml; charset=utf-8",
        ".txt": "text/plain; charset=utf-8",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), format % args))

    def send_json(self, status: int, payload: dict):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def send_redirect(self, location: str, status: int = 301):
        self.send_response(status)
        self.send_header("Location", location)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Allow", "GET, HEAD, POST, OPTIONS")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path)

        # Normalize legacy /en/* or legacy Greek paths to clean English root paths
        if path in LEGACY_REDIRECTS:
            target = LEGACY_REDIRECTS[path] + (f"?{parsed.query}" if parsed.query else "")
            return self.send_redirect(target)
        if path.startswith("/en/"):
            target = path[3:] + (f"?{parsed.query}" if parsed.query else "")
            return self.send_redirect(target)

        # Clean JSON endpoint metadata if hit via GET
        if path.startswith("/wp-json/"):
            return self.send_json(200, {"status": "ok", "endpoint": path})

        # Ensure directory URLs resolve cleanly or redirect missing trailing slash
        rel = path.lstrip("/")
        fs_path = ROOT / rel if rel else ROOT / "index.html"
        if rel and fs_path.is_dir() and not path.endswith("/"):
            target = path + "/" + (f"?{parsed.query}" if parsed.query else "")
            return self.send_redirect(target)

        if (fs_path.is_file()) or (fs_path.is_dir() and (fs_path / "index.html").is_file()):
            return super().do_GET()

        # Branded 404 fallback
        not_found = ROOT / "404.html"
        if not_found.is_file():
            data = not_found.read_bytes()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        self.send_error(404, "Page not found")

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path.rstrip("/")
        length = int(self.headers.get("Content-Length", "0") or "0")
        raw = self.rfile.read(min(length, 65536)) if length > 0 else b"{}"
        try:
            data = json.loads(raw.decode("utf-8") or "{}")
        except Exception:
            return self.send_json(400, {"code": "invalid", "message": "Invalid JSON payload."})

        if path == "/wp-json/dad-site/v1/contact":
            if data.get("website"):
                return self.send_json(400, {"code": "spam", "message": "Spam check failed."})
            name = str(data.get("name", "")).strip()
            email = str(data.get("email", "")).strip()
            message = str(data.get("message", "")).strip()
            if not name or not EMAIL_RE.match(email) or len(message) < 10:
                return self.send_json(400, {"code": "failed", "message": "Please check name, email, and message."})
            return self.send_json(200, {"code": "sent", "message": "Thank you for reaching out."})

        if path == "/wp-json/dad-site/v1/consent":
            return self.send_json(200, {"code": "ok"})

        return self.send_json(404, {"code": "not_found"})


class ReusableThreadingHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True


def main():
    port = int(os.environ.get("PORT", sys.argv[1] if len(sys.argv) > 1 else "8080"))
    server = ReusableThreadingHTTPServer(("127.0.0.1", port), PortfolioHandler)
    print(f"Serving Arpit Singh portfolio at http://127.0.0.1:{port}/", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
