import { Capacitor } from '@capacitor/core';

/**
 * Returns the backend API base URL for web, local dev, and Capacitor native apps.
 */
export function getApiBase() {
  if (typeof window === 'undefined') return '';
  if (Capacitor.isNativePlatform() || window.Capacitor?.isNative) {
    return 'https://apna-college-bihar-6.onrender.com';
  }
  if (window.location.hostname === 'localhost' && window.location.port !== '5000') {
    return 'http://localhost:5000';
  }
  return '';
}
