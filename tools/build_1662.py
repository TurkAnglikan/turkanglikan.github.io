"""Build data/lectionary1662.js from the 1662 Calendar with the Table of Lessons (transcribed in src/cal1662.txt)."""
import re, json, pathlib
SRC = pathlib.Path(__file__).parent / "src" / "cal1662.txt"
OUT = pathlib.Path(__file__).parent.parent / "data" / "lectionary1662.js"

BOOKS = [  # 1662 spelling -> app abbreviation
 (r"Gen", "Gen"), (r"Exod", "Exod"), (r"Levit", "Lev"), (r"Num", "Num"), (r"Deut", "Deut"), (r"Josh", "Josh"),
 (r"Judg", "Judg"), (r"Ruth", "Ruth"), (r"1\.? ?Sam", "1 Sam"), (r"2\.? ?Sam", "2 Sam"), (r"1\.? ?Kings", "1 Kgs"),
 (r"2\.? ?Kings", "2 Kgs"), (r"Ezra", "Ezra"), (r"Neh", "Neh"), (r"Ester", "Esth"), (r"Job", "Job"), (r"Prov", "Prov"),
 (r"Eccles(?!us)", "Eccles"), (r"Jerem", "Jer"), (r"Lam", "Lam"), (r"Ezek", "Ezek"), (r"Dan", "Dan"), (r"Hos", "Hos"),
 (r"Joel", "Joel"), (r"Amos", "Amos"), (r"Obadiah", "Obad"), (r"Jonah", "Jonah"), (r"Mich?a?", "Mic"), (r"Nahum", "Nah"),
 (r"Hab+ak", "Hab"), (r"Zeph", "Zeph"), (r"Hagg", "Hag"), (r"Zech", "Zech"), (r"Mal", "Mal"), (r"Tob", "Tob"),
 (r"Judeth", "Jdt"), (r"Wisd", "Wis"), (r"Ecc?lus", "Sir"), (r"Baruch", "Bar"), (r"Hist\. of Susan", "Sus"),
 (r"Bel", "Bel"), (r"Isai", "Isa"),
 (r"Matt?h?", "Matt"), (r"Mark", "Mark"), (r"Luke", "Luke"), (r"Joh(?:n)?", "John"), (r"Acts", "Acts"), (r"Rom", "Rom"),
 (r"(?:i|1)\.? ?Cor", "1 Cor"), (r"2\.? ?Cor", "2 Cor"), (r"Galat|Gal", "Gal"), (r"Ephes|Eph", "Eph"), (r"Phil(?!em)", "Phil"),
 (r"Coloss|Col", "Col"), (r"1\.? ?Thes", "1 Thess"), (r"2\.? ?Thes", "2 Thess"), (r"1\.? ?Tim", "1 Tim"), (r"2\.? ?Tim", "2 Tim"),
 (r"Titus", "Titus"), (r"Philem", "Phlm"), (r"Hebr", "Heb"), (r"Jam", "Jas"), (r"1 ?\.? ?Pet", "1 Pet"), (r"2 ?\.? ?Pet", "2 Pet"),
 (r"1\.? ?Joh(?:n)?", "1 John"), (r"Jude", "Jude"), (r"Apoc", "Rev"),
]
ROMAN = {"i":1,"v":5,"x":10,"l":50,"c":100}
def roman(s):
    s = s.lower(); t = 0
    for i, ch in enumerate(s):
        v = ROMAN[ch]; nxt = ROMAN.get(s[i+1]) if i + 1 < len(s) else 0
        t += -v if nxt and nxt > v else v
    return t
def num(tok):
    tok = tok.strip(". ").lower()
    if not tok: return None
    if tok.isdigit(): return int(tok)
    if re.fullmatch(r"[ivxlc]+", tok): return roman(tok) if tok != "iiii" else 4
    return None
LAST_VERSE = {("Luke",1):80, ("Acts",7):60, ("Luke",23):56}

