#!/usr/bin/env python3
"""Master-panjang template is self-contained (SPEC/FPS hardcoded): copy to work/ + font."""
import shutil
from pathlib import Path
HERE = Path(__file__).resolve().parent
work = HERE / 'work'
if work.exists(): shutil.rmtree(work)
(work / 'fonts').mkdir(parents=True)
shutil.copy(HERE / 'template.html', work / 'index.html')
shutil.copy(HERE / 'fonts' / 'Newsreader-500-normal.woff2', work / 'fonts' / 'Newsreader-500-normal.woff2')
print('prepared master-panjang work/index.html')
