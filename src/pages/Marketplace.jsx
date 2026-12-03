import React from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '../lib/a11y';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight, Bell, BookOpenText, Brain, Browser, CalendarBlank, CaretDown, ChartLineUp, ChatsCircle, Check, ClipboardText,
  CookingPot, Crosshair, DownloadSimple, EnvelopeSimple, Eye, FileText, FilmSlate, LinkSimple, LockSimple,
  MagnifyingGlass, Megaphone, Notebook, PenNib, Printer, RocketLaunch, SlidersHorizontal, Sparkle, Star, Student, Table, X,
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
const TIERS = [['all', 'All skills'], ['free', 'Free'], ['paid', 'Paid'], ['soon', 'Coming soon']];
const inTier = (s, tier) => tier === 'all' || (tier === 'soon' ? !!s.soon : tier === 'paid' ? s.tier === 'paid' && !s.soon : s.tier === tier);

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

const SkillCard = React.forwardRef(function SkillCard({ skill, onOpen, index }, ref) {
  const free = skill.tier === 'free';
  return (
    <motion.article ref={ref} layout className={`mk-card${free ? '' : skill.buyUrl ? ' mk-card--buy' : ' mk-card--paid'}`}
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.45, ease: EASE, delay: index * 0.05 }}>
      <button type="button" className="mk-card__hit" onClick={() => onOpen(skill)} aria-label={`Preview ${skill.name}`} />
      {skill.cover ? <img className="mk-card__cover" src={skill.cover} alt="" loading="lazy" /> : null}
      <div className="mk-card__top">
        <span className="mk-card__icon"><SkillIcon name={skill.icon} /></span>
        <TierTag skill={skill} />
      </div>
      <span className="mk-card__cat">{skill.category}{skill.format ? ` · ${skill.format}` : ''}</span>
      <h3 className="mk-card__name">{skill.name}</h3>
      <p className="mk-card__tag">{skill.tagline}</p>
      <ul className="mk-card__outs">
        {skill.outputs.slice(0, 3).map((o) => (
          <li key={o}><Check size={13} weight="bold" aria-hidden="true" />{o}</li>
        ))}
      </ul>
      <div className="mk-card__foot">
        {skill.leadMagnet ? (
          <button type="button" className="ll-btn ll-btn--primary ll-btn--sm mk-card__dl"
            onClick={(e) => { e.stopPropagation(); onOpen(skill); }}>
            Get it free<span aria-hidden="true" className="ll-btn__arrow"><ArrowRight size={14} weight="bold" /></span>
          </button>
        ) : free ? (
          <a className="ll-btn ll-btn--primary ll-btn--sm mk-card__dl" href={skillDownloadHref(skill.slug)} download
            onClick={(e) => e.stopPropagation()}>
            Download<span aria-hidden="true" className="ll-btn__arrow"><DownloadSimple size={14} weight="bold" /></span>
          </a>
        ) : skill.buyUrl ? (
          <BuyLink skill={skill} className="mk-card__dl" />
        ) : (
          <span className="mk-card__soon">{skill.eta ? `Soon · ${skill.eta.slice(0, 3)} ${skill.eta.split(' ')[1]}` : 'Coming soon'}</span>
        )}
        <span className="mk-card__peek"><Eye size={14} aria-hidden="true" />{free ? 'Preview' : 'Details'}</span>
      </div>
    </motion.article>
  );
});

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
              <span className="mk-card__icon mk-card__icon--lg"><SkillIcon name={skill.icon} size={26} /></span>
              <button type="button" className="mk-drawer__close" onClick={onClose} aria-label="Close"><X size={20} /></button>
            </div>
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

