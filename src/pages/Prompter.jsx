import React from 'react';
import {
  ArrowRight, Check, ShieldCheck, Clock, Crown, Eye, Lightning, HandTap, ClosedCaptioning,
  CalendarCheck, CloudArrowUp, Translate, InstagramLogo, ShareNetwork, Copy, Envelope, AppleLogo, Lock,
} from '@phosphor-icons/react';
import { fireCustom } from '../components/funnel/ScrollFunnel';
import { getSessionId } from '../lib/sessionTracker';
import { trackLead, leadMeta } from '../lib/metaEvents';
import { getAttribution, gaLead } from '../lib/attribution';
import '../styles/pages/prompter.css';

// Prompter for Creators: the iPhone teleprompter by Loogo Labs LLC.
//   /prompter          waitlist funnel (also the App Store marketing URL)
//   /prompter/support  help and contact (App Store Support URL)
//   /prompter/privacy  privacy policy (linked from the app)
//
// The funnel follows Hormozi's offer principles: lead with the creator's pain,
// raise the value (dream outcome, proof, speed, ease), stack everything they
// get, anchor the price, make the Legacy window scarce and time-bound, reverse
// the risk, and ask for one thing only: an email.
//
// Sign-ups create a lead with source prompter_waitlist (CRM) and join the email
// list tagged prompter_waitlist (see create-lead.js), so the launch email can go
// to that tag alone. Brand rules: Plus Jakarta Sans everywhere, Yellowtail
// script only on the word "Creators". Never use the word "free" in the copy.

const SOURCE = 'prompter_waitlist';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUPPORT_EMAIL = 'david@loogolabs.com';
const INSTAGRAM = 'https://www.instagram.com/prompter.ios/';

// Change the offer in one place.
const OFFER = {
  legacyPrice: '$4.99',
  regularPrice: '$9.99',
  yearPrice: '$99.99',
  lifetimePrice: '$299.99',
  legacyWindow: 'the first 6 months after launch',
  startingPrompts: 3,
};

export const Creators = () => <span className="pf-script">Creators</span>;

const Brand = () => <>Prompter for <Creators /></>;

function PrNav({ cta = true, onCta }) {
  return (
    <header className="pf-nav">
      <a href="/prompter" className="pf-nav__brand" aria-label="Prompter for Creators home">
        <img src="/prompter/icon.svg" alt="" width="36" height="36" />
        <span>Prompter <span className="pf-nav__for">for</span> <Creators /></span>
      </a>
      {cta && <button type="button" className="pf-btn pf-btn--sm" onClick={onCta}>Join the waitlist</button>}
    </header>
  );
}

function PrFooter() {
  return (
    <footer className="pf-footer">
      <div className="pf-footer__links">
        <a href="/prompter">Prompter for Creators</a>
        <a href="/prompter/support">Support</a>
        <a href="/prompter/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
      <p>© {new Date().getFullYear()} Loogo Labs LLC · <a href="https://www.loogolabs.com">www.loogolabs.com</a> · <a href="tel:+14077489150">(407) 748-9150</a></p>
      <p className="pf-tm">iPhone, App Store and Sign in with Apple are trademarks of Apple Inc. Prompter for Creators is made by Loogo Labs LLC and is not affiliated with Apple.</p>
    </footer>
  );
}

// ── Waitlist form ──────────────────────────────────────────────────────────

const CREATOR_TYPES = ['Short-form video', 'YouTube', 'Podcast', 'Business owner', 'Coach or educator', 'Just starting'];

function refFromUrl() {
  if (typeof window === 'undefined') return '';
  const r = new URLSearchParams(window.location.search).get('ref') || '';
  return r.replace(/[^a-z0-9_-]/gi, '').slice(0, 40);
}