def parse_cell(cell, last_book):
    """Return (list of refs, book used)."""
    c = cell.replace("*", "").strip()
    if not c: return [], last_book
    if c in ("2 John, 3 John", "2, 3. John."): return ["2 John 1", "3 John 1"], "John"
    if re.match(r"(2|3)\.? ?Iohn", c): return [c[0] + " John 1"], last_book
    if c.startswith("Philem"): return ["Phlm 1"], last_book
    if c.startswith("Jude") and not c.startswith("Judeth"): return ["Jude 1"], last_book
    if c.startswith("Obadiah"): return ["Obad 1"], last_book
    if c.startswith("Hist. of Susan"): return ["Sus 1"], last_book
    if c.startswith("Bel"): return ["Bel 1"], last_book
    book = None
    for pat, ab in BOOKS:
        m = re.match(r"(?:%s)\.?:?\s*" % pat, c)
        if m and (len(c) == m.end() or not c[m.end()-1].isalpha() or c[m.end():m.end()+1] in " .0123456789ivxlcIVXLC"):
            # avoid treating roman-numeral-only cells (e.g. "Li") as books
            rest = c[m.end():]
            if re.fullmatch(r"[\s.]*", rest) and pat not in ("Jude",):
                continue
            book, c = ab, rest; break
    if book is None: book = last_book
    c = c.strip()
    # "to vr. 30" / "i to 39." / "i. 39" / "7. 30."
    m = re.fullmatch(r"([0-9ivxlcIVXLC]+)\.?\s*(?:to\s*(?:vr\.?)?\s*(\d+)\.?)", c)
    if m:
        ch = num(m.group(1)); return ["%s %d:1-%d" % (book, ch, int(m.group(2)) - 1)], book
    m = re.fullmatch(r"([0-9ivxlcIVXLC]+)\.\s*(\d+)\.?", c)
    if m and int(m.group(2)) > (num(m.group(1)) or 0) + 1:
        ch = num(m.group(1)); v = int(m.group(2)); end = LAST_VERSE.get((book, ch), 999)
        return ["%s %d:%d-%d" % (book, ch, v, end)], book
    parts = [p for p in re.split(r"[\s.,]+", c) if p]
    chs = [num(p) for p in parts]
    if not chs or any(x is None for x in chs): raise ValueError("cannot parse %r" % cell)
    if len(chs) == 1: return ["%s %d" % (book, chs[0])], book
    return ["%s %d-%d" % (book, chs[0], chs[-1])], book

cal = {}
month = 0; ot_book = nt1 = nt2 = None
for line in SRC.read_text().splitlines():
    if line.startswith("#"): month = int(line[1:]); continue
    if not line.strip(): continue
    f = line.split("|")
    while len(f) < 6: f.append("")
    day, feast, m1, m2, e1, e2 = [x.strip() for x in f[:6]]
    key = "%d-%d" % (month, int(day))
    r = {}
    if feast: r["name"] = feast
    a, ot_book = parse_cell(m1, ot_book); r["m1"] = a
    a, nt1 = parse_cell(m2, nt1); r["m2"] = a
    a, ot_book = parse_cell(e1, ot_book); r["e1"] = a
    a, nt2 = parse_cell(e2, nt2); r["e2"] = a
    cal[key] = r

