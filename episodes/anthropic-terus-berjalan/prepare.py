#!/usr/bin/env python3
"""Fill the /anthropic template with spec.json at 60 fps into work/index.html.

Mirrors kit/anim.py prepare() for this skill only: __SPEC__, __DURATION__
and __FPS__ placeholders, plus the Newsreader font next to index.html.
"""
import json
import re
import shutil
from pathlib import Path

HERE = Path(__file__).resolve().parent
FPS = 60
DURATION = 4.4

spec = json.loads((HERE / 'spec.json').read_text(encoding='utf-8'))
html = (HERE / 'template.html').read_text(encoding='utf-8')
data = json.dumps(spec, ensure_ascii=False).replace('</', '<\\/')
html = html.replace('__SPEC__', data)
html = html.replace('__DURATION__', f'{DURATION:.3f}')
html = html.replace('__FPS__', str(FPS))
html = re.sub(r'data-fps="[^"]*"', f'data-fps="{FPS}"', html)
assert '__SPEC__' not in html and '__FPS__' not in html and '__DURATION__' not in html

work = HERE / 'work'
if work.exists():
    shutil.rmtree(work)
(work / 'fonts').mkdir(parents=True)
(work / 'index.html').write_text(html, encoding='utf-8')
shutil.copy(HERE / 'fonts' / 'Newsreader-500-normal.woff2',
            work / 'fonts' / 'Newsreader-500-normal.woff2')
print(f'prepared {work}/index.html fps={FPS} duration={DURATION}')
