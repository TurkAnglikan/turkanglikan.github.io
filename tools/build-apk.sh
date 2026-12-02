#!/bin/sh
# Builds the Android app (out/GunlukDua-3.3.0.apk) without Android Studio.
# Needs (Ubuntu/Debian): sudo apt install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 openjdk-17-jdk-headless
# Signing key: android-app/gunlukdua.jks (keep it safe — every update must be signed with the same key).
#   KEYPASS=... sh tools/build-apk.sh
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"
V=$(node -p "require('./package.json').version")
# edition: user (default; package tr.gunlukdua.app) or developer (package tr.gunlukdua.app.dev, can be installed beside it)
ED=${1:-user}
SDK=/usr/lib/android-sdk; JAR=$SDK/platforms/android-23/android.jar; BT=$SDK/build-tools/debian
W=build/apk-$ED; rm -rf $W; mkdir -p $W/obj $W/assets $W/res $W/src out
if [ "$ED" = "user" ]; then node tools/build-www.js www user >/dev/null; WWW=build/www-user; EDITJ=false; RENAME=""; OUT=GunlukDua-$V.apk
else node tools/build-www.js www developer >/dev/null; WWW=build/www; EDITJ=true; RENAME="--rename-manifest-package tr.gunlukdua.app.dev"; OUT=GunlukDua-Gelistirici-$V.apk; fi
# a trial version (x.y.z-deneme.n) is its own app, "Günlük Dua (Deneme)", installed beside the real one
case "$V" in *-deneme*) if [ "$ED" = "user" ]; then RENAME="--rename-manifest-package tr.gunlukdua.app.deneme"; OUT=GunlukDua-Deneme-$V.apk; TRIAL=1; fi;; esac
cp -r $WWW $W/assets/www && rm -f $W/assets/www/sw.js
cp -r android-app/res/* $W/res/
[ -n "$TRIAL" ] && sed -i 's#<string name="app_name">Günlük Dua</string>#<string name="app_name">Günlük Dua (Deneme)</string>#' $W/res/values/strings.xml
[ "$ED" = "user" ] || sed -i 's#<string name="app_name">Günlük Dua</string>#<string name="app_name">Günlük Dua (Geliştirici)</string>#' $W/res/values/strings.xml
mkdir -p $W/src/tr/gunlukdua/app && sed "s/static final boolean EDIT = true;/static final boolean EDIT = $EDITJ;/" android-app/src/tr/gunlukdua/app/MainActivity.java > $W/src/tr/gunlukdua/app/MainActivity.java && cp android-app/src/tr/gunlukdua/app/ShareProvider.java $W/src/tr/gunlukdua/app/
# the user edition carries no file-writing code at all
[ "$ED" = "user" ] && sed -i '/\/\/ EDIT-BEGIN/,/\/\/ EDIT-END/d' $W/src/tr/gunlukdua/app/MainActivity.java
# the share provider's authority must follow the package name, so the editions can be installed side by side
PKG=tr.gunlukdua.app; case "$RENAME" in *tr.gunlukdua.app.*) PKG=${RENAME##* };; esac
sed "s#android:authorities=\"tr.gunlukdua.app.share\"#android:authorities=\"$PKG.share\"#" android-app/AndroidManifest.xml > $W/AndroidManifest.xml
aapt package -f -m $RENAME -J $W/gen -M $W/AndroidManifest.xml -S $W/res -A $W/assets -I $JAR -F $W/unsigned.apk --min-sdk-version 21 --target-sdk-version 34 --version-name "$V" 2>/dev/null || \
  (mkdir -p $W/gen && aapt package -f -m $RENAME -J $W/gen -M $W/AndroidManifest.xml -S $W/res -A $W/assets -I $JAR -F $W/unsigned.apk)
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath $JAR -classpath $JAR -d $W/obj $W/gen/tr/gunlukdua/app/R.java $W/src/tr/gunlukdua/app/*.java
java -jar $BT/lib/dx.jar --dex --min-sdk-version=21 --output=$W/classes.dex $W/obj
(cd $W && zip -q -u unsigned.apk classes.dex)
zipalign -f -p 4 $W/unsigned.apk $W/aligned.apk
apksigner sign --ks android-app/gunlukdua.jks --ks-pass env:KEYPASS --key-pass env:KEYPASS --out out/$OUT $W/aligned.apk
apksigner verify --print-certs out/$OUT | head -1
echo "Built out/$OUT ($ED)"
