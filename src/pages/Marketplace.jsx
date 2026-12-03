import React from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '../lib/a11y';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight, Bell, BookOpenText, Brain, Browser, CalendarBlank, CaretDown, ChartLineUp, ChatsCircle, Check, ClipboardText,
  CookingPot, Crosshair, DownloadSimple, EnvelopeSimple, Eye, FileText, FilmSlate, LinkSimple, LockSimple,
  CaretLeft, CaretRight, MagnifyingGlass, Megaphone, Notebook, ShieldCheck, Storefront, PenNib, Printer, RocketLaunch, SlidersHorizontal, Sparkle, Star, Student, Table, X,
} from '@phosphor-icons/react';
import Button from '../components/core/Button';
import { openBooking } from '../lib/booking';
import '../styles/components/newsletter.css';
import {
  CATEGORIES, DEPARTMENTS, DOWNLOADS, DOWNLOAD_CATEGORIES, SKILLS, isPreviewHost, skillDownloadHref,
} from '../lib/marketplace';

const ICONS = {
  Megaphone, ClipboardText, LinkSimple, EnvelopeSimple, RocketLaunch, MagnifyingGlass, Brain, CalendarBlank,
  FilmSlate, PenNib, ChartLineUp, Browser, ChatsCircle, Star, Crosshair, FileText,
  Sparkle, DownloadSimple, BookOpenText, Notebook, Table, Printer, CookingPot, Student,
};
// Digital downloads, shaped like skills so the same card and detail panel show them.
const DL_CAT = Object.fromEntries(DOWNLOAD_CATEGORIES.map((c) => [c.key, c]));
const DL_ITEMS = DOWNLOADS.map((d) => ({
  ...d,
  kind: 'download',
  tier: 'paid',
  catKey: d.category,
  category: DL_CAT[d.category]?.name || 'Digital Downloads',
  icon: DL_CAT[d.category]?.icon || 'DownloadSimple',
  outputs: d.outputs || [],
}));
const EASE = [0.32, 0.72, 0, 1];

// Unlocked lead magnets are remembered in this browser so returning visitors skip the form.
const unlockKey = (slug) => `ll_unlock_${slug}`;
function isUnlocked(slug) {
  try { return window.localStorage.getItem(unlockKey(slug)) === '1'; } catch { return false; }
}
// The email used for an earlier unlock, so the next free skill is one click.
const EMAIL_KEY = 'll_unlock_email';
function rememberedEmail() {
  try { return window.localStorage.getItem(EMAIL_KEY) || ''; } catch { return ''; }
}
function startDownload(slug) {
  const a = document.createElement('a');
  a.href = skillDownloadHref(slug); a.download = `${slug}.zip`;
  document.body.appendChild(a); a.click(); a.remove();
}

// After a free unlock: one click to also join the monthly Letter with the email
// already given. Opt-in only; the unlock itself does not add anyone to the Letter.
const LETTER_KEY = 'll_letter_joined';
function LetterOptIn() {
  const [state, setState] = React.useState('idle');
  React.useEffect(() => {
    try { if (window.localStorage.getItem(LETTER_KEY) === '1') setState('done'); } catch { /* storage blocked */ }
  }, []);
  const email = rememberedEmail();
  if (!email) return null;
  async function join() {
    setState('sending');
    try {
      const res = await fetch('/.netlify/functions/email-subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, tag: 'newsletter' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      try { window.localStorage.setItem(LETTER_KEY, '1'); } catch { /* storage blocked */ }
      setState('done');
    } catch { setState('error'); }
  }
  if (state === 'done') return <p className="mk-letter"><Check size={14} weight="bold" aria-hidden="true" />You’re on the monthly Loogo Labs Letter.</p>;
  return (
    <p className="mk-letter">
      Want one email a month on what’s working in marketing?
      <button type="button" onClick={join} disabled={state === 'sending'}>{state === 'sending' ? 'Adding…' : 'Send me the Letter'}</button>
      {state === 'error' ? <span role="alert">That didn’t go through. Try again.</span> : null}
    </p>
  );
}

// Email form shared by lead magnets ("unlock") and coming-soon skills ("waitlist").
// Posts to the existing newsletter sign-up, tagged so each list can be emailed later.
function EmailForm({ skill, mode, doneText, label }) {
  const magnet = mode === 'unlock';
  const [email, setEmail] = React.useState('');
  const [hp, setHp] = React.useState('');
  const [state, setState] = React.useState('idle');
  const [unlocked, setUnlocked] = React.useState(false);
  React.useEffect(() => {
    if (magnet) setUnlocked(isUnlocked(skill.slug));
    const saved = rememberedEmail();
    if (saved) setEmail(saved);
  }, [magnet, skill.slug]);

  async function submit(e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setState('invalid'); return; }
    setState('sending');
    try {
      const res = await fetch('/.netlify/functions/email-subscribe', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), tag: magnet ? skill.slug : `waitlist-${skill.slug}`, website: hp }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('done');
      if (magnet) {
        try {
          window.localStorage.setItem(unlockKey(skill.slug), '1');
          window.localStorage.setItem(EMAIL_KEY, email.trim());
        } catch { /* storage blocked */ }
        setUnlocked(true);
        startDownload(skill.slug);
      }
    } catch { setState('error'); }
  }

  if (magnet && unlocked) {
    return (
      <div className="mk-gate mk-gate--done">
        <p className="mk-gate__msg"><Check size={15} weight="bold" aria-hidden="true" />Unlocked. Your download should start on its own.</p>
        <a className="ll-btn ll-btn--primary ll-btn--md" href={skillDownloadHref(skill.slug)} download>
          Download skill (.zip)<span aria-hidden="true" className="ll-btn__arrow"><DownloadSimple size={15} weight="bold" /></span>
        </a>
        <LetterOptIn />
      </div>
    );
  }
  if (!magnet && state === 'done') {
    return (
      <div className="mk-gate mk-gate--done">
        <p className="mk-gate__msg"><Check size={15} weight="bold" aria-hidden="true" />{doneText || `You’re on the list. We’ll email you the day ${skill.name} goes live, with early-bird pricing.`}</p>
      </div>
    );
  }
  return (
    <form className="mk-gate" onSubmit={submit} noValidate>
      <label className="mk-gate__label" htmlFor={`mk-email-${skill.slug}`}>
        {label || (magnet ? 'Enter your email to unlock the free download' : 'Get notified when it unlocks')}
      </label>
      <div className="mk-gate__row">
        <input id={`mk-email-${skill.slug}`} className="mk-gate__input" type="email" autoComplete="email" inputMode="email"
          placeholder="you@business.com" value={email} onChange={(e) => { setEmail(e.target.value); if (state !== 'sending') setState('idle'); }} />
        <input className="mk-gate__hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} name="website" />
        <button type="submit" className="ll-btn ll-btn--primary ll-btn--md" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : magnet ? 'Unlock free' : 'Notify me'}
          <span aria-hidden="true" className="ll-btn__arrow">{magnet ? <DownloadSimple size={15} weight="bold" /> : <Bell size={15} weight="bold" />}</span>
        </button>
      </div>
      {state === 'invalid' ? <p className="mk-gate__err" role="alert">Please enter a valid email address.</p> : null}
      {state === 'error' ? <p className="mk-gate__err" role="alert">That didn’t go through. Try again, or email <a href="mailto:david@loogolabs.com">david@loogolabs.com</a>.</p> : null}
      <p className="mk-gate__fine">{magnet ? 'Free. You’ll also get occasional marketing tips from Loogo Labs. Unsubscribe anytime.' : 'One email when it launches, plus early-bird pricing. Unsubscribe anytime.'}</p>
    </form>
  );
}

