package com.akanfields.tetrattack;

import android.content.Context;
import android.content.ClipboardManager;
import android.content.ClipData;
import android.util.AtomicFile;
import android.webkit.JavascriptInterface;
import org.json.JSONObject;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;

/** Atomic, revision-checked private storage. No account or network is needed. */
public final class SaveBridge {
    private final AtomicFile file;
    private final File base;
    private final MainActivity activity;
    SaveBridge(MainActivity context) {
        activity=context;
        base = new File(context.getFilesDir(), "tetrattack-save.json");
        file = new AtomicFile(base);
    }

    private JSONObject read() throws Exception {
        try {
            byte[] bytes = file.readFully();
            if (bytes.length > 512_000) throw new IllegalStateException("Save exceeds limit");
            JSONObject data = new JSONObject(new String(bytes, StandardCharsets.UTF_8));
            if (data.getLong("revision") < 1 || !(data.get("profile") instanceof JSONObject)) {
                throw new IllegalStateException("Invalid saved profile");
            }
            return data;
        } catch (FileNotFoundException e) {
            if (base.exists() || new File(base.getPath() + ".bak").exists()) throw e;
            return new JSONObject().put("revision", 0).put("profile", JSONObject.NULL);
        }
    }

    private String response(int status, JSONObject data) throws Exception {
        return new JSONObject().put("status", status)
                .put("revision", data.getLong("revision")).put("profile", data.get("profile")).toString();
    }

    @JavascriptInterface
    public void copyBackup(String data) {
        if (data == null || data.length() > 60000) return;
        activity.runOnUiThread(() -> {
            ClipboardManager clipboard = (ClipboardManager)activity.getSystemService(Context.CLIPBOARD_SERVICE);
            if (clipboard != null) clipboard.setPrimaryClip(ClipData.newPlainText("Tetrattack recovery", data));
        });
    }

    @JavascriptInterface
    public void exportBackup(String data) {
        if (data == null || data.length() > 60000) return;
        activity.runOnUiThread(() -> activity.exportBackup(data));
    }

    @JavascriptInterface
    public synchronized String request(String method, String payload) {
        try {
            JSONObject current = read();
            if ("GET".equals(method)) return response(200, current);
            if (!"POST".equals(method) && !"PUT".equals(method)) return "{\"status\":405}";
            if (payload == null || payload.length() > 512_000) return "{\"status\":400}";
            JSONObject request = new JSONObject(payload);
            JSONObject profile = request.getJSONObject("profile");
            long revision = current.getLong("revision");
            if (profile.toString().equals(current.optString("profile"))) return response(200, current);
            if (request.getLong("revision") != revision) return response(409, current);
            if (revision >= 9007199254740990L) return "{\"status\":409}";
            JSONObject next = new JSONObject().put("profile", profile).put("revision", revision + 1);
            FileOutputStream out = null;
            try {
                out = file.startWrite();
                out.write(next.toString().getBytes(StandardCharsets.UTF_8));
                file.finishWrite(out);
            } catch (Exception error) {
                if (out != null) file.failWrite(out);
                throw error;
            }
            return response(200, next);
        } catch (Exception error) {
            // Never replace an unreadable or unconfirmed save with fresh data.
            return "{\"status\":500}";
        }
    }
}
