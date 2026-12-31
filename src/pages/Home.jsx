import React from 'react';
import { createPortal } from 'react-dom';
import { openBooking, BOOKING_URL } from '../lib/booking';
import { SITE } from '../lib/seo';
import { REFERENCES, CLIENT_LOGOS, HOME_BELT_LOGOS } from '../lib/references';
import { useLang } from '../lib/i18n';
import { useFocusTrap } from '../lib/a11y';
import { getSessionId } from '../lib/sessionTracker';
import { trackLead, leadMeta } from '../lib/metaEvents';
import { getAttribution, gaLead } from '../lib/attribution';
import LiquidMonogram from '../components/brand/LiquidMonogram';
import '../styles/pages/home.css';

// Homepage, 2027 "liquid glass" version. Every string is [English, Spanish].
const SOURCE = 'website_home';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SERVICES = [
  { name: ['Marketing', 'Marketing'],
    title: ['Nobody buys from a business they never heard of.', 'Nadie le compra a un negocio que no conoce.'],
    text: ['We plan the campaign, make the content and run the ads on Google and Meta. You know where every dollar went and which ones came back as customers.', 'Planificamos la campaña, hacemos el contenido y corremos los anuncios en Google y Meta. Sabes a dónde fue cada dólar y cuáles regresaron como clientes.'],
    list: [['Google and Meta ads', 'Anuncios en Google y Meta'], ['Content and social media', 'Contenido y redes sociales'], ['Websites and local search', 'Páginas web y búsqueda local']],
    flow: [['Someone sees you', 'Te ven'], ['They click', 'Hacen clic'], ['They reach out', 'Te escriben'], ['You make the sale', 'Cierras la venta']] },
  { name: ['Operations', 'Operaciones'],
    title: ['If it only works when you’re there, it’s a bottleneck.', 'Si solo funciona contigo presente, es un tapón.'],
    text: ['We follow a job from first call to final invoice, spot where it stalls, and rebuild that stretch so your team can handle it without chasing you.', 'Seguimos un trabajo desde la primera llamada hasta la factura, vemos dónde se tranca y rehacemos ese tramo para que tu equipo lo maneje sin buscarte.'],
    list: [['Workflow review and redesign', 'Revisión y rediseño de procesos'], ['Clear steps and owners', 'Pasos y responsables claros'], ['Team training', 'Adiestramiento del equipo']],
    flow: [['Follow the job', 'Seguir el trabajo'], ['Find the stall', 'Hallar el tapón'], ['Rebuild it', 'Rehacerlo'], ['Hand it over', 'Entregarlo']] },
  { name: ['Data', 'Datos'],
    title: ['Stop guessing which half of the budget works.', 'Deja de adivinar qué parte del presupuesto funciona.'],
    text: ['Ads, sales and customers usually live in different places. We connect them and give you one report that answers the question you actually have: what do I do next?', 'Anuncios, ventas y clientes casi siempre viven separados. Los conectamos y te damos un reporte que contesta lo que quieres saber: ¿qué hago ahora?'],
    list: [['Ad and website tracking', 'Medición de anuncios y web'], ['Live dashboards', 'Paneles en vivo'], ['Monthly review with David', 'Revisión mensual con David']],
    flow: [['Connect', 'Conectar'], ['Clean up', 'Limpiar'], ['Show', 'Mostrar'], ['Decide', 'Decidir']] },
  { name: ['Automation & AI', 'Automatización e IA'],
    title: ['The lead came in at 9 p.m. Who answered?', 'El cliente escribió a las 9 p.m. ¿Quién contestó?'],
    text: ['Replies, reminders, review requests and data entry can happen without anyone remembering to do them. We build it, test it and keep watch over it.', 'Respuestas, recordatorios, reseñas y entrada de datos pueden pasar sin que nadie tenga que acordarse. Lo construimos, lo probamos y lo vigilamos.'],
    list: [['Instant follow-up', 'Seguimiento al instante'], ['AI voice and assistants', 'Voz con IA y asistentes'], ['On-premise AI for private data', 'IA en tus propios equipos']],
    flow: [['Lead arrives', 'Llega el prospecto'], ['Reply goes out', 'Sale la respuesta'], ['Call gets booked', 'Se agenda la llamada'], ['Reminder sent', 'Se envía el recordatorio']] },
];