const focusForm = (slug) => {
  const el = document.getElementById(`mk-email-${slug}`);
  if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus({ preventScroll: true }); }
};

function SkillIcon({ name, size = 22 }) {
  const Icon = ICONS[name] || Megaphone;
  return <Icon size={size} weight="light" aria-hidden="true" />;
}

function TierTag({ skill }) {
  if (skill.leadMagnet) return <span className="mk-tag mk-tag--free">Free · Email unlock</span>;
  if (skill.tier === 'free') return <span className="mk-tag mk-tag--free">Free</span>;
  if (skill.soon) return <span className="mk-tag mk-tag--paid"><LockSimple size={11} weight="bold" aria-hidden="true" />${skill.price} · Soon</span>;
  if (skill.buyUrl) return <span className="mk-tag mk-tag--price">${skill.price}</span>;
  return <span className="mk-tag mk-tag--paid"><LockSimple size={11} weight="bold" aria-hidden="true" />Paid · Soon</span>;
}

function BuyLink({ skill, size = 'sm', className = '', label }) {
  return (
    <a className={`ll-btn ll-btn--primary ll-btn--${size} ${className}`} href={skill.buyUrl}
      onClick={(e) => e.stopPropagation()}>
      {label || `Buy · $${skill.price}`}<span aria-hidden="true" className="ll-btn__arrow"><ArrowRight size={14} weight="bold" /></span>
    </a>
  );
}


function useIsPhone() {
  const [phone, setPhone] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const on = () => setPhone(mq.matches);
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return phone;
}

