"""Build data/lectionary.js from the MIT-licensed reubenlillie/daily-office JSON."""
import json, re, sys, pathlib
src = pathlib.Path(sys.argv[1])
out = pathlib.Path(sys.argv[2])

FIXES = {  # known transcription errors in the source data
    "11:121–144": "119:121–144",
    "Ezek 18:1–4, 19:32": "Ezek 18:1–4, 19–32",
    "Gen 48L8–22": "Gen 48:8–22", "Gen 48L8-22": "Gen 48:8-22",
}
def norm(s):
    s = FIXES.get(s, s)
    s = s.strip().replace("–", "-").replace("—", "-")
    s = re.sub(r"\s*-\s*", "-", s)
    s = re.sub(r"\s*,\s*", ", ", s)
    s = re.sub(r"\s*;\s*", "; ", s)
    s = re.sub(r"([A-Za-z])(\d)", r"\1 \2", s)          # "Rom12:9" -> "Rom 12:9"
    s = re.sub(r"(\d+):-(\d+)", r"\1-\2", s)            # "15:-23" -> "15-23"
    s = s.replace("1 cor", "1 Cor").replace("1 Kings", "1 Kgs").replace("2 Kings", "2 Kgs").replace("James ", "Jas ")
    return s

def walk(o):
    if isinstance(o, dict): return {k: walk(v) for k, v in o.items()}
    if isinstance(o, list): return [walk(v) for v in o]
    if isinstance(o, str): return norm(o)
    return o

def key_for(x, seen):
    week = x.get("week")
    if week is None:
        week = "Trinity"
    day = x["day"]
    k = f"{week}|{day}"
    if k in seen:  # Christmas has two Sundays
        k = f"{week}|{day}#2"
    if week == "Christmas Day and Following" and day == "Sunday" and not k.endswith("#2"):
        k += "#1"
    return k

lect = {"1": {}, "2": {}, "holy": {}}
for yr, f in (("1", "dol-year-1.json"), ("2", "dol-year-2.json")):
    seen = set()
    for x in json.load(open(src / f)):
        k = key_for(x, seen); seen.add(k.replace("#1", ""))
        e = {"psalms": walk(x["psalms"]), "lessons": walk(x["lessons"])}
        if x.get("title"): e["title"] = x["title"]
        lect[yr][k] = e
for x in json.load(open(src / "dol-holy-days.json")):
    if "day" not in x: continue
    lect["holy"][x["day"]] = {"title": x["title"], "psalms": walk(x["psalms"]), "lessons": walk(x["lessons"])}

out.write_text("/* Daily Office Lectionary (BCP 1979). Source: github.com/reubenlillie/daily-office (MIT). */\n"
               "var GD_LECTIONARY = " + json.dumps(lect, ensure_ascii=False, separators=(",", ":")) + ";\n"
               "if (typeof module !== 'undefined') module.exports = GD_LECTIONARY;\n")
print(len(lect["1"]), len(lect["2"]), len(lect["holy"]))
print([k for k in lect["1"] if "Christmas" in k or "Trinity" in k or "Epiphany and" in k])
