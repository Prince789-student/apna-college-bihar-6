package com.apnacollegebihar.online;

import android.os.Build;
import android.os.Bundle;
import android.Manifest;
import android.view.View;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.appopen.AppOpenAd;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Register all Capacitor plugins
        registerPlugin(AppBlockerPlugin.class);
        registerPlugin(DailyNotificationPlugin.class);
        registerPlugin(AndroidDownloaderPlugin.class);
        super.onCreate(savedInstanceState);

        // Enforce clean safe-area padding for Android 15/16 (API 35/36) edge-to-edge + display cutout
        WindowCompat.setDecorFitsSystemWindows(getWindow(), true);
        View contentView = findViewById(android.R.id.content);
        if (contentView != null) {
            contentView.setBackgroundColor(android.graphics.Color.parseColor("#f8fafc"));
            ViewCompat.setOnApplyWindowInsetsListener(contentView, (v, windowInsets) -> {
                Insets insets = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars() |
                    WindowInsetsCompat.Type.displayCutout() |
                    WindowInsetsCompat.Type.ime()
                );
                v.setPadding(insets.left, insets.top, insets.right, insets.bottom);
                return WindowInsetsCompat.CONSUMED;
            });
        }
        WindowInsetsControllerCompat controller = new WindowInsetsControllerCompat(getWindow(), getWindow().getDecorView());
        controller.setAppearanceLightStatusBars(true);
        controller.setAppearanceLightNavigationBars(true);

        // Request POST_NOTIFICATIONS permission on Android 13+
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 100);
        }

        // Schedule all five daily alarms (if not already scheduled)
        BootReceiver.scheduleAllAlarms(this);

        // Load and show App Open Ad (app open 1)
        loadAndShowAppOpenAd();
    }

    private void loadAndShowAppOpenAd() {
        try {
            AdRequest request = new AdRequest.Builder().build();
            AppOpenAd.load(
                this,
                "ca-app-pub-4005389118070865/4259460462",
                request,
                new AppOpenAd.AppOpenAdLoadCallback() {
                    @Override
                    public void onAdLoaded(AppOpenAd ad) {
                        ad.show(MainActivity.this);
                    }

                    @Override
                    public void onAdFailedToLoad(LoadAdError loadAdError) {
                        // Non-blocking: ignore if ad fails to load
                    }
                }
            );
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onBackPressed() {
        try {
            android.content.SharedPreferences prefs = getSharedPreferences("CapacitorStorage", android.content.Context.MODE_PRIVATE);
            String valActive = prefs.getString("isBlockerActive", "false");
            if ("true".equalsIgnoreCase(valActive.trim())) {
                android.widget.Toast.makeText(this, "Focus Mode is Active! You cannot exit.", android.widget.Toast.LENGTH_SHORT).show();
                return; // Consume the back button event!
            }
        } catch (Exception e) {}
        
        super.onBackPressed();
    }
}
