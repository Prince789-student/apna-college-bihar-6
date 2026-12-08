import { Capacitor } from '@capacitor/core';
import { AdMob } from '@capacitor-community/admob';

const REWARDED_INTERSTITIAL_AD_ID = 'ca-app-pub-4005389118070865/2069119238';

/**
 * Show Rewarded Interstitial Ad on native Android before proceeding with Notes/PYQ download/view.
 * Always executes `onProceed()` even if ad fails to load or is closed.
 */
export async function showRewardedInterstitialOnAction(onProceed) {
  if (!Capacitor.isNativePlatform()) {
    onProceed?.();
    return;
  }
  try {
    await AdMob.prepareRewardInterstitialAd({
      adId: REWARDED_INTERSTITIAL_AD_ID,
      isTesting: false,
    });
    await AdMob.showRewardInterstitialAd();
  } catch {
    // Non-blocking: proceed with download/view even if ad is unavailable
  } finally {
    onProceed?.();
  }
}
