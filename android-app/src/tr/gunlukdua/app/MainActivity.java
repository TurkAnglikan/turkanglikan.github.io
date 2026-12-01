package tr.gunlukdua.app;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Günlük Dua — Android shell.
 * The app's files are packed in assets/www and served at https://appassets.androidplatform.net/ so that
 * storage (Bible uploads, settings, edits) works as on a website. Text files changed with "Kalıcı yap"
 * are kept in the app's private folder (files/content) and served instead of the packed ones.
 */
public class MainActivity extends Activity {
    /** Edition, set at build time: true = developer (permanent text changes on the phone), false = user (no editing). */
    static final boolean EDIT = true;
    static final String HOST = "appassets.androidplatform.net";
    static final String BASE = "https://" + HOST + "/";
    static final int PICK_FILES = 1;

    WebView web;
    ValueCallback<Uri[]> fileCallback;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);
        s.setSupportMultipleWindows(false);
        Object bridge = new BasicBridge();
        // EDIT-BEGIN (developer edition only; removed from the user build)
        bridge = new Bridge();
        // EDIT-END
        web.addJavascriptInterface(bridge, "gdAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                return serve(u.getPath());
            }

            @Override
            @SuppressWarnings("deprecation")
            public boolean shouldOverrideUrlLoading(WebView view, String url) {   // works on every Android version
                Uri u = Uri.parse(url);
                if (HOST.equals(u.getHost())) return false;
                openExternal(u);
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try {
                    startActivityForResult(Intent.createChooser(i, "Dosya seç"), PICK_FILES);
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }
        });

        if (saved != null) web.restoreState(saved);
        else web.loadUrl(BASE + "index.html");
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    static final String YOUVERSION = "com.sirma.mobile.bible.android";

    /* Bible links: the YouVersion Bible app if it is installed, otherwise the browser. */
    void openExternal(Uri u) {
        String host = u.getHost() == null ? "" : u.getHost();
        if (host.endsWith("bible.com")) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, u).setPackage(YOUVERSION)); return; }
            catch (Exception e) { /* app not installed, or it does not take this link */ }
        }
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* no browser */ }
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request != PICK_FILES || fileCallback == null) { super.onActivityResult(request, result, data); return; }
        Uri[] uris = null;
        if (result == RESULT_OK && data != null) {
            ClipData clip = data.getClipData();
            if (clip != null) {
                uris = new Uri[clip.getItemCount()];
                for (int i = 0; i < clip.getItemCount(); i++) uris[i] = clip.getItemAt(i).getUri();
            } else if (data.getData() != null) {
                uris = new Uri[] { data.getData() };
            }
        }
        fileCallback.onReceiveValue(uris);
        fileCallback = null;
    }

    @Override
    public void onBackPressed() {
        // Back closes an open sheet, the search bar or edit mode first.
        web.evaluateJavascript("(window.gdBack && window.gdBack()) ? 'y' : 'n'", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (v == null || !v.contains("y")) MainActivity.super.onBackPressed();
            }
        });
    }

    /* ---------- serving the packed app ---------- */
    static String mime(String path) {
        String p = path.toLowerCase(Locale.ROOT);
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".webmanifest")) return "application/manifest+json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".ico")) return "image/x-icon";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".txt") || p.endsWith(".md")) return "text/plain";
        return "application/octet-stream";
    }

    WebResourceResponse serve(String path) {
        if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
        String rel = path.substring(1);
        Map<String, String> headers = new HashMap<String, String>();
        headers.put("Cache-Control", "no-cache");
        headers.put("Access-Control-Allow-Origin", "*");
        String type = mime(rel);
        String enc = type.startsWith("text/") || type.contains("javascript") || type.contains("json") || type.contains("svg") ? "utf-8" : null;
        try {
            InputStream in = null;
            // EDIT-BEGIN (developer edition: texts made permanent on this phone are served first)
            File changed = new File(getFilesDir(), rel);
            if (rel.startsWith("content/") && changed.isFile()) in = new FileInputStream(changed);
            // EDIT-END
            if (in == null) in = getAssets().open("www/" + rel);
            return new WebResourceResponse(type, enc, 200, "OK", headers, in);
        } catch (Exception e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", headers, new ByteArrayInputStream(new byte[0]));
        }
    }

    static void copy(InputStream in, OutputStream out) throws Exception {
        byte[] buf = new byte[16384];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        in.close();
        out.close();
    }

    /* ---------- functions the page may call ---------- */
    /** User edition: only says which platform this is; nothing can be written. */
    class BasicBridge {
        @JavascriptInterface
        public String platform() { return "android"; }
    }

    // EDIT-BEGIN (developer edition only; removed from the user build)
    class Bridge {
        @JavascriptInterface
        public String platform() { return "android"; }

        /** Writes one text file (modern.js or traditional.js) after backing up the current one. */
        @JavascriptInterface
        public String writeContent(String name, String text) {
            if (!"modern.js".equals(name) && !"traditional.js".equals(name)) return "Geçersiz dosya adı";
            try {
                File dir = new File(getFilesDir(), "content");
                dir.mkdirs();
                File target = new File(dir, name);
                String stamp = new SimpleDateFormat("yyyy-MM-dd_HH-mm-ss", Locale.ROOT).format(new Date());
                File backupDir = new File(getFilesDir(), "yedek/" + stamp);
                backupDir.mkdirs();
                InputStream current = target.isFile() ? new FileInputStream(target) : getAssets().open("www/content/" + name);
                copy(current, new FileOutputStream(new File(backupDir, name)));
                File tmp = new File(dir, name + ".tmp");
                OutputStream out = new FileOutputStream(tmp);
                out.write(text.getBytes("UTF-8"));
                out.close();
                if (!tmp.renameTo(target)) return "Dosya yazılamadı";
                return "ok";
            } catch (Exception e) {
                return String.valueOf(e.getMessage());
            }
        }

        /** Goes back to the texts packed with the app (changed files are removed; backups stay). */
        @JavascriptInterface
        public String resetContent() {
            new File(getFilesDir(), "content/modern.js").delete();
            new File(getFilesDir(), "content/traditional.js").delete();
            return "ok";
        }

        @JavascriptInterface
        public boolean hasChangedContent() {
            return new File(getFilesDir(), "content/modern.js").isFile() || new File(getFilesDir(), "content/traditional.js").isFile();
        }

        /** Shares text (e.g. exported edits) through the phone's share menu. */
        @JavascriptInterface
        public void shareText(final String title, final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType("text/plain");
                    i.putExtra(Intent.EXTRA_SUBJECT, title);
                    i.putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(i, title));
                }
            });
        }
    }
    // EDIT-END
}
