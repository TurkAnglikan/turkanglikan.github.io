# Zip for Windows: plain DOS attributes (no Unix permissions), so Windows' built-in extractor
# never marks files or folders as protected.
import os, sys, zipfile, time
src, dest, top = sys.argv[1], sys.argv[2], sys.argv[3]
with zipfile.ZipFile(dest, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for root, dirs, files in os.walk(src):
        dirs.sort()
        rel = os.path.relpath(root, src)
        arcdir = top if rel == '.' else top + '/' + rel.replace(os.sep, '/')
        zi = zipfile.ZipInfo(arcdir + '/', time.localtime()[:6]); zi.create_system = 0; zi.external_attr = 0x10
        z.writestr(zi, b'')
        for f in sorted(files):
            p = os.path.join(root, f)
            zi = zipfile.ZipInfo(arcdir + '/' + f, time.localtime(os.path.getmtime(p))[:6])
            zi.create_system = 0; zi.external_attr = 0x20; zi.compress_type = zipfile.ZIP_DEFLATED
            with open(p, 'rb') as fh: z.writestr(zi, fh.read(), compresslevel=9)
