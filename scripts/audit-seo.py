"""Audit prerendered public HTML after `pnpm run build` (Python standard library)."""

import json
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from sys import argv
from urllib.parse import urlsplit
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
build = root / ".next" / "server" / "app"
pages = {"/" if p.stem == "index" else "/" + p.relative_to(build).with_suffix("").as_posix(): p
         for p in build.rglob("*.html") if p.stem != "_not-found"}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.description = ""
        self.robots = ""
        self.canonical = ""
        self.og_title = ""
        self.og_url = ""
        self.og_image = ""
        self.twitter_image = ""
        self.headings = []
        self.h1_text = ""
        self.in_h1 = False
        self.links = []
        self.ids = set()
        self.images = []
        self.preloads = []
        self.in_title = False
        self.in_jsonld = False
        self.jsonld = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "script" and values.get("type") == "application/ld+json":
            self.in_jsonld = True
        if tag == "meta" and values.get("name") == "description":
            self.description = values.get("content", "")
        if tag == "meta" and values.get("name") == "robots":
            self.robots = values.get("content", "")
        if tag == "meta" and values.get("property") == "og:title":
            self.og_title = values.get("content", "")
        if tag == "meta" and values.get("property") == "og:url":
            self.og_url = values.get("content", "")
        if tag == "meta" and values.get("property") == "og:image":
            self.og_image = values.get("content", "")
        if tag == "meta" and values.get("name") == "twitter:image":
            self.twitter_image = values.get("content", "")
        if tag == "link" and values.get("rel") == "canonical":
            self.canonical = values.get("href", "")
        if tag in ("h1", "h2", "h3"):
            self.headings.append(tag)
        if tag == "h1":
            self.in_h1 = True
        if tag == "a":
            self.links.append(values.get("href", ""))
        if tag == "img":
            self.images.append(values)
        if tag == "link" and values.get("rel") == "preload" and values.get("as") == "image":
            self.preloads.append(values)
        if values.get("id"):
            self.ids.add(values["id"])

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "h1":
            self.in_h1 = False
        if tag == "script":
            self.in_jsonld = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_h1:
            self.h1_text += data
        if self.in_jsonld:
            self.jsonld.append(json.loads(data))


parsed = {}
errors = []
for path, file in pages.items():
    page = Page()
    page.feed(file.read_text(encoding="utf-8"))
    parsed[path] = page
    if not page.title or not page.description:
        errors.append(f"{path}: missing title or description")
    if page.headings.count("h1") != 1:
        errors.append(f"{path}: expected one H1, found {page.headings.count('h1')}")
    if any(int(current[1]) - int(previous[1]) > 1
           for previous, current in zip(page.headings, page.headings[1:])):
        errors.append(f"{path}: heading level skipped")
    if not page.og_title:
        errors.append(f"{path}: missing Open Graph title")
    kinds = [item.get("@type") for item in page.jsonld]
    if path == "/" and kinds.count("Organization") != 1:
        errors.append("home: expected one Organization structured data block")
    if len(argv) > 1 and path.startswith(("/services/", "/portfolio/")) and kinds.count("BreadcrumbList") != 1:
        errors.append(f"{path}: expected one BreadcrumbList structured data block")
    if any(image.get("alt") is None for image in page.images):
        errors.append(f"{path}: image without alt attribute")
    if any(not ((image.get("width") and image.get("height")) or image.get("data-nimg") == "fill")
           for image in page.images):
        errors.append(f"{path}: image without intrinsic dimensions or fill sizing")
    if any(image.get("loading") != "lazy" and image.get("fetchpriority") != "high" and
           not any(link.get("imagesrcset") == image.get("srcset") or link.get("href") == image.get("src")
                   for link in page.preloads)
           for image in page.images):
        errors.append(f"{path}: image lacks lazy loading or priority hint")

