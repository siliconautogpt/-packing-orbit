package com.packingorbit.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.util.Log;
import android.webkit.JavascriptInterface;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getBridge().getWebView().addJavascriptInterface(new WhatsAppBridge(), "PackingOrbitNative");
        startServerViaTermux();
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