function WaitlistForm({ compact = false, onDone }) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [types, setTypes] = React.useState([]);
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);

  const toggle = (t) => setTypes((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  async function submit(e) {
    e.preventDefault();
    if (!name.trim() || !EMAIL_RE.test(email.trim())) { setError('Enter your first name and a valid email.'); return; }
    setError(''); setBusy(true);
    const ref = refFromUrl();
    const notes = ['Prompter for Creators waitlist (Legacy launch offer)',
      types.length ? `Creates: ${types.join(', ')}` : '', ref ? `Referred by: ${ref}` : ''].filter(Boolean).join('\n');
    const metaId = trackLead({ content_name: SOURCE });
    gaLead(SOURCE);
    try {
      await fetch('/.netlify/functions/create-lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: name.trim(), email: email.trim(), source: SOURCE, business_type: types.join(', ') || null,
          notes, session_id: getSessionId(), attribution: getAttribution(), ...leadMeta(metaId),
        }),
      });
    } catch {
      // Never block the visitor on a network hiccup.
    }
    setBusy(false);
    onDone({ name: name.trim() });
  }

  return (
    <form className={`pf-form${compact ? ' pf-form--compact' : ''}`} onSubmit={submit} noValidate>
      {!compact && (
        <>
          <p className="pf-eyebrow"><Crown size={14} weight="fill" aria-hidden="true" /> Legacy spots open at launch</p>
          <h2>Reserve your Legacy spot</h2>
          <p className="pf-form__sub">Be first to know the day Prompter for <Creators /> hits the App Store, and lock in {OFFER.legacyPrice} a month before it goes to {OFFER.regularPrice}.</p>
        </>
      )}
      <div className="pf-fields">
        <label>First name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="Jordan" /></label>
        <label>Email<input type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@email.com" /></label>
      </div>
      {!compact && (
        <fieldset className="pf-types">
          <legend>What do you create? <span>(optional, pick any)</span></legend>
          <div>
            {CREATOR_TYPES.map((t) => (
              <button key={t} type="button" aria-pressed={types.includes(t)} className={types.includes(t) ? 'is-on' : ''} onClick={() => toggle(t)}>{t}</button>
            ))}
          </div>
        </fieldset>
      )}
      {error && <p className="pf-error" role="alert">{error}</p>}
      <button type="submit" className="pf-btn" disabled={busy}>
        {busy ? 'Saving your spot…' : 'Save my Legacy spot'} {!busy && <ArrowRight size={18} weight="bold" />}
      </button>
      <p className="pf-fine"><Lock size={13} weight="bold" aria-hidden="true" /> No payment now. We only email you about Prompter. Unsubscribe anytime.</p>
    </form>
  );
}

function ThankYou({ name }) {
  const [copied, setCopied] = React.useState(false);
  const slug = (name || 'creator').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20) || 'creator';
  const link = `https://www.loogolabs.com/prompter?ref=${slug}`;
  const shareText = 'I just saved my spot for Prompter for Creators, the iPhone teleprompter that keeps your eyes on the lens. Lock in Legacy pricing before launch:';

  const share = async () => {
    fireCustom('PrompterShare', { funnel: SOURCE });
    if (navigator.share) {
      try { await navigator.share({ title: 'Prompter for Creators', text: shareText, url: link }); return; } catch { /* closed */ }
    }
    copy();
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2400); } catch { /* ignore */ }
  };

  return (
    <div className="pf-form pf-done" role="status">
      <span className="pf-done__icon"><Check size={26} weight="bold" /></span>
      <h2>You’re on the list{name ? `, ${name}` : ''}.</h2>
      <p>Your Legacy spot is saved. The day Prompter for <Creators /> goes live, you’ll get the download link first, with {OFFER.legacyPrice} a month waiting for you.</p>
      <ol className="pf-next">
        <li><strong>Watch your inbox.</strong> Add {SUPPORT_EMAIL} to your contacts so the launch email doesn’t land in spam.</li>
        <li><strong>Bring a creator friend.</strong> Legacy pricing is only for people who join in {OFFER.legacyWindow}. Send them your link.</li>
        <li><strong>Follow the build.</strong> Behind-the-scenes, tips and launch day news on Instagram.</li>
      </ol>
      <div className="pf-done__actions">
        <button type="button" className="pf-btn" onClick={share}><ShareNetwork size={18} weight="bold" /> Share with a creator</button>
        <button type="button" className="pf-btn pf-btn--ghost" onClick={copy}><Copy size={18} weight="bold" /> {copied ? 'Link copied' : 'Copy my link'}</button>
        <a className="pf-btn pf-btn--ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><InstagramLogo size={18} weight="bold" /> @prompter.ios</a>
      </div>
    </div>
  );
}

