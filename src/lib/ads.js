// Google AdSense for loogolabs.com (publisher pub-7632521958169760, see public/ads.txt).
//
// The AdSense script loads only on the production domain, so previews and
// localhost never request ads. Visitors who have not accepted marketing cookies
// in the cookie banner get non-personalized ads.
//
// AD UNITS: create a "Display ad" unit in AdSense (Ads → By ad unit) for each
// key below and paste its data-ad-slot number here. A blank slot renders nothing.
// If Auto ads is switched on for loogolabs.com in AdSense, Google also places
// ads on its own wherever the script is loaded.
import { hasConsent } from './cookieConsent';

export const ADSENSE_CLIENT = 'ca-pub-7632521958169760';

export const AD_SLOTS = {
  marketplaceTop: '', // under the "how it works" strip, above the categories
  marketplaceFeed: '', // inside the product grid, after the 8th product
  marketplaceBottom: '', // above the "Every product is built by Loogo Labs" band
};

const PROD_HOSTS = ['loogolabs.com', 'www.loogolabs.com'];
export const adsAllowed = () => typeof window !== 'undefined' && PROD_HOSTS.includes(window.location.hostname);

let loaded = false;
export function loadAdSense() {
  if (loaded || !adsAllowed()) return;
  loaded = true;
  window.adsbygoogle = window.adsbygoogle || [];
  window.adsbygoogle.requestNonPersonalizedAds = hasConsent('marketing') ? 0 : 1;
  if (document.querySelector('script[src*="pagead2.googlesyndication.com"]')) return;
  const s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  document.head.appendChild(s);
}
