#!/usr/bin/env python3
"""
Custom Localhost Server for cloned D.A.D. portfolio (d-a-d.gr)
Supports clean URLs, proper MIME types for ES modules, web workers, fonts, webp images,
and mock endpoints for consent and contact form submission.
"""

import os
import sys
import json
import mimetypes
import urllib.parse
from http.server import HTTPServer, SimpleHTTPRequestHandler

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))

# Ensure custom and modern MIME types are properly registered
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/javascript", ".mjs")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("font/woff", ".woff")
mimetypes.add_type("application/json", ".json")

class DadHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def do_POST(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path

        if path == "/wp-json/dad-site/v1/consent":
            # Cookie consent logging endpoint
            content_length = int(self.headers.get("Content-Length", 0))
            _ = self.rfile.read(content_length)
            
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok"}).encode("utf-8"))
            return

        elif path == "/wp-json/dad-site/v1/contact":
            # Contact form submission endpoint
            content_length = int(self.headers.get("Content-Length", 0))
            _ = self.rfile.read(content_length)
            
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            # D.A.D. expects {"code": "sent"}
            self.wfile.write(json.dumps({"code": "sent"}).encode("utf-8"))
            return

        self.send_error(404, "Not Found")

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def translate_path(self, path):
        # Strip query parameters and fragments
        parsed = urllib.parse.urlsplit(path)
        clean_path = urllib.parse.unquote(parsed.path)

        # Normalize relative path
        rel_path = clean_path.lstrip("/")
        full_path = os.path.join(ROOT_DIR, rel_path)

        # 1. Direct file match
        if os.path.isfile(full_path):
            return full_path

        # 2. Directory with index.html
        if os.path.isdir(full_path):
            index_file = os.path.join(full_path, "index.html")
            if os.path.isfile(index_file):
                return index_file
            return full_path

        # 3. Clean URL without trailing slash (e.g. /en or /en/portfolio) -> check folder/index.html
        alt_index = os.path.join(ROOT_DIR, rel_path, "index.html")
        if os.path.isfile(alt_index):
            return alt_index

        # 4. Clean URL with .html extension (e.g. /en.html)
        alt_html = os.path.join(ROOT_DIR, rel_path + ".html")
        if os.path.isfile(alt_html):
            return alt_html

        return full_path

    def end_headers(self):
        # Add CORS and sensible caching headers
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-cache, must-revalidate")
        super().end_headers()

def run(port=PORT):
    server_address = ("0.0.0.0", port)
    httpd = HTTPServer(server_address, DadHandler)
    print(f"=======================================================")
    print(f"  D.A.D. Portfolio Localhost Server Running!")
    print(f"  English site: http://localhost:{port}/en/")
    print(f"  Greek site:   http://localhost:{port}/")
    print(f"  Serving directory: {ROOT_DIR}")
    print(f"=======================================================")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        httpd.server_close()

if __name__ == "__main__":
    run(PORT)