const STEPS = [
  [['Marketing Game Plan Session', 'Marketing Game Plan'], ['Thirty minutes with David. We go through your numbers, your marketing and the spots where customers slip away.', 'Treinta minutos con David. Miramos tus números, tu mercadeo y dónde se te están cayendo los clientes.']],
  [['Your 90-day plan', 'Tu plan de 90 días'], ['Priorities, budget, dates and price, on paper. You decide before we touch anything.', 'Prioridades, presupuesto, fechas y precio, por escrito. Tú decides antes de que toquemos nada.']],
  [['The build', 'Manos a la obra'], ['Campaigns, content, CRM and automations go up in stages, and you see each one before the next begins.', 'Montamos campañas, contenido, CRM y automatizaciones, y ves cada etapa antes de empezar la próxima.']],
  [['Run and improve', 'Operar y mejorar'], ['Every month we look at what brought in business and what didn’t. Winners get more room. The rest gets fixed or cut.', 'Cada mes revisamos qué trajo clientes y qué no. Lo que funciona crece. Lo demás se cambia o se corta.']],
];

const COLUMNS = [['New', 'Nuevo'], ['Contacted', 'Contactado'], ['Quoted', 'Cotizado'], ['Won', 'Ganado']];
const LEADS = [
  ['Marisol R.', ['Kitchen remodel', 'Remodelar cocina'], 0],
  ['Bayside Dental', ['New website', 'Página nueva'], 0],
  ['Tomás V.', ['Roof repair', 'Reparar techo'], 1],
  ['Orange Ave Café', ['Catering order', 'Orden de catering'], 2],
];

const BACKGROUND = [
  ['Business degree in Marketing, University of Puerto Rico', 'Bachillerato en Mercadeo, Universidad de Puerto Rico'],
  ['Project management and IT', 'Manejo de proyectos e IT'],
  ['Contract management systems', 'Sistemas de manejo de contratos'],
  ['Government contracting and consulting', 'Contratación y consultoría de gobierno'],
];

const FAQ = [
  [['Who is a good fit?', '¿Con quién trabajan?'], ['Local businesses and growing brands across the United States and Puerto Rico, in English and Spanish.', 'Negocios locales y marcas en crecimiento en Estados Unidos y Puerto Rico, en inglés y español.']],
  [['Can I start with just marketing?', '¿Puedo empezar solo con marketing?'], ['Yes. If we notice slow follow-up is costing you the sales your ads bring in, we’ll say so, and you choose whether to fix it.', 'Sí. Si vemos que el seguimiento lento te está costando las ventas que traen tus anuncios, te lo decimos y tú decides si lo arreglas.']],
  [['I’m not a tech person. Does that matter?', 'No soy de tecnología. ¿Importa?'], ['Not at all. You know your business and we handle the technical side. Then we show your team how to use what we set up.', 'No. Tú conoces tu negocio y nosotros hacemos la parte técnica. Después le enseñamos a tu equipo a usar lo que montamos.']],
  [['What about the software I already pay for?', '¿Qué pasa con los programas que ya pago?'], ['We look at what earns its keep first. Useful tools get connected. If one is dead weight, we’ll tell you to stop paying for it.', 'Primero vemos qué te sirve. Lo útil se conecta. Si algo sobra, te decimos que dejes de pagarlo.']],
  [['What does it cost?', '¿Cuánto cuesta?'], ['It depends on the work. Your 90-day plan comes with a written price. What you spend on ads is separate from our fee.', 'Depende del trabajo. Tu plan de 90 días incluye el precio por escrito. Lo que inviertas en anuncios va aparte.']],
];

const QUIZ = [
  { q: ['What do you want more of?', '¿Qué necesitas más?'], a: [['Customers', 'Clientes'], ['Time back', 'Tiempo'], ['Clear numbers', 'Números claros'], ['Faster follow-up', 'Seguimiento más rápido']] },
  { q: ['How is your marketing going now?', '¿Cómo está tu marketing hoy?'], a: [['Nothing running yet', 'No hay nada corriendo'], ['Running, but not working', 'Corre, pero no funciona'], ['Working, and I want more', 'Funciona y quiero más']] },
];

const BELT = [
  ...REFERENCES.map((name) => ({ name, ...CLIENT_LOGOS[name].ticker, caption: CLIENT_LOGOS[name].caption })),
  ...HOME_BELT_LOGOS,
];

// Both homepage forms create a lead the same way the other pages do.
async function sendLead({ name, email, company, notes }) {
  const metaId = trackLead({ content_name: SOURCE });
  gaLead(SOURCE);
  const res = await fetch('/.netlify/functions/create-lead', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ full_name: name.trim(), email: email.trim(), company: (company || '').trim(), source: SOURCE, notes, session_id: getSessionId(), attribution: getAttribution(), ...leadMeta(metaId) }),
  });
  if (!res.ok) throw new Error('lead not saved');
}

