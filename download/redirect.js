(() => {
  'use strict';
  // Set Android availability to true only after the public Play listing is live.
  const stores = {
    ios: 'https://apps.apple.com/app/id6817493922',
    android: 'https://play.google.com/store/apps/details?id=com.cliczo.app',
    androidAvailable: false,
  };
  const androidLink = document.getElementById('android-store');
  const androidLabel = document.getElementById('android-label');
  if (stores.androidAvailable && androidLink && androidLabel) {
    androidLink.href = stores.android;
    androidLink.classList.remove('unavailable');
    androidLink.classList.add('available');
    androidLink.removeAttribute('aria-describedby');
    androidLabel.textContent = 'Get it on';
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('manual') === '1') return;
  const ua = navigator.userAgent || '';
  if (/bot|crawl|spider|facebookexternalhit|preview/i.test(ua)) return;
  const ios = /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) window.location.replace(stores.ios);
  else if (/Android/i.test(ua) && stores.androidAvailable) window.location.replace(stores.android);
  // Desktop, unknown devices and pre-launch Android stay on the store-choice page.
})();
