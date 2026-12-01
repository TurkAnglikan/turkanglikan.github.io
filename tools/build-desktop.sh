#!/bin/sh
# Rebuilds the desktop packages of one edition from staged Electron binaries (Linux build machine).
#   sh tools/build-desktop.sh user|developer
# Staging (Electron 33.4.11, unpacked once): /tmp/nsis/app-user, /tmp/nsis/app-dev (Windows),
# /tmp/lin-user/gunluk-dua, /tmp/lin-dev/gunluk-dua (Linux). NSIS from electron-builder's cache.
# Output in out/ with stable names for GitHub releases (user) or versioned names (developer).
set -e
cd "$(dirname "$0")/.."
ED=${1:-user}; V=$(node -p "require('./package.json').version")
ASAR=/tmp/elec/node_modules/.bin/asar
MAKENSIS=$HOME/.cache/electron-builder/nsis/nsis-3.0.4.1/linux/makensis
export NSISDIR=$HOME/.cache/electron-builder/nsis/nsis-3.0.4.1
mkdir -p out
if [ "$ED" = user ]; then
  node tools/build-www.js electron user
  W=/tmp/nsis/app-user; L=/tmp/lin-user/gunluk-dua
  for R in "$W/resources" "$L/resources"; do rm -rf "$R/app" "$R/app.asar"; $ASAR pack build/electron-user "$R/app.asar"; done
  NAME=GunlukDua; SRC=app-user
else
  node tools/build-www.js electron developer
  W=/tmp/nsis/app-dev; L=/tmp/lin-dev/gunluk-dua
  for R in "$W/resources" "$L/resources"; do rm -rf "$R/app" "$R/app.asar"; cp -r build/electron "$R/app"; done
  NAME=GunlukDua-Gelistirici; SRC=app-dev
fi
cp README.md "$W/README.md"; cp README.md "$L/README.md"
cp tools/installer/installer.nsi /tmp/nsis/installer.nsi; cp icon.ico /tmp/nsis/icon.ico
VI=$(echo "$V" | sed 's/-.*//').$(echo "$V" | sed -n 's/.*\.\([0-9]*\)$/\1/p' | grep . || echo 0)
case "$V" in *-*) ;; *) VI=$V.0;; esac
(cd /tmp/nsis && $MAKENSIS -V2 -DEDITION=$ED -DVERSION=$V -DVIVERSION=$VI -DSRC=$SRC installer.nsi)
if [ "$ED" = user ]; then
  mv /tmp/nsis/GunlukDua-Kurulum-$V.exe out/GunlukDua-Windows-Kurulum.exe
  python3 tools/winzip.py "$W" out/GunlukDua-Windows-tasinabilir.zip "Gunluk Dua"
  tar czf out/GunlukDua-Linux.tar.gz -C "$(dirname "$L")" gunluk-dua
else
  mv /tmp/nsis/GunlukDua-Gelistirici-Kurulum-$V.exe out/GunlukDua-Gelistirici-Windows-Kurulum-$V.exe
  python3 tools/winzip.py "$W" out/GunlukDua-Gelistirici-Windows-tasinabilir-$V.zip "Gunluk Dua Gelistirici"
  tar czf out/GunlukDua-Gelistirici-Linux-$V.tar.gz -C "$(dirname "$L")" gunluk-dua
fi
ls -la out/