const matchesQuery = (s, q) => {
  if (!q) return true;
  const hay = `${s.name} ${s.tagline} ${s.category} ${s.description} ${s.format || ''}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
};
// Categories that actually have skills, in catalog order.
const USED_CATEGORIES = CATEGORIES.filter((c) => c === 'All' || SKILLS.some((s) => s.category === c));

function SearchField({ value, onChange, id, placeholder }) {
  return (
    <label className="mk-search" htmlFor={id}>
      <MagnifyingGlass size={16} aria-hidden="true" />
      <input id={id} type="search" placeholder={placeholder || 'Search skills'} value={value} onChange={(e) => onChange(e.target.value)}
        autoComplete="off" enterKeyHint="search" aria-label={placeholder || 'Search skills'} />
      {value ? <button type="button" className="mk-search__clear" onClick={() => onChange('')} aria-label="Clear search"><X size={14} /></button> : null}
    </label>
  );
}

// Phone filter sheet: price and category as large tap targets with live counts,
// changes apply instantly and the footer button shows how many skills match.
function FilterSheet({ open, onClose, tier, setTier, cat, setCat, q, total, onClear }) {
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
  const tierCount = (k) => SKILLS.filter((s) => inTier(s, k) && (cat === 'All' || s.category === cat) && matchesQuery(s, q)).length;
  const catCount = (c) => SKILLS.filter((s) => inTier(s, tier) && (c === 'All' || s.category === c) && matchesQuery(s, q)).length;
  return createPortal(
    <AnimatePresence>
      {open ? (
        <>
          <motion.div key="scrim" className="mk-scrim" onClick={onClose}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
          <motion.div ref={panelRef} key="sheet" className="mk-fsheet" role="dialog" aria-modal="true" aria-label="Filter skills"
            initial={reduce ? { opacity: 0 } : { y: '100%' }} animate={reduce ? { opacity: 1 } : { y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: '100%' }} transition={{ duration: 0.4, ease: EASE }}>
            <div className="mk-fsheet__head">
              <h2>Filter skills</h2>
              <button type="button" className="mk-drawer__close" onClick={onClose} aria-label="Close"><X size={20} /></button>
            </div>
            <div className="mk-fsheet__body">
              <fieldset className="mk-fsheet__group">
                <legend className="ll-eyebrow">Price</legend>
                <div className="mk-fsheet__grid">
                  {TIERS.map(([k, label]) => (
                    <button key={k} type="button" aria-pressed={tier === k}
                      className={`mk-opt${tier === k ? ' is-on' : ''}`} onClick={() => setTier(k)}>
                      <span>{label}</span><em>{tierCount(k)}</em>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mk-fsheet__group">
                <legend className="ll-eyebrow">Category</legend>
                <div className="mk-fsheet__grid">
                  {USED_CATEGORIES.map((c) => {
                    const n = catCount(c);
                    return (
                      <button key={c} type="button" aria-pressed={cat === c} disabled={n === 0 && cat !== c}
                        className={`mk-opt${cat === c ? ' is-on' : ''}`} onClick={() => setCat(c)}>
                        <span>{c === 'All' ? 'All categories' : c}</span><em>{n}</em>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
            <div className="mk-fsheet__foot">
              <button type="button" className="mk-fsheet__clear" onClick={onClear}>Clear all</button>
              <button type="button" className="ll-btn ll-btn--primary ll-btn--md" onClick={onClose}>
                {total === 0 ? 'No matches' : `Show ${total} ${total === 1 ? 'skill' : 'skills'}`}
              </button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

const DEPT_OPTS = [['all', 'All departments'], ...DEPARTMENTS.map((d) => [d.key, d.name])];
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// Store-style search: department picker + one search box across everything.
function HeroSearch({ dept, setDept, q, setQ }) {
  const go = (e) => { e.preventDefault(); scrollToId(dept === 'downloads' ? 'mk-downloads' : 'mk-skills'); };
  return (
    <form className="mk-hsearch" role="search" onSubmit={go}>
      <label className="mk-hsearch__dept">
        <span className="ll-sr-only">Department</span>
        <select value={dept} onChange={(e) => setDept(e.target.value)}>
          {DEPT_OPTS.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
        </select>
        <CaretDown size={14} aria-hidden="true" />
      </label>
      <label className="mk-hsearch__field" htmlFor="mk-search-hero">
        <MagnifyingGlass size={18} aria-hidden="true" />
        <input id="mk-search-hero" type="search" value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Search skills and downloads" autoComplete="off" enterKeyHint="search"
          aria-label="Search the marketplace" />
      </label>
      <button type="submit" className="ll-btn ll-btn--primary ll-btn--md mk-hsearch__go">Search</button>
    </form>
  );
}

function DeptCard({ dept, count, soon, active, onPick }) {
  const Icon = ICONS[dept.icon] || Sparkle;
  return (
    <button type="button" className={`mk-dept mk-dept--${dept.key}${active ? ' is-on' : ''}`} onClick={onPick}
      aria-pressed={active}>
      <span className="mk-dept__icon"><Icon size={26} weight="light" aria-hidden="true" /></span>
      <span className="mk-dept__name">{dept.name}</span>
      <span className="mk-dept__blurb">{dept.blurb}</span>
      <span className="mk-dept__foot">
        <span>{soon ? 'First drops coming soon' : `${count} ${count === 1 ? 'item' : 'items'}`}</span>
        <ArrowRight size={16} weight="bold" aria-hidden="true" />
      </span>
    </button>
  );
}

function Marketplace() {
  const [dept, setDept] = React.useState('all');
  const [tier, setTier] = React.useState('all');
  const [cat, setCat] = React.useState('All');
  const [dcat, setDcat] = React.useState('all');
  const [q, setQ] = React.useState('');
  const [sheet, setSheet] = React.useState(false);
  const closeSheet = React.useCallback(() => setSheet(false), []);
  const clearAll = () => { setTier('all'); setCat('All'); setQ(''); };
  const [open, setOpen] = React.useState(null);
  const close = React.useCallback(() => setOpen(null), []);
  // If checkout couldn't start, the checkout function sends the buyer back with ?checkout_error.
  const [checkoutError, setCheckoutError] = React.useState(false);
  // Staff-only reminder strip: deploy previews and localhost, never production.
  const [preview, setPreview] = React.useState(false);
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCheckoutError(params.has('checkout_error'));
    setPreview(isPreviewHost());
    // Deep links for ads and posts: /marketplace?dept=downloads&cat=ebooks
    const d = params.get('dept');
    if (d === 'skills' || d === 'downloads') setDept(d);
    const c = params.get('cat');
    if (c && DL_CAT[c]) { setDept('downloads'); setDcat(c); }
    else if (c && CATEGORIES.includes(c)) { setDept('skills'); setCat(c); }
  }, []);

  const list = SKILLS.filter((s) => inTier(s, tier) && (cat === 'All' || s.category === cat) && matchesQuery(s, q));
  const dlist = DL_ITEMS.filter((d) => (dcat === 'all' || d.catKey === dcat) && matchesQuery(d, q));
  const activeCount = (tier !== 'all' ? 1 : 0) + (cat !== 'All' ? 1 : 0);
  const tierLabel = TIERS.find(([k]) => k === tier)[1];
  const showSkills = dept !== 'downloads';
  const showDownloads = dept !== 'skills';
  const dlCount = (key) => DL_ITEMS.filter((d) => d.catKey === key).length;

  const pickDept = (key) => {
    setDept(key);
    setTimeout(() => scrollToId(key === 'downloads' ? 'mk-downloads' : 'mk-skills'), 30);
  };
  const pickSkillCat = (c) => { setCat(c); setTier('all'); pickDept('skills'); };
  const pickDlCat = (k) => { setDcat(k); pickDept('downloads'); };

  return (
    <main className="mk">
      {preview ? <div className="mk-preview"><span className="mk-preview__dot" />Private preview · this page isn’t public yet</div> : null}

      {checkoutError ? (
        <div className="mk-alert" role="alert">
          Checkout couldn't start just now. Please try again in a minute, or email <a href="mailto:david@loogolabs.com">david@loogolabs.com</a> and we'll sort it out.
        </div>
      ) : null}

      <section className="mk-wrap mk-hero">
        <div className="mk-hero__copy">
          <h1 className="mk-hero__title">The Loogo Labs <em>Digital Marketplace.</em></h1>
          <p className="mk-hero__lede">
            Claude skills that run your marketing like a pro team, and digital downloads that make everyday life easier.
            Pay once, download instantly, keep it forever.
          </p>
          <HeroSearch dept={dept} setDept={setDept} q={q} setQ={setQ} />
          <div className="mk-hero__stats">
            <div><b>{SKILLS.length}</b><span>Claude skills</span></div>
            <div><b>{DL_ITEMS.length || 'New'}</b><span>Digital downloads</span></div>
            <div><b>{SKILLS.filter((s) => s.tier === 'free').length}</b><span>Free to start</span></div>
          </div>
        </div>
        <div className="mk-hero__depts">
          {DEPARTMENTS.map((d) => (
            <DeptCard key={d.key} dept={d} active={dept === d.key}
              count={d.key === 'skills' ? SKILLS.length : DL_ITEMS.length}
              soon={d.key === 'downloads' && DL_ITEMS.length === 0}
              onPick={() => pickDept(d.key)} />
          ))}
        </div>
      </section>

      {/* Shop by category: every category in both departments, one tap to jump there */}
      <section className="mk-cats" aria-labelledby="mk-cats-title">
        <div className="mk-wrap">
          <h2 id="mk-cats-title" className="mk-sec__title mk-sec__title--sm">Shop by category</h2>
          <div className="mk-cats__row">
            {USED_CATEGORIES.filter((c) => c !== 'All').map((c) => {
              const first = SKILLS.find((s) => s.category === c);
              return (
                <button key={c} type="button" className={`mk-cat${dept === 'skills' && cat === c ? ' is-on' : ''}`} onClick={() => pickSkillCat(c)}>
                  <span className="mk-cat__icon"><SkillIcon name={first?.icon} size={24} /></span>
                  <span className="mk-cat__name">{c}</span>
                  <span className="mk-cat__dept">Claude Skills</span>
                </button>
              );
            })}
            {DOWNLOAD_CATEGORIES.map((c) => (
              <button key={c.key} type="button" className={`mk-cat mk-cat--dl${dept === 'downloads' && dcat === c.key ? ' is-on' : ''}`} onClick={() => pickDlCat(c.key)}>
                <span className="mk-cat__icon"><SkillIcon name={c.icon} size={24} /></span>
                <span className="mk-cat__name">{c.name}</span>
                <span className="mk-cat__dept">{dlCount(c.key) ? 'Downloads' : 'Coming soon'}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {showSkills ? (
        <section className="mk-wrap mk-sec" id="mk-skills" aria-labelledby="mk-skills-title">
          <div className="mk-sec__head">
            <h2 id="mk-skills-title" className="mk-sec__title">Claude Skills</h2>
            <p className="mk-sec__lede">Add a skill to Claude and it follows our playbook every time: brand voice, content, ads, tracking and email. Free skills unlock with your email.</p>
          </div>
          {/* Desktop / tablet filter bar */}
          <div className="mk-bar">
            <div className="mk-seg" role="tablist" aria-label="Price">
              {TIERS.map(([k, label]) => (
                <button key={k} type="button" role="tab" aria-selected={tier === k}
                  className={`mk-seg__btn${tier === k ? ' is-on' : ''}`} onClick={() => setTier(k)}>
                  {tier === k ? <motion.span layoutId="mk-seg" className="mk-seg__pill" transition={{ duration: 0.35, ease: EASE }} /> : null}
                  <span className="mk-seg__label">{label}</span>
                </button>
              ))}
            </div>
            <SearchField id="mk-search-desk" value={q} onChange={setQ} placeholder="Search the marketplace" />
            <div className="mk-chips">
              {USED_CATEGORIES.map((c) => (
                <button key={c} type="button" className={`mk-chip${cat === c ? ' is-on' : ''}`} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
          </div>

          {/* Phone filter bar: search + one Filters button, sticky under the nav */}
          <div className="mk-mbar">
            <div className="mk-mbar__row">
              <SearchField id="mk-search-phone" value={q} onChange={setQ} placeholder="Search the marketplace" />
              <button type="button" className={`mk-mbar__btn${activeCount ? ' is-on' : ''}`} onClick={() => setSheet(true)}
                aria-haspopup="dialog" aria-label={`Filters${activeCount ? `, ${activeCount} active` : ''}`}>
                <SlidersHorizontal size={18} aria-hidden="true" /><span>Filters</span>
                {activeCount ? <b className="mk-mbar__badge">{activeCount}</b> : null}
              </button>
            </div>
          </div>

          <div className="mk-status">
            <p className="mk-count">{list.length} {list.length === 1 ? 'skill' : 'skills'}</p>
            {tier !== 'all' ? <button type="button" className="mk-pill" onClick={() => setTier('all')}>{tierLabel}<X size={12} aria-label="Remove" /></button> : null}
            {cat !== 'All' ? <button type="button" className="mk-pill" onClick={() => setCat('All')}>{cat}<X size={12} aria-label="Remove" /></button> : null}
            {activeCount || q ? <button type="button" className="mk-status__clear" onClick={clearAll}>Clear all</button> : null}
          </div>

          <motion.div layout className="mk-grid">
            <AnimatePresence mode="popLayout">
              {list.map((s, i) => <SkillCard key={s.slug} skill={s} index={i} onOpen={setOpen} />)}
            </AnimatePresence>
          </motion.div>
          {list.length === 0 ? (
            <div className="mk-empty">
              <p>No skills match {q ? <>“{q}”</> : 'these filters'}{q && activeCount ? ' with these filters' : ''}.</p>
              <button type="button" className="ll-btn ll-btn--secondary ll-btn--sm" onClick={clearAll}>Clear filters</button>
            </div>
          ) : null}
          <FilterSheet open={sheet} onClose={closeSheet} tier={tier} setTier={setTier} cat={cat} setCat={setCat}
            q={q} total={list.length} onClear={clearAll} />
        </section>
      ) : null}

      {showDownloads ? (
        <section className="mk-dl" id="mk-downloads" aria-labelledby="mk-dl-title">
          <div className="mk-wrap mk-sec">
            <div className="mk-sec__head">
              <h2 id="mk-dl-title" className="mk-sec__title">Digital Downloads</h2>
              <p className="mk-sec__lede">eBooks, guides, planners and templates for everyday life. Buy once, download instantly, open on any device.</p>
            </div>
            <div className="mk-chips mk-dl__chips" role="group" aria-label="Download categories">
              <button type="button" className={`mk-chip${dcat === 'all' ? ' is-on' : ''}`} onClick={() => setDcat('all')}>All downloads</button>
              {DOWNLOAD_CATEGORIES.map((c) => (
                <button key={c.key} type="button" className={`mk-chip${dcat === c.key ? ' is-on' : ''}`} onClick={() => setDcat(c.key)}>{c.name}</button>
              ))}
            </div>

            {dlist.length ? (
              <motion.div layout className="mk-grid">
                <AnimatePresence mode="popLayout">
                  {dlist.map((d, i) => <SkillCard key={d.slug} skill={d} index={i} onOpen={setOpen} />)}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="mk-shelf">
                <div className="mk-shelf__grid">
                  {(dcat === 'all' ? DOWNLOAD_CATEGORIES : DOWNLOAD_CATEGORIES.filter((c) => c.key === dcat)).map((c) => (
                    <div key={c.key} className="mk-shelf__tile">
                      <span className="mk-card__icon"><SkillIcon name={c.icon} /></span>
                      <span className="mk-shelf__name">{c.name}</span>
                      <span className="mk-shelf__soon"><LockSimple size={11} weight="bold" aria-hidden="true" />{q ? `Nothing for “${q}” yet` : 'Coming soon'}</span>
                    </div>
                  ))}
                </div>
                <div className="mk-shelf__wait">
                  <p className="mk-shelf__lead">The first downloads are on the way. Be first in line, with launch pricing.</p>
                  <EmailForm skill={{ slug: 'digital-downloads', name: 'Digital Downloads' }} mode="waitlist"
                    label="Get notified when new downloads drop"
                    doneText="You’re on the list. We’ll email you when the first downloads go live, with launch pricing." />
                </div>
              </div>
            )}
          </div>
        </section>
      ) : null}

      <section className="mk-how ll-forest">
        <div className="mk-wrap">
          <h2 className="mk-how__title">Buy once. Yours in minutes.</h2>
          <ol className="mk-how__steps">
            <li><span>01</span><h3>Pick it</h3><p>Every listing shows exactly what you get before you pay. Free skills unlock with just your email.</p></li>
            <li><span>02</span><h3>Check out securely</h3><p>Pay once through Stripe. No subscription, no account to create.</p></li>
            <li><span>03</span><h3>Download right away</h3><p>Your file is ready on the spot, and the link comes by email too. Skills go into Claude; downloads open on any device.</p></li>
          </ol>
        </div>
      </section>

      <section className="mk-wrap mk-cta">
        <div>
          <h2 className="mk-cta__title">Need a skill built around <em>your</em> process?</h2>
          <p className="mk-cta__lede">We turn your team’s playbooks into skills Claude follows the same way every time.</p>
        </div>
        <Button variant="primary" onClick={openBooking} iconRight={<ArrowRight size={14} weight="bold" />}>Book a call</Button>
      </section>

      <Drawer skill={open} onClose={close} />
    </main>
  );
}

export default Marketplace;