titles = [page.title for page in parsed.values()]
descriptions = [page.description for page in parsed.values()]
expected_h1s = {
    "/": "Software Development Company in Pune",
    "/services/product-engineering": "Custom Software Development",
    "/services/industrial-software": "Industrial & Manufacturing Software",
    "/services/saas-development": "SaaS Development",
    "/services/ai-automation": "AI & Workflow Automation",
}
for path, expected in expected_h1s.items():
    actual = " ".join(unescape(parsed[path].h1_text).split())
    if actual != expected:
        errors.append(f"{path}: H1 {actual!r} does not match {expected!r}")
expected_titles = {
    "/": "Software Development Company in Pune | Enclecta Ventures LLP",
    "/services/product-engineering": "Custom Software Development in Pune — Enclecta Ventures LLP",
    "/services/industrial-software": "Industrial & Manufacturing Software Development in Pune — Enclecta Ventures LLP",
    "/services/saas-development": "SaaS Development for Founders and Product Teams — Enclecta Ventures LLP",
    "/services/ai-automation": "AI & Workflow Automation Services — Enclecta Ventures LLP",
}
for path, expected in expected_titles.items():
    if unescape(parsed[path].title) != expected:
        errors.append(f"{path}: unexpected page title {parsed[path].title!r}")
if len(titles) != len(set(titles)):
    errors.append("duplicate page titles")
if len(descriptions) != len(set(descriptions)):
    errors.append("duplicate meta descriptions")

for path, page in parsed.items():
    for href in page.links:
        url = urlsplit(href)
        if url.scheme or url.netloc or not href or href.startswith(("mailto:", "tel:")):
            continue
        target = url.path.rstrip("/") or (path if not url.path else "/")
        if not target.startswith("/"):
            target = str(Path(path).parent / target).replace("\\", "/")
        if target not in parsed:
            errors.append(f"{path}: broken internal link {href}")
        elif url.fragment and url.fragment not in parsed[target].ids:
            errors.append(f"{path}: missing fragment target {href}")

if len(argv) > 1:
    origin = argv[1].rstrip("/")
    for path, page in parsed.items():
        url = origin + ("" if path == "/" else path)
        if page.canonical != url or page.og_url != url:
            errors.append(f"{path}: canonical or Open Graph URL mismatch")
        if page.og_image != origin + "/brand/social-card.png" or page.twitter_image != page.og_image:
            errors.append(f"{path}: social image URL mismatch")
        if page.robots != "index, follow":
            errors.append(f"{path}: unexpected production robots directive")
        if path == "/" and any(item.get("@type") == "Organization" and
                               (item.get("name") != "Enclecta Ventures LLP" or item.get("url") != origin)
                               for item in page.jsonld):
            errors.append("home: Organization data mismatch")
        if path.startswith(("/services/", "/portfolio/")):
            breadcrumb = next((item for item in page.jsonld if item.get("@type") == "BreadcrumbList"), {})
            entries = breadcrumb.get("itemListElement", [])
            if len(entries) != 3 or entries[-1].get("item") != url:
                errors.append(f"{path}: breadcrumb URL mismatch")
    sitemap = ElementTree.parse(build / "sitemap.xml.body")
    urls = {element.text for element in sitemap.iter() if element.tag.endswith("}loc")}
    expected = {origin + ("" if path == "/" else path) for path in parsed}
    if urls != expected:
        errors.append(f"sitemap differs from public pages: {urls ^ expected}")
    robots = (build / "robots.txt.body").read_text(encoding="utf-8")
    if "Disallow: /\n" in robots or f"Sitemap: {origin}/sitemap.xml" not in robots:
        errors.append("production robots.txt mismatch")

print(f"Audited {len(parsed)} public pages, {sum(len(p.links) for p in parsed.values())} links, "
      f"{sum(len(p.images) for p in parsed.values())} images")
print("Sample SEO metadata:", parsed["/"].robots, parsed["/"].canonical or "(domain pending)")
for error in errors:
    print("FAIL:", error)
raise SystemExit(bool(errors))
