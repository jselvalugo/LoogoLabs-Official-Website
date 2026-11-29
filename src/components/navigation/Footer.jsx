import React from 'react';
import { BOOKING_URL } from '../../lib/booking';
import { trackSchedule } from '../../lib/metaEvents';
import { SITE, pathForPage, routeMeta } from '../../lib/seo';
import { useHref, useLang } from '../../lib/i18n';
import NewsletterSignup from '../funnel/NewsletterSignup';
import { FacebookLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react';

// Spanish display labels. The English label stays the lookup key.
const LABELS_ES = {
  'Mission': 'Misión',
  'Company': 'Empresa',
  'Who we serve': 'A quién servimos',
  'About': 'Nosotros',
  'AI Voice': 'Voz con IA',
  'Book a Call': 'Agenda una llamada',
  'Industry LoogoBlog': 'LoogoBlog de la industria',
  'Central Florida': 'Centro de Florida',
  'Quizzes': 'Cuestionarios',
  'Free Tools': 'Herramientas gratis',
  'Privacy Policy': 'Política de privacidad',
  'Terms of Service': 'Términos del servicio',
  'Accessibility': 'Accesibilidad',
  'Cookie Preferences': 'Preferencias de cookies',
};

const pageMap = {
  'Mission': 'Mission',
  'Company': 'Company',
  'Who we serve': 'Company',
  'About': 'About',
  'AI Voice': 'AIVoice',
  'Industry LoogoBlog': 'LoogoNews',
  'Central Florida': 'GrowCFL',
  'Quizzes': 'Quizzes',
  'Free Tools': 'Tools',
  'Privacy Policy': 'Privacy',
  'Terms of Service': 'Terms',
  'Accessibility': 'Accessibility',
  // Loogo Labs LLC's own iPhone app (English-only page, brand name in both languages).
  'Prompter for Creators': 'Prompter',
};

const externalLinks = {
  'Distillr': 'https://www.distillrsoftware.com',
  'Book a Call': BOOKING_URL,
  'Facebook': 'https://www.facebook.com/loogolabs',
  'Instagram': 'https://www.instagram.com/loogolabs.fl',
  'LinkedIn': 'https://www.linkedin.com/company/loogolabs/',
};

// These mirror SITE.sameAs in lib/seo.js. Keep the two lists in step: a sameAs
// entry corroborated by a visible rel="me" link is a stronger entity signal
// than the schema claim on its own.
const PROFILE_LINKS = new Set(['Facebook', 'Instagram', 'LinkedIn']);
const SOCIAL_ICONS = { Facebook: FacebookLogo, Instagram: InstagramLogo, LinkedIn: LinkedinLogo };

function Footer({ columns = [], note, wordmark = 'Loogo Labs', strap, copyright = `© ${new Date().getFullYear()} Loogo Labs`, style, onNavigate, onAdmin }) {
  const es = useLang() === 'es';
  const toHref = useHref();
  const label = (l) => (es && LABELS_ES[l]) || l;
  if (strap === undefined) strap = es ? 'Marketing que planeamos y construimos' : 'Marketing we plan and build';
  const go = (e, target) => { e.preventDefault(); onNavigate && onNavigate(target); window.scrollTo(0, 0); };
  return (
    <footer className="ll-footer" style={style}>
      <div className="ll-footer__inner">
        <NewsletterSignup variant="footer" source="footer" />
        <div className="ll-footer__top">
          <div className="ll-footer__brand">
            <a href={toHref('/')} className="ll-footer__wordmark" onClick={e => go(e, 'Home')}>
              <img src="/logo-horizontal-cream.svg" alt="Loogo Labs" width="172" height="44" />
            </a>
            {note ? <p className="ll-footer__note">{note}</p> : null}
            <div className="ll-footer__social">
              {[...PROFILE_LINKS].map((l) => {
                const Icon = SOCIAL_ICONS[l];
                return <a key={l} href={externalLinks[l]} target="_blank" rel="noopener noreferrer me" aria-label={l}><Icon size={18} weight="light" /></a>;
              })}
            </div>
            <address className="ll-footer__address">
              {SITE.address.recipient}<span className="ll-footer__sep">, </span><br />
              {SITE.address.streetAddress}<span className="ll-footer__sep">, </span><br />
              {SITE.address.addressLocality}, {SITE.address.addressRegion} {SITE.address.postalCode}<br />
              <span className="ll-footer__country">{SITE.address.countryName}</span><br />
              <a href={`tel:${SITE.tel}`} className="ll-footer__phone">{SITE.phone}</a>
            </address>
          </div>
          {columns.map(col => (
            <nav key={col.title} aria-label={col.title}
              className={`ll-footer__col${col.links.every((l) => PROFILE_LINKS.has(l)) ? ' ll-footer__col--social' : ''}${col.links.includes('Privacy Policy') ? ' ll-footer__col--legal' : ''}`}>
              <span className="ll-eyebrow" style={{ color: 'var(--ink-400)' }}>{col.title}</span>
              {col.links.map(l => {
                const external = externalLinks[l];
                const target = pageMap[l];
                if (l === 'Cookie Preferences')
                  return <button key={l} type="button" className="ll-footer__link"
                    onClick={() => window.openCookiePreferences && window.openCookiePreferences()}>{label(l)}</button>;
                if (external)
                  return <a key={l} href={external} target="_blank" className="ll-footer__link"
                    onClick={l === 'Book a Call' ? () => trackSchedule() : undefined}
                    rel={PROFILE_LINKS.has(l) ? 'noopener noreferrer me' : 'noopener noreferrer'}>
                    {label(l)}<span aria-hidden="true" className="ll-footer__ext">↗</span>
                  </a>;
                // Real anchors, not buttons: the footer is the site-wide internal
                // link graph, and a crawler cannot follow an onClick handler.
                if (target && routeMeta(target))
                  return <a key={l} href={toHref(pathForPage(target))} className="ll-footer__link"
                    onClick={e => go(e, target)}>{label(l)}</a>;
                return <span key={l} className="ll-footer__link ll-footer__link--muted">{label(l)}</span>;
              })}
            </nav>
          ))}
        </div>
        <div className="ll-footer__bottom">
          <div className="ll-footer__meta">
            <span>{copyright}</span>
            <span className="ll-footer__strap">{strap}</span>
          </div>
          <span className="ll-footer__license">
            {es ? 'Los artículos de LoogoBlog de la industria se pueden republicar gratis bajo' : 'Industry LoogoBlog posts are free to republish under'}{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank"
              rel="noopener noreferrer license">CC BY 4.0</a>
            {' '}{es ? 'dando crédito a Loogo Labs.' : 'with credit to Loogo Labs.'}
          </span>
          {onAdmin && (
            <button type="button" onClick={onAdmin} className="ll-footer__admin">Admin</button>
          )}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
