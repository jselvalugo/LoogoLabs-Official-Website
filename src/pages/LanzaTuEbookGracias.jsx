import React from 'react';
import { Check, CalendarPlus, EnvelopeSimple, WhatsappLogo, Crown, Phone } from '@phosphor-icons/react';
import { canTrack, pixelTrack, isLiveHost } from '../lib/metaEvents';
import { gaPurchase } from '../lib/attribution';
import { hasConsent } from '../lib/cookieConsent';
import { useHref } from '../lib/i18n';
import { PLANS, SCHEDULE, CONTACT_EMAIL, CALENDAR_URL } from '../lib/lanzaTuEbook';
import '../styles/pages/lanza-tu-ebook.css';

// /lanza-tu-ebook/gracias: where Stripe sends buyers after paying for
// "Lanza Tu Ebook con IA". Fires one Purchase (pixel + Conversions API) per
// checkout session; the session ID is the event ID, so a reload or a second
// tab is counted once by Meta.

function readParams() {
  if (typeof window === 'undefined') return { plan: 'fundador', sessionId: '' };
  const q = new URLSearchParams(window.location.search);
  const plan = PLANS[q.get('plan')] ? q.get('plan') : 'fundador';
  const sessionId = (q.get('session_id') || '').slice(0, 90);
  return { plan, sessionId };
}

// GA4 (through Tag Manager) and Meta are tracked separately: GA4 follows Tag
// Manager's analytics consent setting, Meta needs marketing consent. Each is
// sent once per checkout session, remembered in localStorage.
function once(key) {
  try { if (window.localStorage.getItem(key)) return false; window.localStorage.setItem(key, '1'); } catch { /* still send once */ }
  return true;
}

function trackPurchase(plan, sessionId) {
  if (!sessionId || !sessionId.startsWith('cs_') || !isLiveHost()) return;
  const price = PLANS[plan].price;
  if (once(`le_ga_purchase_${sessionId}`)) gaPurchase(plan, price, sessionId);
  if (!canTrack() || !once(`le_purchase_${sessionId}`)) return;
  const eventId = `purchase-${sessionId}`;
  const params = { content_name: `lanza_tu_ebook_${plan}`, content_ids: [`lanza_tu_ebook_${plan}`], content_type: 'product', value: price, currency: 'USD', num_items: 1 };
  pixelTrack('Purchase', params, eventId);
  try {
    fetch('/.netlify/functions/meta-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ event_name: 'Purchase', event_id: eventId, event_source_url: window.location.href, custom_data: params }),
    }).catch(() => {});
  } catch { /* never break the page */ }
}

export default function LanzaTuEbookGracias() {
  const toHref = useHref();
  // Read the query string after mount: the page is pre-rendered without it, and
  // reading it during render would break hydration for VIP buyers.
  const [{ plan, sessionId }, setParams] = React.useState({ plan: 'fundador', sessionId: '' });
  const vip = plan === 'vip';

  React.useEffect(() => { setParams(readParams()); }, []);
  React.useEffect(() => {
    trackPurchase(plan, sessionId);
    // A buyer who only accepts marketing cookies here still gets counted once.
    if (!sessionId || hasConsent('marketing')) return undefined;
    const t = window.setInterval(() => { if (hasConsent('marketing')) { window.clearInterval(t); trackPurchase(plan, sessionId); } }, 1500);
    return () => window.clearInterval(t);
  }, [plan, sessionId]);

  const steps = [
    [EnvelopeSimple, 'Revisa tu correo', 'Stripe te envió tu recibo. En las próximas 24 horas te llega un correo de bienvenida con todo lo que necesitas.'],
    [WhatsappLogo, 'Te añadimos al grupo de WhatsApp', 'Usamos el teléfono que pusiste al pagar. Si no te llega la invitación en 24 horas, escríbenos.'],
    [CalendarPlus, 'Aparta la fecha', `La primera clase es el martes 12 de enero de 2027. Son ${SCHEDULE}, por Google Meet.`],
  ];
  if (vip) steps.push([Crown, 'Agenda tus sesiones 1:1', 'Te escribo personalmente para agendar tus 3 sesiones privadas y empezar con tu portada.']);

  return (
    <main className="le" lang="es">
      <header className="le-nav">
        <a href={toHref('/lanza-tu-ebook')} aria-label="Lanza Tu Ebook con IA"><img src="/logo-horizontal-cream.svg" alt="Loogo Labs" className="le-nav__logo" /></a>
      </header>

      <section className="le-hero le-thanks">
        <div className="le-hero__copy">
          <span className="le-done__icon"><Check size={30} weight="bold" aria-hidden="true" /></span>
          <p className="le-pill">Plan {PLANS[plan].name} · Grupo enero 2027</p>
          <h1>¡Estás <em>inscrito!</em></h1>
          <p className="le-lede">Bienvenido a Lanza Tu Ebook con IA. En 4 semanas vas a crear tu primer producto digital, paso a paso y en vivo. Estos son tus próximos pasos.</p>
          <a className="le-btn le-btn--inline" href={CALENDAR_URL} target="_blank" rel="noopener noreferrer"><CalendarPlus size={20} weight="bold" aria-hidden="true" /> Añadir la clase 1 a mi calendario</a>
        </div>
      </section>

      <section className="le-section" aria-labelledby="le-next">
        <p className="le-kicker">Próximos pasos</p>
        <h2 id="le-next">Lo que pasa ahora</h2>
        <ol className="le-simple le-steps">
          {steps.map(([Icon, t, d], i) => (
            <li key={t}>
              <span className="le-simple__icon"><Icon size={30} weight="bold" aria-hidden="true" /></span>
              <span className="le-simple__n">Paso {i + 1}</span>
              <strong>{t}</strong>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <p className="le-note">Mientras tanto, piensa en esto: ¿qué te preguntan siempre tus amigos y familia? Ahí suele estar tu primer ebook.</p>
      </section>

      <footer className="le-footer">
        <p className="le-disclaimer">¿Preguntas o necesitas ayuda con tu pago? Escríbenos a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Programa educativo: Loogo Labs LLC no garantiza ventas ni ingresos.</p>
        <div className="le-footer__links">
          <span>© {new Date().getFullYear()} Loogo Labs LLC</span>
          <a href="tel:+14077489150"><Phone size={14} weight="bold" aria-hidden="true" /> (407) 748-9150</a>
          <a href={toHref('/privacy')}>Privacidad</a>
          <a href={toHref('/terms')}>Términos</a>
        </div>
      </footer>
    </main>
  );
}
