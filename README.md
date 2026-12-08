# turkanglikan.github.io

This old address only forwards visitors to **https://turkanglikan.org** (Türk Anglikan and Ortak Dua Kitabı).
Every page sends the visitor to the same path on turkanglikan.org (`/uygulama/` → `/ortak-dua-kitabi/`), and the
service workers clean up web apps that were installed from this address. Older apps that look here for
updates find `guncelleme/latest.json`, which offers the download page.

The workflow "İndirmeleri yansıt" (daily) copies the newest prayer texts into `guncelleme/` and the newest
downloads from indir.turkanglikan.org into a release here, so the download links older apps know keep working.
The source of the site and the apps is private.
