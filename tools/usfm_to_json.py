"""Convert a folder of USFM files (as Bible societies usually supply them) into the app's Bible JSON.

    python3 tools/usfm_to_json.py path/to/usfm-folder data/bible/modern.json --name "Kutsal Kitap Yeni Çeviri" --license "İzin: ..."

Only \\id, \\c and \\v markers are needed; footnotes, cross-references and character styles are stripped.
"""
import argparse, json, pathlib, re

def clean(t):
    t = re.sub(r"\\f .*?\\f\*", "", t, flags=re.S)          # footnotes
    t = re.sub(r"\\x .*?\\x\*", "", t, flags=re.S)          # cross references
    t = re.sub(r"\\w ([^|\\]*)\|[^\\]*\\w\*", r"\1", t)       # word-level attributes
    t = re.sub(r"\\\+?[a-z0-9]+\*?", " ", t)                  # remaining markers
    return re.sub(r"\s+", " ", t).strip()

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out"); ap.add_argument("--name", default=""); ap.add_argument("--license", default="")
a = ap.parse_args()
books = {}
for f in sorted(pathlib.Path(a.src).glob("*.*sfm")) + sorted(pathlib.Path(a.src).glob("*.SFM")):
    text = f.read_text(encoding="utf-8-sig")
    m = re.search(r"\\id\s+([A-Z0-9]{3})", text)
    if not m: continue
    code, chap, cur = m.group(1), None, None
    book = books.setdefault(code, {})
    for tok in re.split(r"(?=\\c\s)|(?=\\v\s)", text):
        cm = re.match(r"\\c\s+(\d+)", tok)
        if cm: chap = cm.group(1); book.setdefault(chap, {}); continue
        vm = re.match(r"\\v\s+(\d+)(?:-\d+)?\s*(.*)", tok, flags=re.S)
        if vm and chap:
            book[chap][vm.group(1)] = clean(vm.group(2))
pathlib.Path(a.out).write_text(json.dumps({"meta": {"name": a.name, "license": a.license}, "books": books}, ensure_ascii=False), encoding="utf-8")
print(f"{len(books)} books written to {a.out}")
