# Seasonal wallpapers (3.5.4)

The windows are drawn in code (SVG) in the style of the original cathedral wallpaper and rendered with Chrome.
Eight seasons: ordinary, advent, christmas, epiphany, lent (also pre-Lent), holyweek, easter, pentecost (Ascension Day to
the end of Pentecost week). For each season four transparent pieces go to `img/`: `wall-<season>-l/-r.webp` (the two side
columns, 640×1874) and `wall-<season>-t/-b.webp` (top and bottom bands, 1290×564 and 1290×856), plus the plain walls
`wall-base-wide.webp` / `wall-base-tall.webp`. app.js (`placeWall`) puts the columns fully beside the page when there is
room, otherwise the bands above (home page) and below the page; nothing is cropped or hidden under the page.

Make the pieces: Playwright + Chrome (paths in render.js / export.js), then
  node compose.js <season>          → out/<season>_wide.png   (whole picture, for checking)
  node compose.js <season> phone2   → out/<season>_phone2.png
  node export.js                    → pieces/*.png, convert to webp (quality 78)
`compose.js` needs `base_wide.png` and `base_phone2.png`: the original wallpapers with the saint windows removed by
repeating the wall pattern (wide: 155 px tiles over x 0–717 and 2013–2732; phone: 100 px over x 0–311 and 980–1290, nave
rows 1950–2468 from 512 px higher, rows 230–870 from 796 px lower).
`img/wall-wide.webp` and `img/wall-phone.webp` are the whole ordinary-time pictures, used only by the website's front page.