# Proper first (and some second) lessons for Sundays, 1662.
SUN = {
 "advent1": ("Isa 1", "Isa 2"), "advent2": ("Isa 5", "Isa 24"), "advent3": ("Isa 25", "Isa 26"), "advent4": ("Isa 30", "Isa 32"),
 "christmas1": ("Isa 37", "Isa 38"), "christmas2": ("Isa 41", "Isa 43"),
 "epiphany1": ("Isa 44", "Isa 46"), "epiphany2": ("Isa 51", "Isa 53"), "epiphany3": ("Isa 55", "Isa 56"),
 "epiphany4": ("Isa 57", "Isa 58"), "epiphany5": ("Isa 59", "Isa 64"), "epiphany6": ("Isa 65", "Isa 66"),
 "septuagesima": ("Gen 1", "Gen 2"), "sexagesima": ("Gen 3", "Gen 6"), "quinquagesima": ("Gen 9:1-19", "Gen 12"),
 "lent1": ("Gen 19:1-29", "Gen 22"), "lent2": ("Gen 27", "Gen 34"), "lent3": ("Gen 39", "Gen 42"), "lent4": ("Gen 43", "Gen 45"),
 "lent5": ("Exod 3", "Exod 5"), "palm": ("Exod 9", "Exod 10", "Matt 26", "Heb 5:1-10"),
 "easter": ("Exod 12", "Exod 14", "Rom 6", "Acts 2:1-21"),
 "easter1": ("Num 16", "Num 22"), "easter2": ("Num 23-24", "Num 25"), "easter3": ("Deut 4", "Deut 5"),
 "easter4": ("Deut 6", "Deut 7"), "easter5": ("Deut 8", "Deut 9"), "ascension1": ("Deut 12", "Deut 13"),
 "whitsunday": ("Deut 16:1-17", "Isa 11", "Acts 10:34-48", "Acts 19:1-20"), "trinity": ("Gen 1", "Gen 18", "Matt 3", "1 John 5"),
 "trinity1": ("Josh 10", "Josh 23"), "trinity2": ("Judg 4", "Judg 5"), "trinity3": ("1 Sam 2", "1 Sam 3"),
 "trinity4": ("1 Sam 12", "1 Sam 13"), "trinity5": ("1 Sam 15", "1 Sam 17"), "trinity6": ("2 Sam 12", "2 Sam 19"),
 "trinity7": ("2 Sam 21", "2 Sam 24"), "trinity8": ("1 Kgs 13", "1 Kgs 17"), "trinity9": ("1 Kgs 18", "1 Kgs 19"),
 "trinity10": ("1 Kgs 21", "1 Kgs 22"), "trinity11": ("2 Kgs 5", "2 Kgs 9"), "trinity12": ("2 Kgs 10", "2 Kgs 18"),
 "trinity13": ("2 Kgs 19", "2 Kgs 23"), "trinity14": ("Jer 5", "Jer 22"), "trinity15": ("Jer 35", "Jer 36"),
 "trinity16": ("Ezek 2", "Ezek 13"), "trinity17": ("Ezek 14", "Ezek 18"), "trinity18": ("Ezek 20", "Ezek 24"),
 "trinity19": ("Dan 3", "Dan 6"), "trinity20": ("Joel 2", "Mic 6"), "trinity21": ("Hab 2", "Prov 1"),
 "trinity22": ("Prov 2", "Prov 3"), "trinity23": ("Prov 11", "Prov 12"), "trinity24": ("Prov 13", "Prov 14"),
 "trinity25": ("Prov 15", "Prov 16"), "trinity26": ("Prov 17", "Prov 19"),
}
sun = {}
for k, v in SUN.items():
    e = {"m1": [v[0]], "e1": [v[1]]}
    if len(v) > 2: e["m2"] = [v[2]]; e["e2"] = [v[3]]
    sun[k] = e

# Proper lessons for holy days (first lessons; second lessons where the table gives them).
HOLY = {
 "11-30": ("Prov 20", None, "Prov 21", None), "12-21": ("Prov 23", None, "Prov 24", None),
 "12-25": ("Isa 9:1-7", "Luke 2:1-14", "Isa 7:10-16", "Titus 3:4-8"),
 "12-26": ("Prov 28", "Acts 6:8-7:29", "Sir 4", "Acts 7:30-54"), "12-27": ("Eccles 5", "Rev 1", "Eccles 6", "Rev 22"),
 "12-28": ("Jer 31:1-17", None, "Wis 1", None), "1-1": ("Gen 17", "Rom 2", "Deut 10:1-11", "Col 2"),
 "1-6": ("Isa 60", "Luke 3:1-22", "Isa 49", "John 2:1-11"), "1-25": ("Wis 5", "Acts 22:1-21", "Wis 6", "Acts 26"),
 "2-2": ("Wis 9", None, "Wis 12", None), "2-24": ("Wis 19", None, "Sir 1", None), "3-25": ("Sir 2", None, "Sir 3", None),
 "4-25": ("Sir 4", None, "Sir 5", None), "5-1": ("Sir 7", "John 1:43-51", "Sir 9", None),
 "6-11": ("Sir 10", "Acts 14", "Sir 12", "Acts 15:1-35"), "6-24": ("Mal 3", "Matt 3", "Mal 4", "Matt 14:1-12"),
 "6-29": ("Sir 15", "Acts 3", "Sir 19", "Acts 4"), "7-25": ("Sir 21", None, "Sir 22", None),
 "8-24": ("Sir 24", None, "Sir 29", None), "9-21": ("Sir 35", None, "Sir 38", None),
 "9-29": ("Gen 32", "Acts 12:1-19", "Dan 10:5-21", "Jude 1:6-15"), "10-18": ("Sir 51", None, "Job 1", None),
 "10-28": ("Job 24-25", None, "Job 42", None), "11-1": ("Wis 3:1-9", "Heb 11:33-12:6", "Wis 5:1-16", "Rev 19:1-16"),
}
holy = {}
for k, (m1, m2, e1, e2) in HOLY.items():
    e = {"m1": [m1], "e1": [e1]}
    if m2: e["m2"] = [m2]
    if e2: e["e2"] = [e2]
    holy[k] = e