function useLeadForm(es, buildNotes) {
  const [state, setState] = React.useState('idle'); // idle | busy | done
  const [error, setError] = React.useState('');
  const submit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    if (!d.name.trim() || !EMAIL_RE.test(d.email.trim())) { setError(es ? 'Escribe tu nombre y un email válido.' : 'Add your name and a valid email.'); return; }
    setError(''); setState('busy');
    try { await sendLead({ ...d, notes: buildNotes(d) }); setState('done'); } catch {
      setState('idle');
      setError(es ? `No se pudo enviar. Escríbenos a ${SITE.email || 'david@loogolabs.com'}.` : `That didn’t go through. Email us at ${SITE.email || 'david@loogolabs.com'}.`);
    }
  };
  return { state, error, submit };
}

function Done({ t }) {
  return (
    <div className="hg-done" role="status">
      <h3>{t(['Got it. Want to pick a time now?', 'Recibido. ¿Quieres escoger una hora ya?'])}</h3>
      <p>{t(['David will answer by email. If you’d rather not wait, choose a spot on the calendar.', 'David te contesta por email. Si no quieres esperar, escoge un espacio en el calendario.'])}</p>
      <button type="button" className="hg-btn hg-btn--dark" onClick={openBooking}>{t(['Open the calendar', 'Abrir el calendario'])}</button>
    </div>
  );
}

