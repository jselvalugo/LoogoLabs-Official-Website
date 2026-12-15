import React from 'react';
import { ADSENSE_CLIENT, adsAllowed, loadAdSense } from '../../lib/ads';

// One responsive AdSense display unit, labeled "Advertisement". Renders nothing
// until the slot id is filled in (src/lib/ads.js) or off the production domain.
// Keep these away from download and unlock buttons (AdSense placement policy).
function AdSlot({ slot, className = '' }) {
  const [show, setShow] = React.useState(false);
  const pushed = React.useRef(false);
  React.useEffect(() => { setShow(!!slot && adsAllowed()); }, [slot]);
  React.useEffect(() => {
    if (!show || pushed.current) return;
    loadAdSense();
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); pushed.current = true; } catch { /* blocked */ }
  }, [show]);
  if (!show) return null;
  return (
    <aside className={`ms-ad ${className}`} aria-label="Advertisement">
      <span className="ms-ad__label">Advertisement</span>
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={ADSENSE_CLIENT} data-ad-slot={slot}
        data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  );
}

export default AdSlot;
