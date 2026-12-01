"""Apply the user's corrections to the traditional (1941-style) texts."""
import re, sys, pathlib
p = pathlib.Path(sys.argv[1]); s = p.read_text()

R = [
 ("Rab sizinle beraber olsun.", "Rab sizinle olsun."), ("Ve ruhunla beraber.", "Ve senin ruhunla."),
 ("takva ile, salâh ile ve ağır başlılıkla", "takva ile, doğruluk ile ve ağır başlılıkla"),
 ("salâhiyet ve emir vermiştir", "yetki ve emir vermiştir"),
 ("sana hizmet etmek kâmil hürriyettir", "sana kulluk etmek tam hürriyettir"),
 ("Piskoposlarımızın, çobanlarımızın", "Episkoposlarımızın, Çobanlarımızın"),
 ("bütün piskoposların ve çobanların", "bütün Episkoposların ve Çobanların"),
 ("Yuhanna Hrisostomosun Duası", "Altınağızlı Yuhanna'nın Duası"),
 ("Kâhin", "Peder"), ("kâhin", "peder"),
 ("tekrar kıyam eden", "tekrar dirilen"), ("kıyam etmeğe", "dirilmeğe"), ("kıyam edelim", "dirilelim"),
 ("kıyam etti", "dirildi"), ("kıyamımıza", "dirilişimize"), ("kıyamının", "dirilişinin"), ("kıyamından", "dirilişinden"),
 ("kıyamına", "dirilişine"), ("kıyamı", "dirilişi"), ("Kıyam", "Diriliş"),
 ("yine o Oğlun ", "Oğlun "), ("yine o Rabbimiz ", "Rabbimiz "), ("yine o İsa Mesih", "İsa Mesih"), ("yine o ", ""),
]
for a, b in R: s = s.replace(a, b)

CREED = '''  creed: [
    "Göklerin ve yerin Yaradanı, her şeye kadir Baba Allah'a iman ederim;",
    "ve O'nun biricik Oğlu, Rabbimiz İsa Mesih'e iman ederim; ki Ruhulkudüs'ten rahme düştü, bakire Meryem'den doğdu, Pontius Pilatus'un zamanında azap çekti, haça gerildi, öldü ve defnedildi; ölüler diyarına indi; üçüncü gün ölüler arasından dirildi; göğe çıktı ve her şeye kadir Baba Allah'ın sağında oturdu; oradan dirileri ve ölüleri yargılamak için tekrar gelecektir.",
    "Ruhulkudüs'e, mukaddes Evrensel kiliseye, azizlerin iştirakına, günahların afvına, bedenin dirilişine ve ebedî hayata iman ederim. Âmin."
  ],'''
s = re.sub(r"  creed: \[\n.*?\n  \],", CREED, s, count=1, flags=re.S)

# Apostrophes before suffixes on proper names (user's choice for the traditional form).
L = "a-zçğıöşüâîû"
NAMES = ["Allah", "Mesih", "İsa", "Ruhulkudüs", "Teslis", "İncil", "Meryem", "Pilatus", "Yahuda", "Mattias", "Pavlus", "Petrus",
         "Andreas", "Tomas", "İstefanos", "Yuhanna", "Markos", "Filipus", "Yakub", "Barnaba", "Yahya", "Bartalmay", "Matta",
         "Mikâil", "Luka", "Simun", "Yeruşalim", "İsrail", "Zekerya", "Simeon", "Elisabet", "Paskalya", "Pentekost", "Advent",
         "Milât", "Zuhur", "İblis", "Musa", "Davud", "İbrahim"]
def protect(text):
    # only touch string literals' contents, not JS keys
    return text
for n in NAMES:
    s = re.sub(r"(?<![%s'])\b(%s)(?=[%s])" % (L, re.escape(n), L), r"\1'", s)
s = re.sub(r"\bRabb(in|e|i|den|le)\b", r"Rab'b\1", s)        # Rabbin -> Rab'bin (not Rabbimiz)
s = re.sub(r"\bBaba(ya|yı|nın|dan)\b", r"Baba'\1", s)          # God the Father
s = re.sub(r"\bOğula\b", "Oğul'a", s)
s = re.sub(r"\bYazılar(dan|da|ı|ın)\b", r"Yazılar'\1", s)      # Mukaddes Yazılar
s = s.replace("Mukaddes Yazılardan", "Mukaddes Yazılar'dan")
p.write_text(s)
print("done")
