"""Build site/credits.html: one line per photo, linking its Wikimedia Commons file page.

Usage: python3 tools/credits.py [meta.json]

meta.json is optional: {"File name.jpg": {"Artist": "...", "LicenseShortName": "...", "LicenseUrl": "..."}}
as fetched from the Commons API (prop=imageinfo, iiprop=extmetadata). Without it, each
line links to the file page, where the author and licence are shown.
"""
import html, json, os, re, sys, urllib.parse

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
src = open(os.path.join(ROOT, "photos.js"), encoding="utf-8").read()
photos = json.loads(src[src.index("{"): src.rindex("}") + 1])
meta = json.load(open(sys.argv[1], encoding="utf-8")) if len(sys.argv) > 1 else {}


def file_name(credit):
    name = urllib.parse.unquote(credit.split("?")[0])
    name = re.sub(r"^\d+px-", "", name)
    if re.search(r"\.(svg|tif|tiff|pdf|webm)\.(png|jpg)$", name, re.I):
        name = name[: name.rfind(".")]
    return name


def strip_tags(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "")).strip()


rows = []
with_author = 0
for pid, entry in photos.items():
    for i, credit in enumerate(entry.get("credits", [])):
        name = file_name(credit)
        page = "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(name.replace(" ", "_"))
        m = meta.get(name) or meta.get(name.replace("_", " ")) or {}
        who = strip_tags(m.get("Artist"))
        lic = strip_tags(m.get("LicenseShortName"))
        lic_url = m.get("LicenseUrl") or ""
        parts = [f'<a href="{html.escape(page)}">{html.escape(name.replace("_", " "))}</a>']
        if who:
            with_author += 1
            parts.append("by " + html.escape(who))
        if lic:
            parts.append(f'<a href="{html.escape(lic_url)}">{html.escape(lic)}</a>' if lic_url else html.escape(lic))
        thumb = entry["files"][i] if i < len(entry.get("files", [])) else ""
        rows.append(f'<li><img src="{html.escape(thumb)}" alt="" loading="lazy" width="64" height="48"> <span>{", ".join(parts)}</span></li>')

page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#121214">
<title>Photo credits · Japan trip 2027</title>
<style>
body{{margin:0;background:#121214;color:#f4efe6;font:16px/1.5 system-ui,sans-serif}}
main{{max-width:760px;margin:0 auto;padding:24px 16px 48px}}
a{{color:#f0b6be}} h1{{margin:0 0 8px;font-size:26px}} p{{color:#bfb8ac}}
ul{{list-style:none;padding:0;margin:20px 0 0}} li{{display:flex;gap:12px;align-items:center;padding:8px 0;border-top:1px solid #3b3b43;overflow-wrap:anywhere}}
img{{flex:none;border-radius:6px;object-fit:cover;background:#1f1f23}}
</style>
</head>
<body>
<main>
<p><a href="./">← Back to the trip</a></p>
<h1>Photo credits</h1>
<p>Photos come from Wikimedia Commons and were resized for this page. Each link opens the original file page, with its author and licence.</p>
<ul>
{chr(10).join(rows)}
</ul>
</main>
</body>
</html>
"""
open(os.path.join(ROOT, "credits.html"), "w", encoding="utf-8").write(page)
print(f"{len(rows)} photos, {with_author} with author and licence")
