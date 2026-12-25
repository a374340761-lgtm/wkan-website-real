"""Restore the localized site navigation on sitemap pages after page generation."""
from functools import lru_cache
from pathlib import Path
import re
from urllib.parse import urlsplit, urljoin
from xml.etree import ElementTree
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]


@lru_cache(None)
def template(locale):
    source = ROOT / locale / 'news/index.html'
    soup = BeautifulSoup(source.read_text(encoding='utf8'), 'html.parser')
    nav = soup.select_one('nav.navbar')
    for link in nav.select('a[href]'):
        if not link['href'].startswith('#'):
            link['href'] = urljoin('/' + source.relative_to(ROOT).as_posix(), link['href'])
    resources = []
    for node in soup.select('link[rel=stylesheet], script[src]'):
        attr = 'src' if node.name == 'script' else 'href'
        url = node[attr]
        name = Path(urlsplit(url).path).name
        if name not in {'cart.css','multilang.css','all.min.css','main.js','tent-types.js',
                        'cart.js','multilang.js','bilingual-routing.js'}:
            continue
        node[attr] = urljoin('/' + source.relative_to(ROOT).as_posix(), url)
        resources.append((name, str(node)))
    return str(soup.select_one('.top-bar')) + '\n' + str(nav), resources


def repair(path, html):
    locale = path.parts[0] if len(path.parts[0]) == 2 else ''
    header, resources = template(locale)
    html = re.sub(r'<header\b[^>]*class="wk-simple-header".*?</header>', '', html, flags=re.S)
    assert '<main' in html and 'wk-simple-header' not in html, path
    html = html.replace('<main', header + '\n<main', 1)
    for name, tag in resources:
        if name in html:
            continue
        end = '</head>' if name.endswith('.css') or name == 'bilingual-routing.js' else '</body>'
        html = html.replace(end, tag + '\n' + end, 1)
    return html


if __name__ == '__main__':
    changed = 0
    for item in ElementTree.parse(ROOT / 'sitemap.xml').iterfind('.//{*}loc'):
        path = Path(urlsplit(item.text).path.lstrip('/'))
        if not path.suffix:
            path /= 'index.html'
        page = ROOT / path
        text = page.read_text(encoding='utf8')
        if 'nav-menu' not in text:
            page.write_text(repair(path, text), encoding='utf8', newline='\n')
            changed += 1
    print('Restored navigation:', changed)
