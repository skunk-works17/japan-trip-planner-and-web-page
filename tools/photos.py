import json, os, sys, urllib.request, urllib.parse, urllib.error, io, re, time
from PIL import Image

OUT = sys.argv[1]
UA = {"User-Agent": "TripPagePhotos/1.0 (personal trip page)"}
PLACES = json.load(open(sys.argv[2]))
mp = os.path.join(OUT, "..", "photos.json")
manifest = json.load(open(mp)) if os.path.exists(mp) else {}
BAD = re.compile(r"(map|logo|icon|flag|diagram|plan|location|emblem|seal|crest|chart|route|layout|signature|coat_of_arms|locator|commons-logo|wiki|symbol|edit-clear|question_book|ambox|padlock|portal|stub|text_document|disambig)", re.I)

def get(url, binary=True, tries=4):
    for a in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
            time.sleep(1.5)
            return data
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(20 * (a + 1)); continue
            raise
    raise RuntimeError("429")

def files_from_article(title):
    html = get("https://en.wikipedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"))).decode("utf-8", "ignore")
    canon = re.search(r'<link rel="canonical" href="([^"]+)"', html)
    out, seen = [], set()
    for m in re.finditer(r'(?:upload|thumb)\.wikimedia\.org/wikipedia/commons/thumb/[0-9a-f]/[0-9a-f]{2}/([^/"]+)/(\d+)px-', html):
        fn, w = urllib.parse.unquote(m.group(1)), int(m.group(2))
        if fn in seen or w < 180: continue
        if not re.search(r"\.(jpe?g)$", fn, re.I): continue
        if BAD.search(fn): continue
        seen.add(fn); out.append(fn)
    return out, (canon.group(1) if canon else None)

for pid, titles in PLACES.items():
    if pid in manifest and os.path.exists(os.path.join(OUT, f"{pid}-1.webp")):
        continue
    for f in os.listdir(OUT):
        if f.startswith(pid + "-"): os.remove(os.path.join(OUT, f))
    entry = None
    for t in titles:
        try:
            fns, page = files_from_article(t)
        except Exception as e:
            print("article fail", pid, t, e, flush=True); continue
        if not fns: continue
        entry = {"title": t, "page": page, "files": [], "credits": []}
        for fn in fns[:6]:
            if len(entry["files"]) >= 3: break
            try:
                data = get("https://commons.wikimedia.org/w/thumb.php?f=" + urllib.parse.quote(fn) + "&w=960")
                im = Image.open(io.BytesIO(data)).convert("RGB")
                if im.width < 500 or im.height < 300: continue
                w = 960 if not entry["files"] else 720
                if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
                dest = os.path.join(OUT, f"{pid}-{len(entry['files'])+1}.webp")
                im.save(dest, "WEBP", quality=68, method=6)
                entry["files"].append(f"img/{pid}-{len(entry['files'])+1}.webp")
                entry["credits"].append(fn)
            except Exception as e:
                print("img fail", pid, fn, e, flush=True)
        if entry["files"]: break
    if entry and entry["files"]:
        manifest[pid] = entry
        json.dump(manifest, open(mp, "w"), indent=1, ensure_ascii=False)
        print("ok", pid, len(entry["files"]), flush=True)
    else:
        print("MISSING", pid, flush=True)
print("DONE", flush=True)
