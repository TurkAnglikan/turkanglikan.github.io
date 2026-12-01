; Günlük Dua — Windows installer (per-user: no administrator rights needed).
; Two editions from one script:
;   makensis -DEDITION=user      -DVERSION=3.3.7 -DSRC=app-user  installer.nsi  → GunlukDua-Kurulum-3.3.5.exe
;   makensis -DEDITION=developer -DVERSION=3.3.7 -DSRC=app-dev   installer.nsi  → GunlukDua-Gelistirici-Kurulum-3.3.5.exe
; The two install into separate folders, so both can be on one computer.
Unicode true
!include "MUI2.nsh"
!ifndef VERSION
  !define VERSION "3.3.7"
!endif
!ifndef EDITION
  !define EDITION "user"
!endif
!ifndef SRC
  !define SRC "app"
!endif
!define APPEXE "Gunluk Dua.exe"
!if "${EDITION}" == "developer"
  !define APPNAME "Günlük Dua (Geliştirici)"
  !define DIRNAME "Gunluk Dua Gelistirici"
  !define UNINSTKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\GunlukDuaGelistirici"
  !define OUTNAME "GunlukDua-Gelistirici-Kurulum-${VERSION}.exe"
!else
  !define APPNAME "Günlük Dua"
  !define DIRNAME "Gunluk Dua"
  !define UNINSTKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\GunlukDua"
  !define OUTNAME "GunlukDua-Kurulum-${VERSION}.exe"
!endif

Name "${APPNAME}"
OutFile "${OUTNAME}"
InstallDir "$LOCALAPPDATA\Programs\${DIRNAME}"
InstallDirRegKey HKCU "${UNINSTKEY}" "InstallLocation"
RequestExecutionLevel user
SetCompressor /SOLID lzma
BrandingText "${APPNAME} ${VERSION}"
!ifndef VIVERSION
  !define VIVERSION "${VERSION}.0"
!endif
VIProductVersion "${VIVERSION}"
VIAddVersionKey "ProductName" "${APPNAME}"
VIAddVersionKey "FileDescription" "${APPNAME} kurulumu"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" "MIT"

!define MUI_ICON "icon.ico"
!define MUI_UNICON "icon.ico"
!define MUI_ABORTWARNING
!if "${EDITION}" == "developer"
  !define MUI_WELCOMEPAGE_TEXT "Bu sihirbaz ${APPNAME} uygulamasını kuracak.$\r$\n$\r$\nGeliştirici sürümünde metinler uygulamanın içinden düzenlenebilir ve kalıcı yapılabilir; metin dosyaları (content klasörü) da düzenlenebilir. Kullanıcı sürümüyle aynı bilgisayara ayrı bir klasöre kurulur.$\r$\n$\r$\nDaha önce kurduysanız: yeni kurulum content klasöründeki dosyaları değiştirir; eskileri content\yedek klasörüne kopyalanır."
!else
  !define MUI_WELCOMEPAGE_TEXT "Bu sihirbaz ${APPNAME} uygulamasını bilgisayarınıza kuracak.$\r$\n$\r$\nUygulama yalnız sizin kullanıcı hesabınıza kurulur; yönetici izni gerekmez."
!endif
!define MUI_FINISHPAGE_RUN "$INSTDIR\${APPEXE}"
!define MUI_FINISHPAGE_RUN_TEXT "${APPNAME} uygulamasını şimdi aç"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Turkish"

Section "Install"
!if "${EDITION}" == "developer"
  ; keep earlier text files (with any permanent edits) as a backup before replacing them
  IfFileExists "$INSTDIR\resources\app\content\modern.js" 0 +4
    CreateDirectory "$INSTDIR\resources\app\content\yedek\kurulum-oncesi"
    CopyFiles /SILENT "$INSTDIR\resources\app\content\modern.js" "$INSTDIR\resources\app\content\yedek\kurulum-oncesi"
    CopyFiles /SILENT "$INSTDIR\resources\app\content\traditional.js" "$INSTDIR\resources\app\content\yedek\kurulum-oncesi"
!else
  ; the user edition is packed (app.asar); remove an unpacked copy left by an earlier version
  RMDir /r "$INSTDIR\resources\app"
!endif
  SetOutPath "$INSTDIR"
  File /r "${SRC}\*"
  WriteUninstaller "$INSTDIR\Kaldir.exe"
  CreateShortcut "$DESKTOP\${APPNAME}.lnk" "$INSTDIR\${APPEXE}" "" "$INSTDIR\${APPEXE}.ico"
  CreateDirectory "$SMPROGRAMS\${APPNAME}"
  CreateShortcut "$SMPROGRAMS\${APPNAME}\${APPNAME}.lnk" "$INSTDIR\${APPEXE}" "" "$INSTDIR\${APPEXE}.ico"
!if "${EDITION}" == "developer"
  CreateShortcut "$SMPROGRAMS\${APPNAME}\Metin dosyaları (content).lnk" "$INSTDIR\resources\app\content"
!endif
  CreateShortcut "$SMPROGRAMS\${APPNAME}\${APPNAME} kaldır.lnk" "$INSTDIR\Kaldir.exe"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayName" "${APPNAME}"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINSTKEY}" "Publisher" "Günlük Dua"
  WriteRegStr HKCU "${UNINSTKEY}" "DisplayIcon" "$INSTDIR\${APPEXE}.ico"
  WriteRegStr HKCU "${UNINSTKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINSTKEY}" "UninstallString" '"$INSTDIR\Kaldir.exe"'
  WriteRegDWORD HKCU "${UNINSTKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINSTKEY}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\${APPNAME}.lnk"
  RMDir /r "$SMPROGRAMS\${APPNAME}"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${UNINSTKEY}"
SectionEnd