function Drawer({ skill, onClose }) {
  const panelRef = React.useRef(null);
  useFocusTrap(panelRef, !!skill);
  const reduce = useReducedMotion();
  const phone = useIsPhone();
  // Side panel on desktop; a bottom sheet that slides up on phones.
  const off = reduce ? { opacity: 0 } : phone ? { y: '100%' } : { x: '100%' };
  const on = reduce ? { opacity: 1 } : phone ? { y: 0 } : { x: 0 };
  React.useEffect(() => {
    if (!skill) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [skill, onClose]);

  // Portal to <body>: the page sits inside a transformed motion.div, which would
  // otherwise trap this fixed overlay under the nav and stretch it to page height.
  const [host, setHost] = React.useState(null);
  React.useEffect(() => { setHost(document.body); }, []);
  if (!host) return null;
  return createPortal(
    <AnimatePresence>
      {skill ? (
        <motion.div key="scrim" className="mk-scrim" onClick={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <motion.aside ref={panelRef} className="mk-drawer" role="dialog" aria-modal="true" aria-label={skill.name}
            onClick={(e) => e.stopPropagation()}
            initial={off} animate={on}
            exit={off} transition={{ duration: 0.45, ease: EASE }}>
            <div className="mk-drawer__head">
              <span className="ms-drawer__seller"><img src="/monogram.png" alt="" width="18" height="18" />Sold by Loogo Labs</span>
              <button type="button" className="mk-drawer__close" onClick={onClose} aria-label="Close"><X size={20} /></button>
            </div>
            <Cover item={skill} size="lg" />
            <div className="mk-drawer__meta"><span className="mk-card__cat">{skill.category}</span><TierTag skill={skill} /></div>
            <h2 className="mk-drawer__title">{skill.name}</h2>
            <p className="mk-drawer__desc">{skill.description}</p>

            {skill.leadMagnet ? (
              <EmailForm skill={skill} mode="unlock" />
            ) : skill.soon ? (
              <>
                <p className="mk-drawer__eta"><LockSimple size={13} weight="bold" aria-hidden="true" />Unlocks {skill.eta} · planned price ${skill.price} one-time</p>
                <EmailForm skill={skill} mode="waitlist" />
              </>
            ) : skill.tier === 'free' ? (
              <a className="ll-btn ll-btn--primary ll-btn--md mk-drawer__dl" href={skillDownloadHref(skill.slug)} download>
                Download skill (.zip)<span aria-hidden="true" className="ll-btn__arrow"><DownloadSimple size={15} weight="bold" /></span>
              </a>
            ) : skill.buyUrl ? (
              <BuyLink skill={skill} size="md" className="mk-drawer__dl" label={`Buy now · $${skill.price}`} />
            ) : (
              <Button variant="secondary" onClick={openBooking} iconRight={<ArrowRight size={14} weight="bold" />}>Ask about early access</Button>
            )}
            {skill.buyUrl ? <p className="mk-drawer__fine">One-time payment · instant download, plus the link by email · all sales final · secure checkout by Stripe</p> : null}

            <section className="mk-drawer__sec">
              <h3 className="ll-eyebrow">What you get</h3>
              <ul className="mk-card__outs mk-card__outs--lg">
                {skill.outputs.map((o) => <li key={o}><Check size={14} weight="bold" aria-hidden="true" />{o}</li>)}
              </ul>
            </section>

            {skill.prompt ? (
              <section className="mk-drawer__sec">
                <h3 className="ll-eyebrow">Try asking</h3>
                <p className="mk-drawer__prompt">“{skill.prompt}”</p>
              </section>
            ) : null}

            {skill.inside ? (
              <section className="mk-drawer__sec">
                <h3 className="ll-eyebrow">What's inside</h3>
                <ul className="mk-card__outs mk-card__outs--lg">
                  {skill.inside.map((o) => <li key={o}><Check size={14} weight="bold" aria-hidden="true" />{o}</li>)}
                </ul>
              </section>
            ) : null}

            {skill.buyUrl ? (
              <section className="mk-drawer__sec">
                <h3 className="ll-eyebrow">How you get it</h3>
                <ol className="mk-steps-sm">
                  <li>Pay securely through Stripe. You'll get a receipt by email.</li>
                  <li>You land on a download page right away, and we email you the download link too. It keeps working for 30 days.</li>
                  <li>All sales are final. If the file doesn’t work or never arrives, email david@loogolabs.com and we’ll send it to you.</li>
                  {skill.kind === 'download'
                    ? <li>Open your file on any phone, tablet or computer. It’s yours to keep.</li>
                    : <li>Upload the .zip in Claude under Settings → Capabilities → Skills, or unzip it into <code>~/.claude/skills/</code> for Claude Code.</li>}
                </ol>
              </section>
            ) : null}

            {skill.tier === 'free' ? (
              <>
                <section className="mk-drawer__sec">
                  <h3 className="ll-eyebrow">How to install</h3>
                  <ol className="mk-steps-sm">
                    <li><b>Claude (web & desktop):</b> Settings → Capabilities. Turn on code execution and file creation, then under Skills choose <i>Upload skill</i> and pick the .zip.</li>
                    <li><b>Claude Code:</b> unzip into <code>~/.claude/skills/</code> so you have <code>~/.claude/skills/{skill.slug}/SKILL.md</code>.</li>
                  </ol>
                </section>
                <section className="mk-drawer__sec">
                  <h3 className="ll-eyebrow">Inside SKILL.md</h3>
                  <pre className="mk-source" tabIndex={0} aria-label="SKILL.md source">{skill.leadMagnet && !isUnlocked(skill.slug)
                    ? `${skill.source.split('\n').slice(0, 24).join('\n')}\n\n… unlock with your email to get the full skill.`
                    : skill.source}</pre>
                </section>
              </>
            ) : null}

            <div className="mk-drawer__bar">
              {skill.leadMagnet || skill.soon ? (
                <button type="button" className="ll-btn ll-btn--primary ll-btn--md" onClick={() => focusForm(skill.slug)}>
                  {skill.leadMagnet ? 'Unlock free' : 'Notify me'}<span aria-hidden="true" className="ll-btn__arrow"><ArrowRight size={15} weight="bold" /></span>
                </button>
              ) : skill.tier === 'free' ? (
                <a className="ll-btn ll-btn--primary ll-btn--md" href={skillDownloadHref(skill.slug)} download>
                  Download skill<span aria-hidden="true" className="ll-btn__arrow"><DownloadSimple size={15} weight="bold" /></span>
                </a>
              ) : skill.buyUrl ? (
                <BuyLink skill={skill} size="md" label={`Buy now · $${skill.price}`} />
              ) : (
                <Button variant="primary" onClick={openBooking} iconRight={<ArrowRight size={14} weight="bold" />}>Ask about early access</Button>
              )}
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    host,
  );
}

// ── Storefront ───────────────────────────────────────────────────────────────
// Everything for sale, in one list. Skills and downloads share the same shape.
const ALL = [
  ...SKILLS.map((s) => ({ ...s, kind: 'skill', dept: 'skills', format: 'Claude skill' })),
  ...DL_ITEMS.map((d) => ({ ...d, dept: 'downloads' })),
];
const statusOf = (p) => (p.tier === 'free' ? 'free' : p.soon ? 'soon' : p.buyUrl ? 'buy' : 'soon');
const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
const priceLabel = (p) => (p.tier === 'free' ? 'Free' : money(p.price));

// Cover art: brand palette, picked per product so shelves have rhythm.
const PALETTES = [
  { bg: '#1B2A12', fg: '#F4F0E9', ac: '#D9CDB7' },
  { bg: '#765832', fg: '#FAF8F4', ac: '#E8E3DC' },
  { bg: '#D9CDB7', fg: '#1B2A12', ac: '#765832' },
  { bg: '#2C4120', fg: '#F4F0E9', ac: '#D9CDB7' },
  { bg: '#E8E3DC', fg: '#1B2A12', ac: '#765832' },
  { bg: '#3A5229', fg: '#FAF8F4', ac: '#D9CDB7' },
];
const paletteFor = (key) => {
  let h = 0;
  for (const ch of String(key)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return PALETTES[h % PALETTES.length];
};

function Cover({ item, size = 'md' }) {
  if (item.cover) return <img className={`ms-cover ms-cover--${size} ms-cover--img`} src={item.cover} alt="" loading="lazy" />;
  const pal = paletteFor(item.slug || item.name);
  const st = statusOf(item);
  return (
    <div className={`ms-cover ms-cover--${size}`} style={{ '--cv-bg': pal.bg, '--cv-fg': pal.fg, '--cv-ac': pal.ac }} aria-hidden="true">
      <span className="ms-cover__type">{item.kind === 'skill' ? 'Claude skill' : item.format || 'Download'}</span>
      {st === 'free' ? <span className="ms-cover__badge">Free</span> : st === 'soon' ? <span className="ms-cover__badge ms-cover__badge--soon">Coming soon</span> : <span className="ms-cover__badge ms-cover__badge--buy">Instant download</span>}
      <span className="ms-cover__icon"><SkillIcon name={item.icon} size={size === 'lg' ? 46 : 38} /></span>
    </div>
  );
}

function ProductCard({ item, onOpen }) {
  const st = statusOf(item);
  return (
    <article className={`ms-card ms-card--${st}`}>
      <button type="button" className="ms-card__hit" onClick={() => onOpen(item)} aria-label={`View ${item.name}`} />
      <Cover item={item} />
      <div className="ms-card__body">
        <span className="ms-card__meta">{item.dept === 'skills' ? 'Claude Skill' : 'Download'} · {item.category}</span>
        <h3 className="ms-card__name">{item.name}</h3>
        <p className="ms-card__tag">{item.tagline}</p>
        <span className="ms-card__seller"><img src="/monogram.png" alt="" width="16" height="16" />Sold by Loogo Labs</span>
        <div className="ms-card__buy">
          <div className="ms-card__price">
            <b>{priceLabel(item)}</b>
            <span>{st === 'free' ? 'Email unlock' : st === 'buy' ? 'One-time · instant' : item.eta ? `Unlocks ${item.eta}` : 'Coming soon'}</span>
          </div>
          {st === 'buy' ? (
            <a className="ll-btn ll-btn--primary ll-btn--sm ms-card__cta" href={item.buyUrl}>Buy now</a>
          ) : (
            <button type="button" className={`ll-btn ${st === 'free' ? 'll-btn--primary' : 'll-btn--secondary'} ll-btn--sm ms-card__cta`} onClick={() => onOpen(item)}>
              {st === 'free' ? 'Get it' : 'Notify me'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function Shelf({ id, title, lede, items, onOpen, onSeeAll }) {
  const ref = React.useRef(null);
  const nudge = (dir) => { const el = ref.current; if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' }); };
  if (!items.length) return null;
  return (
    <section className="ms-shelf mk-wrap" aria-labelledby={id}>
      <div className="ms-shelf__head">
        <div>
          <h2 id={id} className="ms-h2">{title}</h2>
          {lede ? <p className="ms-shelf__lede">{lede}</p> : null}
        </div>
        <div className="ms-shelf__nav">
          {onSeeAll ? <button type="button" className="ms-link" onClick={onSeeAll}>See all {items.length}<ArrowRight size={14} weight="bold" aria-hidden="true" /></button> : null}
          <button type="button" className="ms-arrow" onClick={() => nudge(-1)} aria-label={`Scroll ${title} left`}><CaretLeft size={18} /></button>
          <button type="button" className="ms-arrow" onClick={() => nudge(1)} aria-label={`Scroll ${title} right`}><CaretRight size={18} /></button>
        </div>
      </div>
      <div className="ms-shelf__row" ref={ref}>
        {items.map((p) => <ProductCard key={p.slug} item={p} onOpen={onOpen} />)}
      </div>
    </section>
  );
}

const PRICES = [['all', 'Any price'], ['free', 'Free'], ['under10', 'Under $10'], ['10plus', '$10 and up']];
const AVAIL = [['all', 'Everything'], ['now', 'Available now'], ['soon', 'Coming soon']];
const SORTS = [['featured', 'Featured'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['az', 'Name: A to Z']];
const SKILL_CATS = CATEGORIES.filter((c) => c !== 'All' && SKILLS.some((s) => s.category === c));
const DL_CATS = DOWNLOAD_CATEGORIES.map((c) => c.name);

const matchesQuery = (s, q) => {
  if (!q) return true;
  const hay = `${s.name} ${s.tagline} ${s.category} ${s.description} ${s.format || ''}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
};
const numPrice = (p) => (p.tier === 'free' ? 0 : p.price || 0);
function applyFilters(f, skip) {
  return ALL.filter((p) => (skip === 'dept' || f.dept === 'all' || p.dept === f.dept)
    && (skip === 'cat' || f.cat === 'all' || p.category === f.cat)
    && (skip === 'price' || f.price === 'all' || (f.price === 'free' ? p.tier === 'free' : f.price === 'under10' ? p.tier !== 'free' && numPrice(p) < 10 : numPrice(p) >= 10))
    && (skip === 'avail' || f.avail === 'all' || (f.avail === 'soon' ? statusOf(p) === 'soon' : statusOf(p) !== 'soon'))
    && matchesQuery(p, f.q));
}
function sortItems(list, sort) {
  const out = [...list];
  if (sort === 'featured') out.sort((a, b) => (statusOf(a) === 'soon') - (statusOf(b) === 'soon'));
  if (sort === 'low') out.sort((a, b) => numPrice(a) - numPrice(b));
  if (sort === 'high') out.sort((a, b) => numPrice(b) - numPrice(a));
  if (sort === 'az') out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

function FilterGroup({ legend, options, value, onPick, counts, allowEmpty }) {
  return (
    <fieldset className="ms-fgroup">
      <legend>{legend}</legend>
      {options.map(([k, label]) => {
        const n = counts(k);
        return (
          <button key={k} type="button" className={`ms-fopt${value === k ? ' is-on' : ''}`} aria-pressed={value === k}
            disabled={!allowEmpty && n === 0 && value !== k} onClick={() => onPick(k)}>
            <span className="ms-fopt__dot" aria-hidden="true" /><span className="ms-fopt__label">{label}</span><em>{n}</em>
          </button>
        );
      })}
    </fieldset>
  );
}

function FilterPanel({ f, set }) {
  const count = (key, val) => applyFilters({ ...f, [key]: val }).length;
  const cats = f.dept === 'skills' ? SKILL_CATS : f.dept === 'downloads' ? DL_CATS : [...SKILL_CATS, ...DL_CATS];
  return (
    <div className="ms-filters">
      <FilterGroup legend="Category" value={f.cat} onPick={(v) => set({ cat: v })} counts={(k) => count('cat', k)}
        options={[['all', 'All categories'], ...cats.map((c) => [c, c])]} />
      <FilterGroup legend="Price" value={f.price} onPick={(v) => set({ price: v })} counts={(k) => count('price', k)} options={PRICES} />
      <FilterGroup legend="Availability" value={f.avail} onPick={(v) => set({ avail: v })} counts={(k) => count('avail', k)} options={AVAIL} />
    </div>
  );
}

function FilterSheet({ open, onClose, f, set, total, onClear }) {
  const panelRef = React.useRef(null);
  useFocusTrap(panelRef, open);
  const reduce = useReducedMotion();
  React.useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);
  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {open ? (
        <>
          <motion.div key="scrim" className="mk-scrim" onClick={onClose}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
          <motion.div ref={panelRef} key="sheet" className="mk-fsheet" role="dialog" aria-modal="true" aria-label="Filter products"
            initial={reduce ? { opacity: 0 } : { y: '100%' }} animate={reduce ? { opacity: 1 } : { y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: '100%' }} transition={{ duration: 0.4, ease: EASE }}>
            <div className="mk-fsheet__head">
              <h2>Filter products</h2>
              <button type="button" className="mk-drawer__close" onClick={onClose} aria-label="Close"><X size={20} /></button>
            </div>
            <div className="mk-fsheet__body"><FilterPanel f={f} set={set} /></div>
            <div className="mk-fsheet__foot">
              <button type="button" className="mk-fsheet__clear" onClick={onClear}>Clear all</button>
              <button type="button" className="ll-btn ll-btn--primary ll-btn--md" onClick={onClose}>
                {total === 0 ? 'No matches' : `Show ${total} ${total === 1 ? 'product' : 'products'}`}
              </button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
const BLANK = { dept: 'skills', cat: 'all', price: 'all', avail: 'all', q: '', sort: 'featured' };
const DEPT_NAME = { skills: 'Claude Skills Marketplace', downloads: 'Digital Downloads' };

// The doorway: two marketplaces, one choice.
function Doorway({ onPick }) {
  return (
    <section className="mk-wrap ms-door" aria-labelledby="ms-door-title">
      <h1 id="ms-door-title" className="ms-door__title">The Loogo Labs Marketplace</h1>
      <p className="ms-door__lede">Two stores, one place. Pick where you want to shop.</p>
      <div className="ms-door__grid">
        <button type="button" className="ms-doorcard ms-doorcard--skills" onClick={() => onPick('skills')}>
          <span className="ms-doorcard__copy">
            <span className="ms-doorcard__name">Claude Skills Marketplace</span>
            <span className="ms-doorcard__line">Ready-made playbooks that make Claude work like your marketing team.</span>
            <span className="ms-doorcard__meta">{SKILLS.length} skills · {SKILLS.filter((s) => s.tier === 'free').length} free to start</span>
            <span className="ms-doorcard__go">Enter the store<ArrowRight size={16} weight="bold" aria-hidden="true" /></span>
          </span>
          <img className="ms-doorcard__david" src="/character/point.webp" alt="" width="368" height="743" />
        </button>
        <button type="button" className="ms-doorcard ms-doorcard--downloads" onClick={() => onPick('downloads')}>
          <span className="ms-doorcard__copy">
            <span className="ms-doorcard__name">Digital Downloads</span>
            <span className="ms-doorcard__line">eBooks, guides, planners and templates that make everyday life easier.</span>
            <span className="ms-doorcard__meta">{DL_ITEMS.length ? `${DL_ITEMS.length} downloads` : 'First drops coming soon'}</span>
            <span className="ms-doorcard__go">Enter the store<ArrowRight size={16} weight="bold" aria-hidden="true" /></span>
          </span>
          <img className="ms-doorcard__david" src="/character/wave.webp" alt="" loading="lazy" />
        </button>
      </div>
    </section>
  );
}

function Marketplace() {
  const [dept, setDept] = React.useState(null);
  const [f, setF] = React.useState(BLANK);
  const set = React.useCallback((patch) => setF((prev) => ({ ...prev, ...patch })), []);
  const clearAll = () => setF((prev) => ({ ...BLANK, dept: prev.dept, sort: prev.sort }));
  const [sheet, setSheet] = React.useState(false);
  const closeSheet = React.useCallback(() => setSheet(false), []);
  const [open, setOpen] = React.useState(null);
  const close = React.useCallback(() => setOpen(null), []);
  const [checkoutError, setCheckoutError] = React.useState(false);
  const [preview, setPreview] = React.useState(false);

  // Each store has its own address: /marketplace?dept=skills and /marketplace?dept=downloads
  // (deep links for ads: add &cat=ebooks or &cat=Social). Back returns to the doorway.
  const readUrl = React.useCallback(() => {
    const params = new URLSearchParams(window.location.search);
    let d = params.get('dept');
    let cat = 'all';
    const c = params.get('cat');
    if (c && DL_CAT[c]) { d = 'downloads'; cat = DL_CAT[c].name; }
    else if (c && SKILL_CATS.includes(c)) { d = 'skills'; cat = c; }
    if (d !== 'skills' && d !== 'downloads') d = null;
    setDept(d);
    setF({ ...BLANK, dept: d || 'skills', cat });
    return { d, cat };
  }, []);
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCheckoutError(params.has('checkout_error'));
    setPreview(isPreviewHost());
    const { cat } = readUrl();
    if (cat !== 'all') setTimeout(() => scrollToId('ms-browse'), 300);
    const onPop = () => readUrl();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [readUrl]);

  const goDept = (d) => {
    const url = d ? `${window.location.pathname}?dept=${d}` : window.location.pathname;
    window.history.pushState({}, '', url);
    setDept(d);
    setF({ ...BLANK, dept: d || 'skills' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const alerts = (
    <>
      {preview ? <div className="mk-preview"><span className="mk-preview__dot" />Private preview · this page isn’t public yet</div> : null}
      {checkoutError ? (
        <div className="mk-alert" role="alert">
          Checkout couldn't start just now. Please try again in a minute, or email <a href="mailto:david@loogolabs.com">david@loogolabs.com</a> and we'll sort it out.
        </div>
      ) : null}
    </>
  );

  if (!dept) {
    return (
      <main className="mk ms">
        {alerts}
        <Doorway onPick={goDept} />
        <Drawer skill={open} onClose={close} />
      </main>
    );
  }

  const isSkills = dept === 'skills';
  const other = isSkills ? 'downloads' : 'skills';
  const results = sortItems(applyFilters(f), f.sort);
  const active = ['cat', 'price', 'avail'].filter((k) => f[k] !== 'all').length;
  const shop = (patch) => { setF({ ...BLANK, dept, ...patch }); setTimeout(() => scrollToId('ms-browse'), 30); };

  const items = ALL.filter((p) => p.dept === dept);
  const free = items.filter((p) => statusOf(p) === 'free');
  const premium = sortItems(items.filter((p) => p.tier === 'paid'), 'featured');
  const brandBrain = items.find((p) => p.slug === 'brand-brain');
  const pick = items.find((p) => statusOf(p) === 'buy');
  const catTiles = isSkills
    ? SKILL_CATS.map((c) => ({ key: c, name: c, icon: SKILLS.find((s) => s.category === c)?.icon, n: SKILLS.filter((s) => s.category === c).length }))
    : DOWNLOAD_CATEGORIES.map((c) => ({ key: c.key, name: c.name, icon: c.icon, n: DL_ITEMS.filter((d) => d.catKey === c.key).length }));
  const waitlist = (label) => (
    <EmailForm skill={{ slug: 'digital-downloads', name: 'Digital Downloads' }} mode="waitlist" label={label}
      doneText="You’re on the list. We’ll email you when the first downloads go live, with launch pricing." />
  );

  return (
    <main className={`mk ms ms--${dept}`}>
      {alerts}

      {/* Store bar */}
      <div className="ms-storebar">
        <div className="mk-wrap">
          <div className="ms-storebar__top">
            <button type="button" className="ms-back" onClick={() => goDept(null)}><CaretLeft size={15} weight="bold" aria-hidden="true" />Marketplace</button>
            <span className="ms-storebar__name">{DEPT_NAME[dept]}</span>
          </div>
          <form className="ms-search" role="search" onSubmit={(e) => { e.preventDefault(); scrollToId('ms-browse'); }}>
            <label className="ms-search__field" htmlFor="ms-q">
              <MagnifyingGlass size={18} aria-hidden="true" />
              <input id="ms-q" type="search" value={f.q} onChange={(e) => set({ q: e.target.value })}
                placeholder={isSkills ? 'Search Claude skills' : 'Search digital downloads'} autoComplete="off" enterKeyHint="search"
                aria-label={isSkills ? 'Search Claude skills' : 'Search digital downloads'} />
              {f.q ? <button type="button" className="mk-search__clear" onClick={() => set({ q: '' })} aria-label="Clear search"><X size={14} /></button> : null}
            </label>
            <button type="submit" className="ms-search__go"><MagnifyingGlass size={18} weight="bold" aria-hidden="true" /><span>Search</span></button>
          </form>
          <nav className="ms-depts" aria-label="Shop">
            <button type="button" onClick={() => shop({})}>{isSkills ? 'All skills' : 'All downloads'}</button>
            {isSkills ? (
              <>
                <button type="button" onClick={() => shop({ price: 'free' })}>Free</button>
                <button type="button" onClick={() => shop({ price: 'under10' })}>Premium</button>
                <button type="button" onClick={() => shop({ avail: 'soon' })}>Coming soon</button>
              </>
            ) : null}
            {catTiles.map((c) => <button key={c.key} type="button" onClick={() => shop({ cat: c.name })}>{c.name}</button>)}
          </nav>
        </div>
      </div>

      {/* Promo banners */}
      <section className={`mk-wrap ms-promos${isSkills ? '' : ' ms-promos--dl'}`}>
        <div className={`ms-banner${isSkills ? '' : ' ms-banner--dl'}`}>
          <div className="ms-banner__copy">
            <h1 className="ms-banner__title">{DEPT_NAME[dept]}</h1>
            {isSkills ? (
              <>
                <p className="ms-banner__lede">Ready-made Claude skills that save you hours. Pick one, add it to Claude, and it follows the same playbook every time.</p>
                <div className="ms-banner__ctas">
                  <button type="button" className="ll-btn ll-btn--md ms-btn-cream" onClick={() => scrollToId('ms-browse')}>
                    Shop all skills<span aria-hidden="true" className="ll-btn__arrow"><ArrowRight size={15} weight="bold" /></span>
                  </button>
                  {brandBrain ? <button type="button" className="ms-banner__link" onClick={() => setOpen(brandBrain)}>Start with Brand Brain, free</button> : null}
                </div>
              </>
            ) : (
              <>
                <p className="ms-banner__lede">Guides, planners and templates made for everyday life. Download once, open on any device, keep forever.</p>
                {DL_ITEMS.length ? (
                  <div className="ms-banner__ctas">
                    <button type="button" className="ll-btn ll-btn--md ll-btn--primary" onClick={() => scrollToId('ms-browse')}>
                      Shop all downloads<span aria-hidden="true" className="ll-btn__arrow"><ArrowRight size={15} weight="bold" /></span>
                    </button>
                  </div>
                ) : <div className="ms-banner__wait">{waitlist('The first drops are on the way. Get first access')}</div>}
              </>
            )}
          </div>
          <img className="ms-banner__david" src={isSkills ? '/character/point.webp' : '/character/wave.webp'} alt="" width="368" height="743" />
        </div>
        <div className="ms-promos__side">
          {pick ? (
            <button type="button" className="ms-promo" onClick={() => setOpen(pick)}>
              <span className="ms-promo__txt">
                <span className="ms-promo__k">Premium pick</span>
                <span className="ms-promo__name">{pick.name}</span>
                <span className="ms-promo__line">{pick.tagline}</span>
                <span className="ms-promo__price">{money(pick.price)} <ArrowRight size={14} weight="bold" aria-hidden="true" /></span>
              </span>
              <Cover item={pick} size="sm" />
            </button>
          ) : null}
          <button type="button" className={`ms-promo ms-promo--switch ms-promo--${other}`} onClick={() => goDept(other)}>
            <span className="ms-promo__txt">
              <span className="ms-promo__k">Also visit</span>
              <span className="ms-promo__name">{DEPT_NAME[other]}</span>
              <span className="ms-promo__line">{other === 'downloads' ? 'eBooks, planners, templates and more for everyday life.' : 'Claude skills that run your marketing like a pro team.'}</span>
              <span className="ms-promo__price">Enter the store <ArrowRight size={14} weight="bold" aria-hidden="true" /></span>
            </span>
            <span className="ms-promo__art" aria-hidden="true">{other === 'downloads' ? <BookOpenText size={40} weight="light" /> : <Sparkle size={40} weight="light" />}</span>
          </button>
        </div>
      </section>

      <ul className="mk-wrap ms-trust" aria-label="Why buy here">
        <li><DownloadSimple size={20} aria-hidden="true" /><span><b>Instant download</b>Your file is ready the moment you check out</span></li>
        <li><ShieldCheck size={20} aria-hidden="true" /><span><b>Secure checkout</b>Payments handled by Stripe</span></li>
        <li><EnvelopeSimple size={20} aria-hidden="true" /><span><b>Link by email</b>A backup copy lands in your inbox</span></li>
        <li><Storefront size={20} aria-hidden="true" /><span><b>Made by Loogo Labs</b>Built and tested in Orlando</span></li>
      </ul>

      <section className="mk-wrap ms-cats" aria-labelledby="ms-cats-title">
        <h2 id="ms-cats-title" className="ms-h2">Shop by category</h2>
        <div className={`ms-cats__grid${isSkills ? '' : ' ms-cats__grid--6'}`}>
          {catTiles.map((c) => {
            const pal = paletteFor(c.key);
            return (
              <button key={c.key} type="button" className="ms-cat" onClick={() => shop({ cat: c.name })}>
                <span className="ms-cat__art" style={{ '--cv-bg': pal.bg, '--cv-fg': pal.fg }}><SkillIcon name={c.icon} size={30} /></span>
                <span className="ms-cat__name">{c.name}</span>
                <span className="ms-cat__n">{c.n ? `${c.n} ${c.n === 1 ? 'product' : 'products'}` : 'Coming soon'}</span>
              </button>
            );
          })}
        </div>
      </section>

      {isSkills ? (
        <>
          <Shelf id="ms-free" title="Start free" lede="Claude skills you can unlock today with just your email." items={free} onOpen={setOpen}
            onSeeAll={() => shop({ price: 'free' })} />
          <Shelf id="ms-premium" title="Premium Claude skills" lede="Full playbooks for content, ads, sales and launches." items={premium} onOpen={setOpen}
            onSeeAll={() => shop({ price: 'under10' })} />
        </>
      ) : (
        <Shelf id="ms-new" title="New arrivals" lede="The latest guides, planners and templates." items={items} onOpen={setOpen}
          onSeeAll={() => shop({})} />
      )}

      {/* Full catalog */}
      <section className="mk-wrap ms-browse" id="ms-browse" aria-labelledby="ms-browse-title">
        <div className="ms-browse__head">
          <h2 id="ms-browse-title" className="ms-h2">{f.cat !== 'all' ? f.cat : isSkills ? 'All Claude skills' : 'All digital downloads'}</h2>
          <div className="ms-browse__tools">
            <p className="ms-count">{results.length} {results.length === 1 ? 'result' : 'results'}{f.q ? <> for “{f.q}”</> : null}</p>
            <button type="button" className={`ms-filterbtn${active ? ' is-on' : ''}`} onClick={() => setSheet(true)} aria-haspopup="dialog">
              <SlidersHorizontal size={17} aria-hidden="true" />Filters{active ? <b>{active}</b> : null}
            </button>
            <label className="ms-sort">
              <span>Sort by</span>
              <select value={f.sort} onChange={(e) => set({ sort: e.target.value })}>
                {SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
              <CaretDown size={13} aria-hidden="true" />
            </label>
          </div>
        </div>
        <div className="ms-browse__body">
          <aside className="ms-browse__side" aria-label="Filters">
            <FilterPanel f={f} set={set} />
            {active || f.q ? <button type="button" className="mk-status__clear" onClick={clearAll}>Clear all filters</button> : null}
          </aside>
          <div>
            {results.length ? (
              <div className="ms-grid">
                {results.map((p) => <ProductCard key={p.slug} item={p} onOpen={setOpen} />)}
              </div>
            ) : (
              <div className="ms-empty">
                {!isSkills && !items.length ? (
                  <>
                    <h3>{f.cat !== 'all' ? `${f.cat} open soon` : 'Digital Downloads open soon'}</h3>
                    <p>Be first in line when the first guides and templates drop.</p>
                    {waitlist('Get first access')}
                  </>
                ) : (
                  <>
                    <h3>Nothing matches{f.q ? <> “{f.q}”</> : ' these filters'}</h3>
                    <p>Try a different word or clear the filters.</p>
                    <button type="button" className="ll-btn ll-btn--secondary ll-btn--sm" onClick={clearAll}>Clear filters</button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        <FilterSheet open={sheet} onClose={closeSheet} f={f} set={set} total={results.length} onClear={clearAll} />
      </section>

      <section className="ms-seller ll-forest">
        <div className="mk-wrap ms-seller__in">
          <img src="/character/explain.webp" alt="" className="ms-seller__david" loading="lazy" />
          <div>
            <h2 className="ms-seller__title">Every product is built by Loogo Labs.</h2>
            <p className="ms-seller__lede">{isSkills
              ? 'We use these skills with our own clients first, then package them so you can run the same playbook. Need one built around your business?'
              : 'Every guide and template is made and tested by our team before it goes on the shelf. Questions about a download? We answer every email.'}</p>
            {isSkills
              ? <Button variant="primary" onClick={openBooking} iconRight={<ArrowRight size={14} weight="bold" />}>Book a call</Button>
              : <a className="ll-btn ll-btn--primary ll-btn--md" href="mailto:david@loogolabs.com">Email us<span aria-hidden="true" className="ll-btn__arrow"><ArrowRight size={14} weight="bold" /></span></a>}
          </div>
          <ol className="ms-seller__steps">
            <li><span>01</span>Pick a product and see exactly what’s inside</li>
            <li><span>02</span>{isSkills ? 'Pay once through Stripe, or unlock free with your email' : 'Pay once through Stripe. No subscription'}</li>
            <li><span>03</span>Download instantly. The link comes by email too</li>
          </ol>
        </div>
      </section>

      <Drawer skill={open} onClose={close} />
    </main>
  );
}

export default Marketplace;
