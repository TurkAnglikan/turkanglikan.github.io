/* Builds data/cities.js (city search for the prayer map) and data/worldmap.js (the map outline).
 * Run once when the data should change; the outputs are committed, so the normal build does not need this.
 *   cd some-folder && npm install all-the-cities world-atlas topojson-client
 *   NODE_PATH=some-folder/node_modules node tools/build-geo.js
 * Data: GeoNames (CC BY 4.0) via all-the-cities; Natural Earth (public domain) via world-atlas. */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const cities = require("all-the-cities"), topo = require("topojson-client"), land110 = require("world-atlas/land-110m.json");

// Turkish names for well-known cities abroad (GeoNames name|country → Turkish)
const TR = {
  "London|GB": "Londra", "Athens|GR": "Atina", "Moscow|RU": "Moskova", "Vienna|AT": "Viyana", "Rome|IT": "Roma", "Brussels|BE": "Brüksel",
  "Cairo|EG": "Kahire", "Damascus|SY": "Şam", "Beirut|LB": "Beyrut", "Jerusalem|IL": "Kudüs", "Warsaw|PL": "Varşova", "Prague|CZ": "Prag",
  "Lisbon|PT": "Lizbon", "Copenhagen|DK": "Kopenhag", "Stockholm|SE": "Stokholm", "Bucharest|RO": "Bükreş", "Belgrade|RS": "Belgrad",
  "Sarajevo|BA": "Saraybosna", "Skopje|MK": "Üsküp", "Tbilisi|GE": "Tiflis", "Baku|AZ": "Bakü", "Yerevan|AM": "Erivan", "Nicosia|CY": "Lefkoşa",
  "Aleppo|SY": "Halep", "Baghdad|IQ": "Bağdat", "Tehran|IR": "Tahran", "Beijing|CN": "Pekin", "Seoul|KR": "Seul", "New Delhi|IN": "Yeni Delhi",
  "Munich|DE": "Münih", "Cologne|DE": "Köln", "Geneva|CH": "Cenevre", "Zurich|CH": "Zürih", "Venice|IT": "Venedik", "Florence|IT": "Floransa",
  "Naples|IT": "Napoli", "Milan|IT": "Milano", "Nuremberg|DE": "Nürnberg", "The Hague|NL": "Lahey", "Thessaloniki|GR": "Selanik",
  "Alexandria|EG": "İskenderiye", "Sofia|BG": "Sofya", "Budapest|HU": "Budapeşte", "Kyiv|UA": "Kiev", "Minsk|BY": "Minsk", "Odesa|UA": "Odessa",
  "Bern|CH": "Bern", "Edinburgh|GB": "Edinburg", "Dublin|IE": "Dublin", "Amsterdam|NL": "Amsterdam", "Paris|FR": "Paris", "Berlin|DE": "Berlin",
  "Madrid|ES": "Madrid", "Barcelona|ES": "Barselona", "Seville|ES": "Sevilla", "Mecca|SA": "Mekke", "Medina|SA": "Medine", "Riyadh|SA": "Riyad",
  "Amman|JO": "Amman", "Tunis|TN": "Tunus", "Algiers|DZ": "Cezayir", "Tripoli|LY": "Trablus", "Kabul|AF": "Kâbil", "Tashkent|UZ": "Taşkent",
  "Almaty|KZ": "Almatı", "Astana|KZ": "Astana", "Bishkek|KG": "Bişkek", "Ashgabat|TM": "Aşkabat", "Dushanbe|TJ": "Duşanbe", "Mumbai|IN": "Mumbai",
  "Washington|US": "Vaşington", "Mexico City|MX": "Meksiko", "Havana|CU": "Havana", "Chisinau|MD": "Kişinev", "Tirana|AL": "Tiran",
  "Pristina|XK": "Priştine", "Podgorica|ME": "Podgoriça", "Zagreb|HR": "Zagreb", "Ljubljana|SI": "Ljubljana", "Bratislava|SK": "Bratislava",
  "Helsinki|FI": "Helsinki", "Oslo|NO": "Oslo", "Riga|LV": "Riga", "Vilnius|LT": "Vilnius", "Tallinn|EE": "Tallinn", "Canterbury|GB": "Canterbury",
  "Kazan|RU": "Kazan", "Simferopol|UA": "Akmescit", "Sevastopol|UA": "Akyar", "Yalta|UA": "Yalta", "Kerch|UA": "Kerç", "Bakhchysarai|UA": "Bahçesaray",
  "Feodosiya|UA": "Kefe", "Istanbul|TR": "İstanbul", "Yevpatoriya|UA": "Gözleve", "Tokyo|JP": "Tokyo", "Sydney|AU": "Sidney"
};
const keep = cities.filter((c) => c.population >= 100000 || (c.country === "TR" && c.population >= 5000) ||
  (c.country === "GB" && c.population >= 20000) || c.featureCode === "PPLC" || TR[c.name + "|" + c.country]);
keep.sort((a, b) => b.population - a.population);
const seen = new Set(), rows = [];
for (const c of keep) {
  const [lon, lat] = c.loc.coordinates, k = c.name + "|" + c.country + "|" + Math.round(lat) + "|" + Math.round(lon);
  if (seen.has(k)) continue; seen.add(k);
  const tr = TR[c.name + "|" + c.country];
  const name = tr && tr !== c.name ? tr + "/" + c.name : c.name;
  rows.push([name.replace(/[|\n]/g, " "), c.country, lat.toFixed(2), lon.toFixed(2)].join("|"));
}
fs.mkdirSync(path.join(root, "data"), { recursive: true });
fs.writeFileSync(path.join(root, "data/cities.js"),
  "/* Cities for the prayer map: name[/other name]|country|lat|lon, largest first. GeoNames, CC BY 4.0 (tools/build-geo.js). */\n" +
  "var GD_CITIES = " + JSON.stringify(rows.join("\n")) + ";\n");

// Map outline: Natural Earth land, equirectangular, 1000 wide, latitude 84°N to 58°S
const W = 1000, N = 84, S = -58, H = Math.round(W * (N - S) / 360);
const px = (lon) => ((lon + 180) / 360 * W), py = (lat) => ((N - lat) / (N - S) * H);
const land = topo.feature(land110, land110.objects.land);
let d = "";
for (const f of land.features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) for (const ring of poly) {
    if (ring.every(([, la]) => la < S)) continue;   // Antarctica
    let prev = null, seg = "";
    let lastX = null;
    ring.forEach(([lo, la], i) => {
      const xv = px(lo), x = xv.toFixed(1), y = py(Math.max(S - 2, la)).toFixed(1), p = x + " " + y;
      if (p === prev) return;
      const jump = lastX !== null && Math.abs(xv - lastX) > W / 2;   // crossing the date line: lift the pen
      seg += (seg && !jump ? "L" : "M") + p; prev = p; lastX = xv;
    });
    d += seg + "Z";
  }
}
fs.writeFileSync(path.join(root, "data/worldmap.js"),
  "/* World map outline for the prayer map: Natural Earth land (public domain), equirectangular, 84°N–58°S (tools/build-geo.js). */\n" +
  "var GD_WORLD = " + JSON.stringify({ w: W, h: H, n: N, s: S, d: d }) + ";\n");
console.log(rows.length, "cities;", (d.length / 1024).toFixed(0), "KB map");
