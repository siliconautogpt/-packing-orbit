package com.packingorbit.app;

import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends BridgeActivity {

    // Final Play Store build me yahan cloud URL set karein; empty = local phone server
    private static final String DEFAULT_SERVER_URL = "";

    private String getSavedServerUrl() {
        SharedPreferences p = getSharedPreferences("packing_orbit_prefs", Context.MODE_PRIVATE);
        String saved = p.getString("server_url", "");
        return saved != null && !saved.trim().isEmpty() ? saved.trim() : DEFAULT_SERVER_URL;
    }

    private void saveServerUrl(String url) {
        getSharedPreferences("packing_orbit_prefs", Context.MODE_PRIVATE)
            .edit().putString("server_url", url == null ? "" : url.trim()).apply();
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getBridge().getWebView().addJavascriptInterface(new WhatsAppBridge(), "PackingOrbitNative");
        String serverUrl = getSavedServerUrl();
        if (!serverUrl.isEmpty()) {
            // Cloud app — UI/API dono hosted server se; code update ke liye APK rebuild nahi
            getBridge().getWebView().loadUrl(serverUrl);
        } else {
            // Local phone server (Termux)
            if (!startServerViaTermuxRunCommand()) {
                startServerViaTermux();
            }
        }
    }

    private void reloadApp() {
        runOnUiThread(() -> {
            String u = getSavedServerUrl();
            WebView wv = getBridge().getWebView();
            wv.loadUrl(u.isEmpty() ? getBridge().getLocalUrl() : u);
        });
    }

    /**
     * Termux:Tasker ke bina direct Termux RUN_COMMAND se server start karta hai.
     * Termux settings me "Allow External Apps" ek dafa ON hona zaroori hai.
     */
    private boolean startServerViaTermuxRunCommand() {
        try {
            String shell = "/data/data/com.termux/files/usr/bin/bash";
            String cmd = "cd '/sdcard/Download/Project/Packing Orbit' && "
                    + "(pgrep -f 'node server/index.js' >/dev/null 2>&1 || "
                    + "nohup node server/index.js > '/sdcard/Download/packing_orbit_server.log' 2>&1 &)";
            Intent intent = new Intent();
            intent.setAction("com.termux.RUN_COMMAND");
            intent.setClassName("com.termux", "com.termux.app.RunCommandService");
            intent.putExtra("com.termux.RUN_COMMAND_PATH", shell);
            intent.putExtra("com.termux.RUN_COMMAND_ARGUMENTS", new String[] { "-c", cmd });
            intent.putExtra("com.termux.RUN_COMMAND_WORKDIR", "/sdcard/Download/Project/Packing Orbit");
            intent.putExtra("com.termux.RUN_COMMAND_BACKGROUND", true);
            startService(intent);
            Log.i("PackingOrbit", "Termux RUN_COMMAND sent for server auto-start");
            return true;
        } catch (Exception e) {
            Log.w("PackingOrbit", "Termux RUN_COMMAND skipped: " + e.getMessage());
            return false;
        }
    }

    /**
     * App khulte hi Termux:Tasker plugin ko fire karta hai — server automatically start
     * ho jata hai, user ko baar baar "server start kijiye" bolne ki zarurat nahi.
     * One-time setup: Termux:Tasker install + RUN_COMMAND permission + script ~/.termux/tasker/ me.
     */
    private void startServerViaTermux() {
        try {
            android.os.Bundle bundle = new android.os.Bundle();
            bundle.putString("com.termux.tasker.extra.EXECUTABLE", "packing_orbit_start_server.sh");
            bundle.putString("com.termux.execute.arguments", "");
            bundle.putInt("com.termux.tasker.extra.VERSION_CODE", 1);
            bundle.putString("com.termux.tasker.extra.WORKDIR", "/sdcard/Download/Project/Packing Orbit");
            bundle.putBoolean("com.termux.tasker.extra.TERMINAL", false);
            bundle.putBoolean("com.termux.tasker.extra.WAIT_FOR_RESULT", false);

            Intent intent = new Intent("com.twofortyfouram.locale.intent.action.FIRE_SETTING");
            intent.setClassName("com.termux.tasker", "com.termux.tasker.FireReceiver");
            intent.putExtras(bundle);
            intent.putExtra("com.twofortyfouram.locale.intent.extra.BUNDLE", bundle);
            intent.putExtra("com.termux.tasker.extra.EXECUTABLE", "packing_orbit_start_server.sh");
            intent.putExtra("com.termux.tasker.extra.WORKDIR", "/sdcard/Download/Project/Packing Orbit");
            sendBroadcast(intent);
        } catch (Exception e) {
            Log.w("PackingOrbit", "Termux auto-start skipped: " + e.getMessage());
        }
    }

    public class WhatsAppBridge {
        /** Cloud server URL set karna (empty = local phone server) */
        @JavascriptInterface
        public void setServerUrl(String url) {
            saveServerUrl(url);
            reloadApp();
        }

        @JavascriptInterface
        public String getServerUrl() {
            return getSavedServerUrl();
        }

        /** JS se server auto-start dobara trigger karna (Retry button) */
        @JavascriptInterface
        public boolean startServer() {
            if (startServerViaTermuxRunCommand()) return true;
            startServerViaTermux();
            return false;
        }

        /** Termux Settings kholein taaki user "Allow External Apps" ON kar sake */
        @JavascriptInterface
        public void openTermux() {
            try {
                Intent settings = new Intent();
                settings.setClassName("com.termux", "com.termux.app.activities.SettingsActivity");
                settings.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(settings);
                return;
            } catch (Exception e) {
                Log.w("PackingOrbit", "Termux settings open failed, trying launcher: " + e.getMessage());
            }
            try {
                Intent launch = getPackageManager().getLaunchIntentForPackage("com.termux");
                if (launch != null) {
                    launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(launch);
                }
            } catch (Exception e) {
                Log.w("PackingOrbit", "Termux open failed: " + e.getMessage());
            }
        }

        /** Save PDF to Downloads (banking-style) — APK me native download */
        @JavascriptInterface
        public String savePdfToDownloads(String base64, String name) {
            try {
                String clean = base64 != null && base64.contains(",") ? base64.substring(base64.indexOf(",") + 1) : base64;
                byte[] bytes = Base64.decode(clean, Base64.DEFAULT);
                String fileName = (name == null || name.trim().isEmpty()) ? "statement.pdf" : name.trim();
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, fileName);
                    values.put(MediaStore.Downloads.MIME_TYPE, "application/pdf");
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                    Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri != null) {
                        OutputStream os = getContentResolver().openOutputStream(uri);
                        if (os != null) { os.write(bytes); os.flush(); os.close(); }
                        return uri.toString();
                    }
                } else {
                    File dir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
                    if (!dir.exists()) dir.mkdirs();
                    File file = new File(dir, fileName);
                    FileOutputStream out = new FileOutputStream(file);
                    out.write(bytes); out.flush(); out.close();
                    return file.getAbsolutePath();
                }
            } catch (Exception e) {
                Log.w("PackingOrbit", "PDF save failed: " + e.getMessage());
            }
            return "";
        }

        /**
         * Save the base64 badge PNG and open WhatsApp with the exact customer chat (jid)
         * and the image attached — no contact search, no wrong-recipient risk.
         */
        @JavascriptInterface
        public boolean shareImageToWhatsApp(String base64, String phone, String text) {
            try {
                String clean = base64 != null && base64.contains(",")
                        ? base64.substring(base64.indexOf(",") + 1)
                        : base64;
                byte[] bytes = Base64.decode(clean, Base64.DEFAULT);

                File dir = new File(getCacheDir(), "inward-badges");
                if (!dir.exists()) {
                    dir.mkdirs();
                }
                File file = new File(dir, "inward-" + System.currentTimeMillis() + ".png");
                FileOutputStream out = new FileOutputStream(file);
                out.write(bytes);
                out.flush();
                out.close();

                Uri uri = FileProvider.getUriForFile(
                        MainActivity.this,
                        getPackageName() + ".fileprovider",
                        file
                );

                String digits = phone == null ? "" : phone.replaceAll("[^0-9]", "");
                if (digits.length() == 10) {
                    digits = "91" + digits;
                }
                final String jid = digits + "@s.whatsapp.net";

                final Intent intent = new Intent(Intent.ACTION_SEND);
                intent.setType("image/png");
                intent.putExtra(Intent.EXTRA_STREAM, uri);
                intent.putExtra(Intent.EXTRA_TEXT, text == null ? "" : text);
                intent.putExtra("jid", jid);
                intent.setPackage("com.whatsapp");
                intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        try {
                            startActivity(intent);
                        } catch (Exception e) {
                            // WhatsApp not installed — ignore
                        }
                    }
                });
                return true;
            } catch (Exception e) {
                return false;
            }
        }
    }
}
