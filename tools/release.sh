#!/bin/sh
# Builds every shareable package into out/. Run from the project folder on Linux:
#   sh tools/release.sh
# Needs Node 18+, and for the Windows installer the NSIS compiler (makensis) — on Windows install NSIS,
# on Linux it comes with electron-builder's download cache. See README → "Sharing the app".
set -e
V=$(node -p "require('./package.json').version")
node tools/build-www.js
node tools/build-www.js electron
npx --yes @electron/packager build/electron "Gunluk Dua" --platform=win32 --arch=x64 --electron-version=33.4.11 --no-asar --out=dist --overwrite
npx --yes @electron/packager build/electron "Gunluk Dua" --platform=linux --arch=x64 --electron-version=33.4.11 --no-asar --executable-name=gunluk-dua --out=dist --overwrite
rm -rf tools/installer/app && cp -r "dist/Gunluk Dua-win32-x64" tools/installer/app && cp icon.ico tools/installer/icon.ico && cp README.md tools/installer/app/
(cd tools/installer && makensis -V2 installer.nsi) && mkdir -p out && mv tools/installer/GunlukDua-Kurulum-*.exe out/
echo "Done: out/ (installer). Zip dist/Gunluk Dua-win32-x64 for a portable copy, and build/www for the website."