function Signup({ compact }) {
  const [done, setDone] = React.useState(null);
  return done ? <ThankYou name={done.name} /> : <WaitlistForm compact={compact} onDone={setDone} />;
}

// ── Funnel content ─────────────────────────────────────────────────────────

const PAINS = [
  ['“I forgot my line. Again.”', 'Take seven. The energy is gone, and so is your afternoon.'],
  ['“My eyes keep drifting to my notes.”', 'Your audience sees it instantly. You look unsure, even when you are not.'],
  ['“I sound like I’m reading.”', 'Stiff delivery kills watch time before the hook even lands.'],
];

const VALUE = [
  { icon: Eye, title: 'Eye contact, every take', body: 'Your script scrolls right under the front camera, so you read while looking your audience in the eye.' },
  { icon: ShieldCheck, title: 'Built by a working creator team', body: 'Designed by Loogo Labs, who film client content every week and got tired of paying for clunky teleprompters.' },
  { icon: Lightning, title: 'Record in under a minute', body: 'Paste your script, tap Record, and a countdown starts the camera and the words together.' },
  { icon: HandTap, title: 'One tap to control it all', body: 'Tap to pause, drag to find your place, double-tap to restart. Speed and size are one slider away.' },
];

const STACK = [
  [Eye, 'Teleprompter under the lens', 'Front-camera recording with the script right where your eyes should be. Mirror mode, size and speed controls.'],
  [ClosedCaptioning, 'Auto captions in your style', 'Made on your iPhone in seconds and burned into the video. Your audio never leaves your phone.'],
  [CalendarCheck, '30-Day Posting Challenge', 'A new content idea every day, streaks and an optional daily reminder to keep you posting.'],
  [CloudArrowUp, 'Private iCloud backup', 'Sign in with Apple and your scripts come back on any iPhone. Only you can see them.'],
  [Translate, 'English and Español', 'Switch the whole app between languages anytime. Built for bilingual creators.'],
  [Crown, 'Legacy gold look', 'Legacy members get an exclusive golden app icon and gold theme that no one else can unlock later.'],
];

const PLANS = [
  { name: 'Legacy', price: OFFER.legacyPrice, per: '/month', note: `Only for creators who join in ${OFFER.legacyWindow}`, perks: ['Everything in Prompter', 'Golden app icon and gold look', 'Keep $4.99 for as long as you stay subscribed'], featured: true },
  { name: 'Monthly', price: OFFER.regularPrice, per: '/month', note: 'Regular price after the Legacy window closes', perks: ['Everything in Prompter'] },
  { name: '12 months', price: OFFER.yearPrice, per: '/year', note: 'One payment for the full year', perks: ['Everything in Prompter'] },
  { name: 'Pay once, keep it forever', price: OFFER.lifetimePrice, per: 'one time', note: 'No subscription, ever', perks: ['Everything in Prompter', 'Every future update'] },
];

const STEPS = [
  ['Save your spot', 'Join the waitlist today. No payment, no app to install yet.'],
  ['Get the launch email', 'The day it goes live, you get the App Store link before anyone else.'],
  ['Try 3 prompts, then choose', `Record your first ${OFFER.startingPrompts} sessions before you pay anything. Love it? Lock in Legacy.`],
];

