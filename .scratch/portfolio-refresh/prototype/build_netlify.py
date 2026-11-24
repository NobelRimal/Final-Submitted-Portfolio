#!/usr/bin/env python3
"""Build the selected portfolio layout for a static Netlify deployment."""

import shutil
from pathlib import Path

import serve


PROTOTYPE = Path(__file__).resolve().parent
REPOSITORY = Path(__file__).resolve().parents[3]
OUTPUT = REPOSITORY / '.netlify' / 'portfolio-dist'


def main():
    serve.export_content()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    shutil.copytree(serve.DIST, OUTPUT)

    index = OUTPUT / 'index.html'
    html = index.read_text(encoding='utf-8')
    replacements = {
        '  <meta name="robots" content="noindex">\n': '',
        '<title>Nobel Rimal — Portfolio Design Preview</title>': '<title>Nobel Rimal — Portfolio</title>',
        '  <!-- Local throwaway prototype. ?variant=A, B, or C selects the composition. -->\n': '',
        '  <aside id="prototype-controls" aria-label="Design preview controls"></aside>\n': '',
    }
    for old, new in replacements.items():
        if old not in html:
            raise RuntimeError(f'Expected production export marker was not found: {old.strip()}')
        html = html.replace(old, new, 1)
    index.write_text(html, encoding='utf-8')

    app = OUTPUT / 'app.js'
    script = app.read_text(encoding='utf-8')
    preview_check = "const localPreview = ['localhost', '127.0.0.1'].includes(location.hostname) || location.protocol === 'file:';"
    if preview_check not in script:
        raise RuntimeError('Expected local preview check was not found in app.js')
    app.write_text(script.replace(preview_check, 'const localPreview = false;', 1), encoding='utf-8')

    print(f'Netlify site built at {OUTPUT}')


if __name__ == '__main__':
    main()