# Moveable days with proper lessons.
MOVE = {
 "ashwed": None,  # 1662 gives no proper lessons for Ash Wednesday; the calendar is read
 "holywed": ("Hos 13", "John 11:45-57", "Hos 14", None), "maundy": ("Dan 9", "John 13", "Jer 31", None),
 "goodfriday": ("Gen 22:1-19", "John 18", "Isa 53", "1 Pet 2"), "easterEven": ("Zech 9", "Luke 23:50-56", "Exod 13", "Heb 4"),
 "easterMon": ("Exod 16", "Matt 28", "Exod 17", "Acts 3"), "easterTue": ("Exod 20", "Luke 24:1-12", "Exod 32", "1 Cor 15"),
 "ascension": ("Deut 10", "Luke 24:44-53", "2 Kgs 2", "Eph 4:1-16"),
 "whitMon": ("Gen 11:1-9", "1 Cor 12", "Num 11:16-29", "1 Cor 14:1-25"),
 "whitTue": ("1 Sam 19:18-24", "1 Thess 5:12-23", "Deut 30", "1 John 4:1-13"),
}
move = {}
for k, v in MOVE.items():
    if not v: continue
    m1, m2, e1, e2 = v
    e = {"m1": [m1], "e1": [e1]}
    if m2: e["m2"] = [m2]
    if e2: e["e2"] = [e2]
    move[k] = e

# The Order how the Psalter is appointed to be read: 30-day course.
PSALTER = [None,
 ("1-5", "6-8"), ("9-11", "12-14"), ("15-17", "18"), ("19-21", "22-23"), ("24-26", "27-29"), ("30-31", "32-34"),
 ("35-36", "37"), ("38-40", "41-43"), ("44-46", "47-49"), ("50-52", "53-55"), ("56-58", "59-61"), ("62-64", "65-67"),
 ("68", "69-70"), ("71-72", "73-74"), ("75-77", "78"), ("79-81", "82-85"), ("86-88", "89"), ("90-92", "93-94"),
 ("95-97", "98-101"), ("102-103", "104"), ("105", "106"), ("107", "108-109"), ("110-113", "114-115"),
 ("116-118", "119:1-32"), ("119:33-72", "119:73-104"), ("119:105-144", "119:145-176"), ("120-125", "126-131"),
 ("132-135", "136-138"), ("139-141", "142-143"), ("144-146", "147-150")]
def expand(spec):
    if ":" in spec: return [spec]
    a, _, b = spec.partition("-"); b = b or a
    return [str(i) for i in range(int(a), int(b) + 1)]
psalter = [None] + [[expand(m), expand(e)] for m, e in PSALTER[1:]]
PROPER_PSALMS = {
 "christmas": (["19", "45", "85"], ["89", "110", "132"]), "ashwed": (["6", "32", "38"], ["102", "130", "143"]),
 "goodfriday": (["22", "40", "54"], ["69", "88"]), "easter": (["2", "57", "111"], ["113", "114", "118"]),
 "ascension": (["8", "15", "21"], ["24", "47", "108"]), "whitsunday": (["48", "68"], ["104", "145"]),
}

data = {"calendar": cal, "sundays": sun, "holy": holy, "moveable": move, "psalter": psalter, "properPsalms": PROPER_PSALMS}
OUT.parent.mkdir(exist_ok=True)
OUT.write_text("/* 1662 Book of Common Prayer: Calendar with the Table of Lessons, Proper Lessons, Psalter. */\n"
               "var GD_LECT1662 = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
               "if (typeof module !== 'undefined') module.exports = GD_LECT1662;\n")
print(len(cal), "days")
for k in ["1-2","1-7","1-27","1-28","2-17","2-18","3-19","4-30","6-12","6-16","8-9","8-29","9-19","10-14","10-15","11-22","11-23","12-4","12-6","12-7","12-29","7-25"]:
    print(k, cal[k])
