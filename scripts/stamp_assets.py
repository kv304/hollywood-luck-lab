"""Stamp root-page local JS/CSS references with their content hash after edits."""
import hashlib
from pathlib import Path
import re
from urllib.parse import urlsplit

PUBLIC=Path(__file__).resolve().parents[1]/'public'
for page in PUBLIC.glob('*.html'):
    def stamp(match):
        attribute,url=match.groups();parts=urlsplit(url)
        if parts.scheme or parts.netloc or not parts.path.endswith(('.js','.css')):return match.group(0)
        asset=(page.parent/parts.path).resolve()
        if not asset.is_relative_to(PUBLIC.resolve()) or not asset.is_file():return match.group(0)
        digest=hashlib.sha256(asset.read_bytes()).hexdigest()[:12]
        return f'{attribute}="{parts.path}?v={digest}"'
    page.write_text(re.sub(r'(src|href)="([^"\n]+)"',stamp,page.read_text()))
print('Root-page JavaScript and CSS references match their content hashes.')
