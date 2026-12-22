#!/usr/bin/env python3
"""Dependency-free checks for the built static site. Never sends a contact message."""
import argparse
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / "dist"
ORIGIN = "https://it-band.net"


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = Counter()
        self.headings = []
        self.links = []
        self.assets = []
        self.meta = {}
        self.canonical = None
        self.inline = []
        self.topics = {}
        self.form = None
        self.fields_safe = False
        self.images_without_alt = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, raw):
        a = dict(raw)
        if "id" in a:
            self.ids[a["id"]] += 1
        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self.headings.append(int(tag[1]))
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag == "link":
            if a.get("rel") == "canonical":
                self.canonical = a.get("href")
            elif a.get("href"):
                self.assets.append(a["href"])
        if tag in {"script", "img"} and a.get("src"):
            self.assets.append(a["src"])
        if tag == "img":
            if "alt" not in a:
                self.images_without_alt.append(a.get("src"))
            self.assets.extend(item.strip().split()[0] for item in a.get("srcset", "").split(",") if item.strip())
        if tag == "style" or (tag == "script" and not a.get("src")) or any(k.lower().startswith("on") or k == "style" for k in a):
            self.inline.append(tag)
        if tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.meta[key] = a.get("content")
        if tag == "option" and a.get("data-topic"):
            self.topics[a["data-topic"]] = a.get("value")
        if tag == "form" and a.get("id") == "inquiry-form":
            self.form = a
        if tag == "fieldset" and a.get("id") == "inquiry-fields":
            self.fields_safe = "disabled" in a


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", help="Optional local preview URL, e.g. http://127.0.0.1:4321")
    args = parser.parse_args()
    pages = {}
    for file in ROOT.rglob("*.html"):
        url = "/" + file.relative_to(ROOT).as_posix().removesuffix("index.html")
        pages[url] = Page(file)
    errors, targets, fragments = [], set(), set()
    sitemap = set()
    for url, page in pages.items():
        redirect = url == "/recovery/"
        if not redirect:
            if page.headings.count(1) != 1:
                errors.append(f"{url}: expected one h1")
            if url != "/404.html" and page.canonical != ORIGIN + url:
                errors.append(f"{url}: invalid canonical {page.canonical}")
            if not page.meta.get("description"):
                errors.append(f"{url}: no description")
            if url != "/404.html":
                sitemap.add(ORIGIN + url)
        if url == "/404.html" and "noindex" not in (page.meta.get("robots") or ""):
            errors.append("404 must be noindex")
        errors.extend(f"{url}: duplicate ID {key}" for key, count in page.ids.items() if count > 1)
        if page.inline:
            errors.append(f"{url}: inline script/style incompatible with CSP: {page.inline}")
        if page.images_without_alt:
            errors.append(f"{url}: image missing alt")
        for link in page.links + page.assets:
            parsed = urlsplit(urljoin(ORIGIN + url, link))
            if parsed.scheme not in {"http", "https"} or parsed.netloc != urlsplit(ORIGIN).netloc:
                if link in page.assets:
                    errors.append(f"{url}: nonlocal asset {link}")
                continue
            path = parsed.path
            targets.add(path)
            file = ROOT / path.lstrip("/")
            if file.is_dir():
                file /= "index.html"
            if not file.is_file():
                errors.append(f"{url}: missing {link}")
            if parsed.fragment:
                fragments.add((path, parsed.fragment))
                if path not in pages or parsed.fragment not in pages[path].ids:
                    errors.append(f"{url}: broken anchor {link}")
    contact = pages["/contact/"]
    if not contact.fields_safe or not contact.form or contact.form.get("method") != "post":
        errors.append("Contact fields must be disabled until JavaScript enables them")
    solution_slugs = {url.strip("/").split("/")[-1] for url in pages if url.startswith("/solutions/") and url != "/solutions/"}
    if set(contact.topics) != solution_slugs or len(solution_slugs) != 7:
        errors.append("Missing or orphaned solution topics")
    for slug in solution_slugs:
        if f"/contact/?topic={slug}" not in pages[f"/solutions/{slug}/"].links:
            errors.append(f"Missing contact CTA for {slug}")
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    listed = {el.text for el in ET.parse(ROOT / "sitemap.xml").findall("s:url/s:loc", ns)}
    if listed != sitemap:
        errors.append("Sitemap does not match canonical public pages")
    if args.base_url:
        base = urlsplit(args.base_url)
        if base.hostname not in {"127.0.0.1", "localhost", "::1"}:
            raise SystemExit("Only a local preview can be checked")
        for path in sorted(targets | {"/sitemap.xml", "/robots.txt"}):
            try:
                with urlopen(args.base_url.rstrip("/") + path, timeout=5) as response:
                    if response.status != 200:
                        errors.append(f"HTTP {response.status}: {path}")
            except Exception as e:
                errors.append(f"HTTP failure: {path}: {e}")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"PASS: {len(pages)} HTML pages, {len(targets)} local targets, {len(fragments)} anchors, {len(solution_slugs)} solution CTAs, metadata and local assets")


if __name__ == "__main__":
    main()
