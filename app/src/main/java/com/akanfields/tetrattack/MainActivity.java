package com.akanfields.tetrattack;

import android.app.Activity;
import android.content.res.AssetFileDescriptor;
import android.content.Intent;
import android.widget.Toast;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.FilterInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

/** A local-only, hardware-accelerated WebView shell. */
public final class MainActivity extends Activity {
    private static final String HOST = "tetrattack.local";
    private WebView web;
    private String pendingBackup;
    private static final int EXPORT_BACKUP=410;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setBackgroundDrawableResource(android.R.color.black);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(17, 19, 33));
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            if (Build.VERSION.SDK_INT >= 28 && insets.getDisplayCutout() != null) {
                android.view.DisplayCutout cutout = insets.getDisplayCutout();
                v.setPadding(cutout.getSafeInsetLeft(), cutout.getSafeInsetTop(),
                        cutout.getSafeInsetRight(), cutout.getSafeInsetBottom());
            } else v.setPadding(0, 0, 0, 0);
            return insets;
        });
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(17, 19, 33));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportZoom(false);
        settings.setTextZoom(100);
        web.addJavascriptInterface(new SaveBridge(this), "TetrattackNative");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !local(request.getUrl());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (!local(request.getUrl()) || !"GET".equals(request.getMethod())) return error(403, "Forbidden");
                return asset(request);
            }
        });
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        enterFullscreen();
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private static boolean local(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getHost()) && uri.getUserInfo() == null && uri.getPort() == -1;
    }

    private static String mime(String path) {
        if (path.endsWith(".html")) return "text/html";
        if (path.endsWith(".js")) return "text/javascript";
        if (path.endsWith(".css")) return "text/css";
        if (path.endsWith(".webp")) return "image/webp";
        if (path.endsWith(".png")) return "image/png";
        if (path.endsWith(".svg")) return "image/svg+xml";
        if (path.endsWith(".mp3")) return "audio/mpeg";
        if (path.endsWith(".woff2")) return "font/woff2";
        if (path.endsWith(".webmanifest")) return "application/manifest+json";
        if (path.endsWith(".txt")) return "text/plain";
        return "application/octet-stream";
    }

    private static WebResourceResponse error(int code, String reason) {
        return new WebResourceResponse("text/plain", "UTF-8", code, reason, new HashMap<>(),
                new ByteArrayInputStream(reason.getBytes(StandardCharsets.UTF_8)));
    }

    private WebResourceResponse asset(WebResourceRequest request) {
        String path = request.getUrl().getPath();
        if (path == null || "/".equals(path)) path = "/index.html";
        if (!path.startsWith("/") || path.contains("..") || path.indexOf('\\') >= 0 || path.contains("//")) return error(403, "Forbidden");
        path = path.substring(1);
        Map<String, String> headers = new HashMap<>();
        String type = mime(path);
        String encoding = type.startsWith("text/") || type.endsWith("+json") ? "UTF-8" : null;
        headers.put("Cache-Control", type.startsWith("image/") || type.startsWith("audio/") || type.startsWith("font/") ? "public, max-age=3600" : "no-store");
        headers.put("X-Content-Type-Options", "nosniff");
        try {
            if (path.endsWith(".mp3")) {
                // Chromium's native audio player can request byte ranges when looping/seeking.
                AssetFileDescriptor descriptor = getAssets().openFd(path);
                long total = descriptor.getLength();
                InputStream stream = descriptor.createInputStream();
                long start = 0, end = total - 1;
                String range = request.getRequestHeaders().get("Range");
                if (range == null) range = request.getRequestHeaders().get("range");
                headers.put("Accept-Ranges", "bytes");
                if (range != null && range.startsWith("bytes=")) {
                    String[] pair = range.substring(6).split("-", -1);
                    try {
                        if (pair.length != 2 || range.contains(",")) throw new IllegalArgumentException();
                        if (pair[0].isEmpty()) {
                            long suffix = Long.parseLong(pair[1]);
                            if (suffix <= 0) throw new IllegalArgumentException();
                            start = Math.max(0, total - suffix);
                        } else {
                            start = Long.parseLong(pair[0]);
                            if (!pair[1].isEmpty()) end = Math.min(end, Long.parseLong(pair[1]));
                        }
                        if (start < 0 || start >= total || end < start) throw new IllegalArgumentException();
                    } catch (Exception bad) {
                        stream.close();
                        headers.put("Content-Range", "bytes */" + total);
                        return new WebResourceResponse(type, null, 416, "Range Not Satisfiable", headers, new ByteArrayInputStream(new byte[0]));
                    }
                    long skip = start;
                    while (skip > 0) {
                        long n = stream.skip(skip);
                        if (n <= 0) { if (stream.read() < 0) throw new IOException("Short media asset"); n = 1; }
                        skip -= n;
                    }
                    long length = end - start + 1;
                    headers.put("Content-Range", "bytes " + start + "-" + end + "/" + total);
                    headers.put("Content-Length", Long.toString(length));
                    return new WebResourceResponse(type, null, 206, "Partial Content", headers, limited(stream, length));
                }
                headers.put("Content-Length", Long.toString(total));
                return new WebResourceResponse(type, null, 200, "OK", headers, stream);
            }
            return new WebResourceResponse(type, encoding, 200, "OK", headers, getAssets().open(path));
        } catch (Exception e) {
            return error(404, "Not Found");
        }
    }

    private static InputStream limited(InputStream source, long length) {
        return new FilterInputStream(source) {
            long remaining = length;
            @Override public int read() throws IOException {
                if (remaining <= 0) return -1;
                int result = super.read();
                if (result >= 0) remaining--;
                return result;
            }
            @Override public int read(byte[] b, int offset, int len) throws IOException {
                if (len == 0) return 0;
                if (remaining <= 0) return -1;
                int n = super.read(b, offset, (int)Math.min(len, remaining));
                if (n > 0) remaining -= n;
                return n;
            }
            @Override public int available() throws IOException { return (int)Math.min(remaining, super.available()); }
        };
    }

    void exportBackup(String data) {
        pendingBackup=data;
        Intent intent=new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE,"tetrattack-recovery.json");
        startActivityForResult(intent,EXPORT_BACKUP);
    }

    @Override protected void onActivityResult(int requestCode,int resultCode,Intent data) {
        super.onActivityResult(requestCode,resultCode,data);
        if (requestCode!=EXPORT_BACKUP) return;
        String backup=pendingBackup;pendingBackup=null;
        if (resultCode!=RESULT_OK||data==null||data.getData()==null||backup==null) return;
        try (java.io.OutputStream out=getContentResolver().openOutputStream(data.getData())) {
            if (out==null) throw new IOException("Cannot open backup destination");
            out.write(backup.getBytes(StandardCharsets.UTF_8));
            Toast.makeText(this,"Tetrattack backup saved",Toast.LENGTH_SHORT).show();
        } catch (Exception error) {
            Toast.makeText(this,"Could not save backup. Use Copy backup.",Toast.LENGTH_LONG).show();
        }
    }

    private void enterFullscreen() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                controller.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }
    @Override public void onWindowFocusChanged(boolean hasFocus) { super.onWindowFocusChanged(hasFocus); if (hasFocus) enterFullscreen(); }
    @Override protected void onPause() {
        if (web != null) {
            web.evaluateJavascript("window.TetraMusic?.setHidden(true);window.ArcSound?.stopAll()", null);
            web.onPause(); web.pauseTimers();
        }
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume(); enterFullscreen();
        if (web != null) {
            web.resumeTimers();web.onResume();
            web.evaluateJavascript("window.TetraMusic?.setHidden(false)", null);
        }
    }
    @Override public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("window.TetraAndroidBack ? window.TetraAndroidBack() : false", result -> {
            if (!"true".equals(result)) finish();
        });
    }
    @Override protected void onDestroy() {
        if (web != null) { web.removeJavascriptInterface("TetrattackNative");web.destroy();web=null; }
        super.onDestroy();
    }
}
