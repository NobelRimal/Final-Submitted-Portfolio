#!/usr/bin/env python3
"""THROWAWAY UI PROTOTYPE: three Windows 98 portfolio compositions.

Run with Python 3. No third-party packages. Content is read from Markdown.
"""

import argparse
import html
import json
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DIST = ROOT / 'dist'


def inline(text):
    text = html.escape(text)
    text = re.sub(r'!\[([^\]]*)\]\(((?:https?://|assets/)[^\s)]+)\)',
                  r'<img src="\2" alt="\1" loading="lazy">', text)
    text = re.sub(r'\[([^\]]+)\]\((https?://[^\s)]+)\)',
                  r'<a href="\2" target="_blank" rel="noopener noreferrer">\1 ↗</a>', text)
    text = re.sub(r'\[([^\]]+)\]\((#work/[a-z0-9-]+)\)',
                  r'<a href="\2">\1</a>', text)
    text = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)', r'<em>\1</em>', text)
    return text


def markdown(body):
    output, paragraph, in_list = [], [], False

    def flush():
        if paragraph:
            output.append('<p>' + inline(' '.join(paragraph)) + '</p>')
            paragraph.clear()

    for line in body.strip().splitlines():
        if not line.strip():
            flush()
            if in_list:
                output.append('</ul>')
                in_list = False
        elif line.startswith('- '):
            flush()
            if not in_list:
                output.append('<ul>')
                in_list = True
            output.append('<li>' + inline(line[2:]) + '</li>')
        elif line.startswith('#'):
            flush()
            if in_list:
                output.append('</ul>')
                in_list = False
            level = min(len(line) - len(line.lstrip('#')), 4)
            output.append(f'<h{level}>' + inline(line[level:].strip()) + f'</h{level}>')
        else:
            paragraph.append(line.strip())
    flush()
    if in_list:
        output.append('</ul>')
    return '\n'.join(output)


def read_entry(path):
    text = path.read_text(encoding='utf-8')
    meta = {}
    body = text
    if text.startswith('---\n'):
        _, header, body = text.split('---', 2)
        for line in header.splitlines():
            if ':' in line:
                key, value = line.split(':', 1)
                value = value.strip()
                if value in ('true', 'false'):
                    value = value == 'true'
                elif value.isdigit():
                    value = int(value)
                meta[key.strip()] = value
    meta.update(id=path.stem, html=markdown(body))
    return meta


def content():
    entries = [read_entry(path) for path in (ROOT / 'content/work').glob('*.md')]
    entries = [entry for entry in entries if entry.get('visible', True)]
    entries.sort(key=lambda entry: (entry.get('order', 100), entry['title']))
    skills = [read_entry(path) for path in (ROOT / 'content/skills').glob('*.md')]
    skills = [skill for skill in skills if skill.get('visible', True)]
    skills.sort(key=lambda skill: (skill.get('order', 100), skill['title']))
    return {
        'about': read_entry(ROOT / 'content/about.md'),
        'entries': entries,
        'skills': skills,
        'pages': {
            name: read_entry(ROOT / f'content/{name}.md')
            for name in ('writing', 'contact')
        },
    }


def export_content():
    data = json.dumps(content(), ensure_ascii=False)
    (DIST / 'content.js').write_text('window.PORTFOLIO_CONTENT = ' + data + ';\n', encoding='utf-8')


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split('?')[0] == '/api/content':
            payload = json.dumps(content(), ensure_ascii=False).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Content-Length', str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
        else:
            super().do_GET()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=8766)
    parser.add_argument('--build-only', action='store_true')
    args = parser.parse_args()
    export_content()
    if args.build_only:
        print(f'Static preview ready: {DIST / "index.html"}')
    else:
        server = ThreadingHTTPServer(('127.0.0.1', args.port), partial(Handler, directory=str(DIST)))
        print(f'Local: http://127.0.0.1:{args.port}/?variant=B', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            server.server_close()