const FAQ = [
  ['When does Prompter for Creators launch?', 'It’s in final testing on iPhone now. Waitlist members get the App Store link the day it’s approved.'],
  ['What exactly is Legacy?', `Our launch plan for early creators: ${OFFER.legacyPrice} a month instead of ${OFFER.regularPrice}, plus a golden app icon and gold look inside the app. You keep that price for as long as you stay subscribed. It’s only offered during ${OFFER.legacyWindow}. After that, it’s gone for good.`],
  ['Do I have to pay to join the waitlist?', `No. Joining costs nothing, and the app includes ${OFFER.startingPrompts} prompts so you can record real takes before you choose a plan.`],
  ['What’s a prompt?', 'One recording session: opening the recorder and pressing record. Retakes in the same session don’t use another prompt.'],
  ['Which iPhones does it work on?', 'Any iPhone running iOS 17 or later.'],
  ['Can I cancel?', 'Yes. Subscriptions are handled by Apple, so you can cancel anytime from your Apple ID settings in two taps.'],
  ['Is my content private?', 'Yes. Scripts and videos stay on your iPhone, captions are made on the device, and backups go to your own private iCloud. We can’t see any of it.'],
];

export function PrompterWaitlist() {
  const formRef = React.useRef(null);
  const [formInView, setFormInView] = React.useState(true);

  React.useEffect(() => {
    const el = formRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toForm = () => {
    fireCustom('FunnelScrollToForm', { funnel: SOURCE });
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="pf">
      <PrNav onCta={toForm} />

      <section className="pf-hero">
        <div className="pf-hero__copy">
          <p className="pf-eyebrow"><AppleLogo size={14} weight="fill" aria-hidden="true" /> Coming soon to iPhone</p>
          <h1>Never forget your lines <span className="pf-grad">again.</span></h1>
          <p className="pf-lede">Prompter for <Creators /> scrolls your script right under your iPhone’s camera, so you look your audience in the eye, sound like yourself and nail it in one take.</p>
          <ul className="pf-checks">
            <li><Check size={18} weight="bold" aria-hidden="true" />Read while looking into the lens</li>
            <li><Check size={18} weight="bold" aria-hidden="true" />Auto captions made on your phone</li>
            <li><Check size={18} weight="bold" aria-hidden="true" />{OFFER.startingPrompts} prompts included before you pay</li>
          </ul>
          <p className="pf-urgency"><Clock size={18} weight="bold" aria-hidden="true" /><span><strong>Legacy pricing is {OFFER.legacyPrice}/month</strong>, half the regular price, locked in for as long as you stay subscribed, and only for creators who join in {OFFER.legacyWindow}.</span></p>
        </div>
        <div className="pf-hero__side">
          <div className="pf-hero__form" id="waitlist" ref={formRef}><Signup /></div>
        </div>
      </section>

      <section className="pf-section" aria-labelledby="pf-pain">
        <p className="pf-eyebrow">Sound familiar?</p>
        <h2 id="pf-pain">Filming yourself shouldn’t take <span className="pf-grad">twelve takes.</span></h2>
        <div className="pf-pains">
          {PAINS.map(([q, a]) => <div key={q} className="pf-card"><p className="pf-pain__q">{q}</p><p>{a}</p></div>)}
        </div>
        <p className="pf-turn">Imagine hitting record and getting it right the first time: confident, natural, in control. That’s the whole point of <Brand />.</p>
      </section>

      <section className="pf-section pf-section--alt" aria-labelledby="pf-value">
        <p className="pf-eyebrow">Why it works</p>
        <h2 id="pf-value">Say it like you mean it.</h2>
        <div className="pf-show">
            <div className="pf-phone" aria-hidden="true">
              <div className="pf-phone__cam"><span /></div>
              <div className="pf-phone__script">
                <p className="is-past">Hey creators,</p>
                <p className="is-now">here’s the one thing nobody tells you about filming</p>
                <p>yourself: your audience can tell</p>
                <p>when you look away.</p>
              </div>
              <div className="pf-phone__rec"><span /></div>
            </div>
          <div className="pf-value">
          {VALUE.map(({ icon: Icon, title, body }) => (
            <div key={title} className="pf-card"><Icon size={28} weight="duotone" aria-hidden="true" /><strong>{title}</strong><p>{body}</p></div>
          ))}
          </div>
        </div>
      </section>

      <section className="pf-section" aria-labelledby="pf-stack">
        <p className="pf-eyebrow">Everything you get</p>
        <h2 id="pf-stack">A full creator studio <span className="pf-grad">in your pocket.</span></h2>
        <div className="pf-stack">
          {STACK.map(([Icon, t, d]) => (
            <div key={t} className="pf-stack__row">
              <Icon size={26} weight="duotone" aria-hidden="true" />
              <div><strong>{t}</strong><span>{d}</span></div>
              <span className="pf-tag">Included</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pf-section pf-section--alt" aria-labelledby="pf-plans">
        <p className="pf-eyebrow">Launch pricing</p>
        <h2 id="pf-plans">Lock in Legacy before <span className="pf-grad">it’s gone.</span></h2>
        <p className="pf-sub">Every plan unlocks unlimited prompts. Legacy members keep {OFFER.legacyPrice} a month for as long as they stay subscribed, and Legacy closes for good after {OFFER.legacyWindow}.</p>
        <div className="pf-plans">
          {PLANS.map((p) => (
            <div key={p.name} className={`pf-plan${p.featured ? ' pf-plan--legacy' : ''}`}>
              {p.featured && <span className="pf-plan__badge"><Crown size={13} weight="fill" /> Waitlist favorite</span>}
              <strong className="pf-plan__name">{p.name}</strong>
              <div className="pf-plan__price"><span>{p.price}</span><small>{p.per}</small></div>
              <p className="pf-plan__note">{p.note}</p>
              <ul>{p.perks.map((k) => <li key={k}><Check size={15} weight="bold" aria-hidden="true" />{k}</li>)}</ul>
            </div>
          ))}
        </div>
        <button type="button" className="pf-btn pf-btn--center" onClick={toForm}>Save my Legacy spot <ArrowRight size={18} weight="bold" /></button>
      </section>

      <section className="pf-section" aria-labelledby="pf-risk">
        <div className="pf-promise">
          <ShieldCheck size={56} weight="duotone" aria-hidden="true" />
          <div>
            <h2 id="pf-risk">Zero risk to try it.</h2>
            <p>Joining the waitlist costs nothing. Once it’s live, you record {OFFER.startingPrompts} real sessions before you pay a cent. Subscribe only if it makes filming easier, and cancel anytime from your Apple ID in two taps.</p>
          </div>
        </div>
        <ol className="pf-steps">
          {STEPS.map(([t, d], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><strong>{t}</strong><p>{d}</p></li>)}
        </ol>
      </section>

      <section className="pf-section pf-section--alt" aria-labelledby="pf-faq">
        <h2 id="pf-faq">Quick answers</h2>
        <dl className="pf-faq">
          {FAQ.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
        </dl>
        <p className="pf-sub">More questions? Visit <a href="/prompter/support">Prompter support</a> or email <a href={`mailto:${SUPPORT_EMAIL}?subject=Prompter%20for%20Creators`}>{SUPPORT_EMAIL}</a>.</p>
      </section>

      <section className="pf-final">
        <img src="/prompter/icon-gold-512.png" alt="Prompter for Creators Legacy golden app icon" width="128" height="128" loading="lazy" />
        <h2>Your next video, <span className="pf-grad">in one take.</span></h2>
        <p>Join the waitlist, get the launch link first and lock in {OFFER.legacyPrice} a month with the Legacy gold look.</p>
        <div className="pf-final__form"><Signup compact /></div>
      </section>

      <PrFooter />

      <div className={`pf-sticky${formInView ? '' : ' is-shown'}`} aria-hidden={formInView}>
        <div><strong>Legacy {OFFER.legacyPrice}/mo</strong><span>Waitlist only · closes after launch window</span></div>
        <button type="button" className="pf-btn pf-btn--sm" onClick={toForm} tabIndex={formInView ? -1 : 0}>Join now</button>
      </div>
    </main>
  );
}

// ── Support ────────────────────────────────────────────────────────────────

const HELP = [
  ['How do I record?', <>Open a script and tap <strong>Record</strong>. Press the red button: a countdown runs, then the camera and the words start together. Tap the red button again to stop.</>],
  ['How do I control the text?', <>Tap the text to pause or resume, drag it to find your place, and double-tap to jump back to the start. Use the slider for speed and the <strong>Aa</strong> button for size, centering and mirroring.</>],
  ['Where do my videos go?', <>After each take you can watch it back, then tap <strong>Save</strong> to add it to Photos or <strong>Share</strong> to send it anywhere. Takes you don’t save are deleted.</>],
  ['How do captions work?', <>After a take, tap <strong>Captions</strong>. Prompter listens to your take on your iPhone, then you pick a style, font and colors (your look is saved for every video), fix any word, and tap <strong>Add Captions to Video</strong>.</>],
  ['What is the 30-Day Challenge?', <>Post at least once a day for 30 days. Open the <strong>Challenge</strong> tab, tap <strong>Start the Challenge</strong>, and check in each day you post. You get a new content idea every day and an optional daily reminder.</>],
  ['What is a prompt?', <>Prompter includes {OFFER.startingPrompts} prompts. A prompt is one recording session: opening the recorder and pressing record. Retakes in the same session don’t use another prompt. Any plan unlocks unlimited prompts.</>],
  ['What is Prompter Legacy?', <>Our launch plan at {OFFER.legacyPrice} a month, offered only during {OFFER.legacyWindow}. Legacy members keep that price for as long as they stay subscribed, and get a golden app icon and gold look. Other plans: {OFFER.regularPrice} a month, {OFFER.yearPrice} a year, or {OFFER.lifetimePrice} once to keep it forever.</>],
  ['How do I restore my purchase?', <>Open Prompter, tap the gear icon, then tap <strong>Restore Purchases</strong>. Use the same Apple ID you subscribed or bought with.</>],
  ['How do I cancel my subscription?', <>Open the iPhone <strong>Settings</strong> app, tap your name, then <strong>Subscriptions</strong>, choose Prompter and tap <strong>Cancel Subscription</strong>. You keep access until the end of the period you paid for.</>],
  ['Can I use Prompter in Spanish?', <>Yes. Open Settings (gear icon) and choose <strong>Español</strong> under Language. The whole app switches right away. You can also pick it on the first screen.</>],
  ['How do I back up my scripts?', <>Open Settings → Account and tap <strong>Sign in with Apple</strong>. Your scripts back up to your private iCloud and come back on any iPhone where you sign in.</>],
  ['How do I delete my account?', <>Settings → Account → <strong>Delete Account</strong>. Your iCloud backup is deleted and you’re signed out. Scripts on your iPhone stay.</>],
  ['The camera doesn’t work.', <>Open the iPhone <strong>Settings</strong> app, scroll to <strong>Prompter</strong>, and turn on Camera and Microphone. For captions, also turn on Speech Recognition.</>],
  ['How do I get a refund?', <>Purchases are handled by Apple. Request a refund at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>.</>],
];

export function PrompterSupport() {
  return (
    <main className="pf pf-doc">
      <PrNav cta={false} />
      <article className="pf-doc__body">
        <p className="pf-eyebrow">Help and support</p>
        <h1><Brand /></h1>
        <p className="pf-lede">Forgetting your lines on camera? Prompter scrolls your script right under your iPhone’s front camera, so your eyes stay on the lens and every take looks natural and confident.</p>
        <h2>Help</h2>
        <dl className="pf-faq pf-faq--doc">
          {HELP.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
        </dl>
        <h2>Contact support</h2>
        <p>Email us and we’ll get back to you within 2 business days.</p>
        <a className="pf-btn" href={`mailto:${SUPPORT_EMAIL}?subject=Prompter%20for%20Creators%20Support`}><Envelope size={18} weight="bold" /> Email {SUPPORT_EMAIL}</a>
        <p className="pf-doc__meta">Loogo Labs LLC · 2875 S Orange Ave STE 500 #6412, Orlando, FL 32806 · <a href="tel:+14077489150">(407) 748-9150</a></p>
      </article>
      <PrFooter />
    </main>
  );
}

// ── Privacy ────────────────────────────────────────────────────────────────

export function PrompterPrivacy() {
  return (
    <main className="pf pf-doc">
      <PrNav cta={false} />
      <article className="pf-doc__body">
        <p className="pf-eyebrow">Prompter for <Creators /></p>
        <h1>Privacy Policy</h1>
        <p><em>Last updated: November 29, 2026</em></p>
        <p>Prompter for Creators (“Prompter”) is an iPhone app made by Loogo Labs LLC (“we”, “us”). This policy explains what happens to your information when you use Prompter.</p>
        <div className="pf-card pf-doc__short"><p><strong>The short version:</strong> Prompter does not collect, sell or share your personal information. There are no ads, no analytics and no tracking. Your scripts, videos and captions stay on your iPhone or in your own private iCloud.</p></div>

        <h2>Your scripts and videos</h2>
        <ul>
          <li>Scripts you write are saved on your iPhone.</li>
          <li>Videos you record stay on your iPhone until you choose to save them to Photos or share them. Takes you don’t save are deleted.</li>
          <li>We never receive, see or store your scripts or videos.</li>
        </ul>

        <h2>Account and iCloud backup</h2>
        <p>You can use Prompter without an account. If you choose to sign in, Prompter uses Sign in with Apple only. Apple may share your name and email (or a private relay email) with the app; they’re stored only on your iPhone and never sent to us.</p>
        <p>When you’re signed in, your scripts are backed up to your own private iCloud database using Apple’s CloudKit. Only you can access it. Loogo Labs cannot see, read or access your backup.</p>
        <p>You can delete your account anytime in Prompter: <strong>Settings → Account → Delete Account</strong>. This deletes your iCloud backup and signs you out. To fully disconnect Prompter from your Apple ID, open the iPhone Settings app, tap your name, then Sign in with Apple, choose Prompter and tap Stop Using Apple ID.</p>

        <h2>Captions</h2>
        <p>When you make captions, Prompter uses Apple’s speech recognition on your iPhone to turn your voice into text. It runs entirely on the device: your audio and captions are never sent to us or anyone else. You can turn Speech Recognition off anytime in the iPhone Settings app.</p>

        <h2>30-Day Challenge and reminders</h2>
        <p>Your challenge check-ins are stored only on your iPhone. If you turn on the daily reminder, it’s scheduled by your iPhone; nothing is sent to us.</p>

        <h2>Purchases</h2>
        <p>Subscriptions and purchases are processed by Apple through the App Store. We never see your payment details. Apple tells the app only whether you have an active plan, so it can unlock unlimited prompts.</p>

        <h2>Permissions</h2>
        <p>Prompter asks for the camera and microphone to record your videos, for speech recognition to make captions, and for Photos access only when you choose to save a video. You can change these anytime in the iPhone Settings app.</p>

        <h2>Children</h2>
        <p>Prompter is not directed to children under 13, and we don’t knowingly collect information from anyone.</p>

        <h2>Waitlist and support emails</h2>
        <p>If you join the waitlist on this website or email us for support, we keep your name and email to reply and to tell you about Prompter. You can unsubscribe from any email, or ask us to delete your information by emailing <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. The rest of our website is covered by the <a href="/privacy">Loogo Labs privacy policy</a>.</p>

        <h2>Changes</h2>
        <p>If this policy changes, we’ll update the date at the top of this page.</p>

        <h2>Contact</h2>
        <p>Loogo Labs LLC<br />2875 S Orange Ave STE 500 #6412, Orlando, FL 32806<br /><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> · <a href="tel:+14077489150">(407) 748-9150</a></p>
      </article>
      <PrFooter />
    </main>
  );
}

const VIEWS = { Prompter: PrompterWaitlist, PrompterSupport, PrompterPrivacy };

export default function PrompterPage({ page }) {
  const View = VIEWS[page] || PrompterWaitlist;
  return <View />;
}