function GamePlanPopup({ es, t, onClose }) {
  const [step, setStep] = React.useState(0);
  const [picks, setPicks] = React.useState([]);
  const ref = React.useRef(null);
  useFocusTrap(ref, true);
  const { state, error, submit } = useLeadForm(es, () => ['Game plan popup', ...picks.map((p, i) => `${QUIZ[i].q[0]} ${QUIZ[i].a[p][0]}`)].join('\n'));
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const item = QUIZ[step];
  return (
    <div ref={ref} className="hg-pop hg-glass" role="dialog" aria-modal="true" aria-labelledby="hg-pop-t">
      <button type="button" className="hg-pop__x" onClick={onClose} aria-label={t(['Close', 'Cerrar'])}>×</button>
      {state === 'done' ? <Done t={t} /> : (
        <>
          <h3 id="hg-pop-t">{item ? t(item.q) : t(['Where should David send your game plan?', '¿A dónde te escribe David?'])}</h3>
          {item ? item.a.map((a, i) => (
            <button key={a[0]} type="button" className="hg-opt" onClick={() => { setPicks((p) => [...p.slice(0, step), i]); setStep(step + 1); }}>{t(a)}</button>
          )) : (
            <form onSubmit={submit} noValidate className="hg-form">
              <label>{t(['Name', 'Nombre'])}<input name="name" autoComplete="name" required /></label>
              <label>Email<input name="email" type="email" inputMode="email" autoComplete="email" required /></label>
              {error && <p className="hg-err" role="alert">{error}</p>}
              <button className="hg-btn hg-btn--dark" disabled={state === 'busy'}>{state === 'busy' ? t(['Sending…', 'Enviando…']) : t(['Request my session', 'Pedir mi sesión'])}</button>
            </form>
          )}
          <div className="hg-bar" aria-hidden="true"><i style={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
        </>
      )}
    </div>
  );
}

function Home() {
  const es = useLang() === 'es';
  const t = (pair) => pair[es ? 1 : 0];
  const [tab, setTab] = React.useState(0);
  const [leads, setLeads] = React.useState(() => LEADS.map((l) => l[2]));
  const [built, setBuilt] = React.useState(0);
  const [pop, setPop] = React.useState(false);
  const [dock, setDock] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => { setMounted(true); }, []);
  const stepsRef = React.useRef(null);
  const contactRef = React.useRef(null);
  const tabRefs = React.useRef([]);
  const opener = React.useRef(null);
  const contact = useLeadForm(es, (d) => ['Homepage contact form', d.message.trim()].join('\n'));

  React.useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight;
      if (stepsRef.current) setBuilt([...stepsRef.current.children].filter((c) => c.getBoundingClientRect().top < h * 0.72).length);
      // The docked button shows after the hero and steps aside once the contact form is on screen.
      setDock(window.scrollY > h * 0.6 && (!contactRef.current || contactRef.current.getBoundingClientRect().top > h * 0.8));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  const openPop = (e) => { opener.current = e.currentTarget; setPop(true); };
  const closePop = React.useCallback(() => { setPop(false); setTimeout(() => opener.current && opener.current.focus({ preventScroll: true }), 0); }, []);
  const onTabKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: 3 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (tab + d) % 4; setTab(n); tabRefs.current[n].focus();
  };
  const s = SERVICES[tab];

  return (
    <main id="main" className="hg-home">
      <section className="hg-hero">
        <div>
          <h1>{t(['Marketing that brings them in. Systems that keep up.', 'Marketing que atrae clientes. Sistemas que les dan seguimiento.'])}</h1>
          <p>{t(['Loogo Labs is a marketing, automation and AI company in Orlando and Puerto Rico. We run your marketing, then build what comes after it: the follow-up, the reporting and the daily busywork.', 'Loogo Labs es una compañía de marketing, automatización e IA en Orlando y Puerto Rico. Manejamos tu marketing y construimos lo que viene después: el seguimiento, los reportes y el trabajo del día a día.'])}</p>
          <div className="hg-cta">
            <button type="button" className="hg-btn hg-btn--dark" onClick={openPop}>{t(['Book a Marketing Game Plan Session', 'Reserva tu Marketing Game Plan'])}</button>
            <button type="button" className="hg-btn hg-glass hg-cta__more" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>{t(['See what we do', 'Mira qué hacemos'])}</button>
          </div>
        </div>
        <LiquidMonogram />
      </section>

      <section className="hg-belt" aria-label={t(['Brands we have worked with', 'Marcas con las que hemos trabajado'])}>
        <ul>
          {[0, 1].map((k) => BELT.map((l) => (
            <li key={`${k}${l.name}`} aria-hidden={k ? 'true' : undefined}>
              <img src={l.src} alt={k ? '' : l.name} width={Math.round((l.w / l.h) * l.th)} height={l.th} loading="lazy" />
              {l.caption && <span aria-hidden="true">{l.caption}</span>}
            </li>
          )))}
        </ul>
      </section>

      <section id="services" className="hg-wrap">
        <div className="hg-head">
          <h2>{t(['More customers won’t fix a messy back office. We work on both.', 'Más clientes no arreglan un negocio desorganizado. Trabajamos los dos lados.'])}</h2>
          <p>{t(['Start with whatever hurts most. The four connect, so what we do first carries into what comes next.', 'Empieza por lo que más te duele. Las cuatro áreas se conectan, así que lo que hacemos hoy sirve para lo próximo.'])}</p>
        </div>
        <div className="hg-tabs hg-glass" role="tablist" aria-label={t(['Services', 'Servicios'])} style={{ '--t': tab, '--tx': tab % 2, '--ty': tab >> 1 }}>
          <i className="hg-tabs__thumb" aria-hidden="true" />
          {SERVICES.map((x, i) => (
            <button key={x.name[0]} type="button" role="tab" id={`hg-tab-${i}`} aria-controls="hg-panel" aria-selected={i === tab} tabIndex={i === tab ? 0 : -1}
              ref={(el) => { tabRefs.current[i] = el; }} onClick={() => setTab(i)} onKeyDown={onTabKey}>{t(x.name)}</button>
          ))}
        </div>
        <div className="hg-panel hg-glass" role="tabpanel" id="hg-panel" aria-labelledby={`hg-tab-${tab}`} key={tab}>
          <div><h3>{t(s.title)}</h3><p>{t(s.text)}</p></div>
          <ul>{s.list.map((x) => <li key={x[0]}>{t(x)}</li>)}</ul>
          <ol className="hg-flow">{s.flow.map((x, i) => <li key={x[0]} style={{ '--i': i }}>{t(x)}</li>)}</ol>
        </div>
      </section>

      <section className="hg-wrap hg-path">
        <div className="hg-path__side">
          <h2>{t(['From first call to a system that runs.', 'De la primera llamada a un sistema que funciona.'])}</h2>
          <div className="hg-mark hg-glass" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} className={i < built ? 'on' : ''} />)}</div>
        </div>
        <ol ref={stepsRef} className="hg-steps">
          {STEPS.map(([h, p]) => <li key={h[0]} className="hg-glass"><h3>{t(h)}</h3><p>{t(p)}</p></li>)}
        </ol>
      </section>

      <section className="hg-wrap">
        <div className="hg-plat hg-glass">
          <div className="hg-head">
            <h2>{t(['Your whole pipeline on one screen.', 'Tu negocio en una sola pantalla.'])}</h2>
            <p>{t(['Our own CRM holds your leads, quotes, projects and invoices together. We set it up around the way you already sell, so nobody gets left waiting for an answer.', 'Nuestro propio CRM junta prospectos, cotizaciones, proyectos y facturas. Lo montamos según cómo ya vendes, para que nadie se quede sin respuesta.'])}</p>
          </div>
          <div className="hg-board">
            {COLUMNS.map((c, i) => {
              const here = LEADS.map((l, j) => [l, j]).filter(([, j]) => leads[j] === i);
              return (
                <div key={c[0]} className="hg-col">
                  <b>{t(c)}<span>{here.length}</span></b>
                  {here.map(([l, j]) => (
                    <button key={j} type="button" className="hg-lead" onClick={() => setLeads((v) => v.map((x, k) => (k === j ? (x + 1) % 4 : x)))}>
                      {l[0]}<small>{t(l[1])}</small>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
          <div className="hg-plat__foot">
            <p>{t(['Sample leads. Tap one to move it along.', 'Prospectos de muestra. Toca uno para moverlo.'])}</p>
            <button type="button" className="hg-btn hg-btn--dark" onClick={openPop}>{t(['Ask for a walkthrough', 'Pide una demostración'])}</button>
          </div>
        </div>
      </section>

      <section className="hg-wrap hg-who">
        <blockquote>{t(['“I have spent my career building systems that make things actually get done. Loogo Labs is that applied to marketing.”', '“He dedicado mi carrera a construir sistemas que hacen que las cosas de verdad se hagan. Loogo Labs es eso aplicado al marketing.”'])}</blockquote>
        <div className="hg-who__id">
          <img src="/home/founder-440.jpg" alt={t(['David Selva, founder of Loogo Labs', 'David Selva, fundador de Loogo Labs'])} width="440" height="440" loading="lazy" />
          <p><b>David Selva</b><span>{t(['CEO and founder, Loogo Labs LLC. You work with him directly.', 'CEO y fundador, Loogo Labs LLC. Trabajas directo con él.'])}</span></p>
        </div>
        <ul>{BACKGROUND.map((b) => <li key={b[0]}>{t(b)}</li>)}</ul>
      </section>

      <section className="hg-wrap hg-ask">
        <h2>{t(['What people ask before they start.', 'Lo que todos preguntan antes de empezar.'])}</h2>
        <div>{FAQ.map(([q, a], i) => <details key={q[0]} className="hg-glass" open={i === 0 || undefined}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div>
      </section>

      <section className="hg-wrap" ref={contactRef}>
        <div className="hg-talk hg-glass">
          <div>
            <h2>{t(['What would you fix first?', '¿Qué quieres resolver primero?'])}</h2>
            <p>{t(['A couple of lines is plenty. David reads each message and answers by email.', 'Con un par de líneas basta. David lee cada mensaje y te contesta por email.'])}</p>
            <div className="hg-reach">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">{t(['Pick a time on the calendar', 'Escoge una hora en el calendario'])}</a>
              <a href="mailto:david@loogolabs.com">david@loogolabs.com</a>
              <a href={`tel:${SITE.tel}`}>{SITE.phone}</a>
            </div>
          </div>
          {contact.state === 'done' ? <Done t={t} /> : (
            <form className="hg-form" onSubmit={contact.submit} noValidate>
              <label>{t(['Name', 'Nombre'])}<input name="name" autoComplete="name" required /></label>
              <label>Email<input name="email" type="email" inputMode="email" autoComplete="email" required /></label>
              <label className="hg-form__full">{t(['Business', 'Negocio'])}<input name="company" autoComplete="organization" /></label>
              <label className="hg-form__full">{t(['What’s going on?', '¿Qué está pasando?'])}<textarea name="message" rows={3} /></label>
              {contact.error && <p className="hg-err hg-form__full" role="alert">{contact.error}</p>}
              <button className="hg-btn hg-btn--dark hg-form__full" disabled={contact.state === 'busy'}>{contact.state === 'busy' ? t(['Sending…', 'Enviando…']) : t(['Send it to David', 'Enviar a David'])}</button>
            </form>
          )}
        </div>
      </section>

      {/* On <body>, because the page transition wrapper is transformed and would trap position: fixed. */}
      {mounted && createPortal(
        <div className="hg-home">
          {!pop && <button type="button" className={`hg-dock hg-glass${dock ? ' on' : ''}`} onClick={openPop} tabIndex={dock ? 0 : -1} aria-hidden={!dock}>{t(['Build my game plan', 'Arma tu game plan'])}</button>}
          {pop && <GamePlanPopup es={es} t={t} onClose={closePop} />}
        </div>,
        document.body,
      )}
    </main>
  );
}

export default Home;
