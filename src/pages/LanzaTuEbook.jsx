import React from 'react';
import { ArrowRight, Check, Phone, VideoCamera, Sparkle, ShoppingCart, BookOpen, UsersThree, PlayCircle, FileText, Layout, Certificate, Crown, X } from '@phosphor-icons/react';
import { fireCustom } from '../components/funnel/ScrollFunnel';
import { getSessionId } from '../lib/sessionTracker';
import { trackLead, leadMeta, trackEvent } from '../lib/metaEvents';
import { getAttribution, gaLead, gaBeginCheckout } from '../lib/attribution';
import { useHref } from '../lib/i18n';
import { PLANS, TOTAL_SEATS, START_LABEL, START_SHORT, SCHEDULE, REFUND, CONTACT_EMAIL, checkoutUrl } from '../lib/lanzaTuEbook';
import '../styles/pages/lanza-tu-ebook.css';

// /lanza-tu-ebook: Spanish enrollment page for "Lanza Tu Ebook con IA", the live
// 4-week cohort where David teaches people to create and sell their first
// ebook with AI. Landing page for the Meta ads running in Latin America.
// Enrollment buttons go to Stripe payment links (src/lib/lanzaTuEbook.js); the
// questions form still creates a lead (source lanza_tu_ebook_waitlist) so the
// ads keep a Lead signal and David can answer doubts on WhatsApp.
// Earnings language: the page never promises income. Keep it that way.

const SOURCE = 'lanza_tu_ebook_waitlist';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEATS = TOTAL_SEATS;

const COUNTRIES = ['Colombia', 'Argentina', 'Bolivia', 'Chile', 'Costa Rica', 'Ecuador', 'El Salvador', 'Guatemala', 'Honduras', 'Nicaragua', 'Panamá', 'Paraguay', 'Perú', 'República Dominicana', 'Uruguay', 'Venezuela', 'Estados Unidos', 'Otro'];

const QUESTIONS = [
  { key: 'plan', label: '¿Qué plan te interesa?', options: ['Fundador', 'VIP', 'No sé'] },
];

const SIMPLE = [
  [VideoCamera, 'Aprende', '4 clases en vivo por Google Meet, en español.'],
  [Sparkle, 'Crea', 'Tu ebook con IA, con plantillas y prompts listos.'],
  [ShoppingCart, 'Vende', 'Tu propia página de venta y enlace de pago.'],
];

const WEEKS = [
  ['Semana 1', 'Encuentra tu idea', 'Eliges un tema que la gente ya busca y lo validas con personas reales antes de escribir.', 'Una idea validada y la promesa de tu ebook en una frase.'],
  ['Semana 2', 'Escribe y diseña con IA', 'Pasas del índice al borrador completo con IA, y lo conviertes en un PDF profesional.', 'Tu ebook escrito, con portada y diseño interior.'],
  ['Semana 3', 'Monta tu venta', 'Defines tu precio, publicas tu página de venta y conectas el pago con entrega automática.', 'Tu página publicada y una compra de prueba que funciona.'],
  ['Semana 4', 'Lánzalo', 'Armas tu plan de lanzamiento de 14 días y tus primeras publicaciones.', 'Tu calendario de lanzamiento y 10 piezas de contenido.'],
];

const INCLUDED = [
  [VideoCamera, 'Kickoff + 4 clases en vivo de 90 min', 'Por Google Meet, con preguntas en vivo.'],
  [PlayCircle, 'Grabaciones por 12 meses', 'Si no puedes llegar, ves la clase después.'],
  [BookOpen, 'Cuaderno de trabajo de 30 días', 'Tu guía paso a paso, semana por semana.'],
  [Sparkle, 'Biblioteca de prompts de IA', 'Para investigar, escribir, diseñar y vender.'],
  [Layout, 'Plantillas listas', 'Portada, diseño interior y página de venta.'],
  [FileText, 'Calendario de lanzamiento + 30 hooks', 'Qué publicar cada día de tu lanzamiento.'],
  [UsersThree, 'Grupo privado', 'Apoyo y preguntas durante todo el programa.'],
  [Certificate, 'Demo day y certificado', 'Presentas tu ebook al grupo y te gradúas.'],
];

const VIP = [
  '3 sesiones privadas 1:1 de 45 minutos',
  'Revisión completa de tu ebook con comentarios escritos',
  'Portada de tu ebook diseñada por Loogo Labs',
  'Configuramos juntos tu Stripe y la entrega automática',
  'Revisión de tu página de venta y tus primeras publicaciones',
  'Acceso prioritario por WhatsApp durante el programa',
  'Seguimiento 30 días después de graduarte',
];

const FOR_YOU = ['Sabes algo que otros quieren aprender: una receta, un oficio, una experiencia', 'Quieres crear algo propio en tus ratos libres', 'Nunca has creado un producto digital y quieres que alguien te guíe', 'Puedes dedicarle unas horas a la semana durante un mes'];
const NOT_FOR_YOU = ['Buscas dinero rápido sin trabajar', 'Quieres que alguien haga todo por ti (para eso existe el plan VIP, y aun así tú creas el contenido)', 'No puedes dedicarle tiempo durante las 4 semanas'];

const FAQ = [
  ['¿Cuánto dinero voy a ganar?', 'No te prometemos ingresos. Te enseñamos a crear y poner a la venta tu primer producto digital. Lo que vendas depende de tu tema, tu esfuerzo y tu promoción, y muchas personas no venden o venden poco al principio.'],
  ['¿Necesito experiencia o saber de tecnología?', 'No. El programa es para principiantes. Si sabes usar el correo y WhatsApp, puedes seguir las clases. Te mostramos cada herramienta en vivo.'],
  ['¿Qué pasa si no puedo llegar a una clase en vivo?', 'Cada clase queda grabada y la puedes ver durante 12 meses. Las preguntas las puedes dejar en el grupo privado.'],
  ['¿Qué herramientas voy a usar?', 'Una herramienta de IA para escribir, una herramienta de diseño para la portada y una plataforma de pagos para vender. Te mostramos opciones de bajo costo y cuándo vale la pena pagar.'],
  ['¿Cuándo empieza y en qué horario?', `El primer grupo empieza el martes 12 de enero de 2027. Las clases son ${SCHEDULE}, por Google Meet. Si no puedes llegar, la grabación queda disponible.`],
  ['¿Cómo pago?', 'Con tarjeta de crédito o débito a través de Stripe, una plataforma de pagos segura. El precio está en dólares (USD); tu banco hace la conversión a tu moneda. Recibes tu recibo por correo al instante.'],
  ['¿Y si no es lo que esperaba?', REFUND + ` Solo escríbenos a ${CONTACT_EMAIL}.`],
  ['¿Cuál es la diferencia entre Fundador y VIP?', 'Fundador incluye todo el programa en grupo. VIP incluye lo mismo, más sesiones privadas conmigo y ayuda directa con tu ebook, tu portada y tu configuración de pagos.'],
];

function goToCheckout(plan) {
  const p = PLANS[plan];
  fireCustom('FunnelCheckoutClick', { funnel: SOURCE, plan });
  trackEvent('InitiateCheckout', { content_name: `lanza_tu_ebook_${plan}`, value: p.price, currency: 'USD' });
  gaBeginCheckout(plan, p.price);
  window.location.href = checkoutUrl(plan, getSessionId());
}

function EnrollCard() {
  return (
    <div className="le-form le-enroll">
      <p className="le-form__kicker">Inscripciones abiertas · Solo {SEATS} cupos</p>
      <h2>Reserva tu lugar en el primer grupo</h2>
      <p className="le-enroll__date"><VideoCamera size={18} weight="bold" aria-hidden="true" />{START_LABEL}</p>
      <div className="le-tiers">
        <button type="button" className="le-tier" onClick={() => goToCheckout('fundador')}>
          <span className="le-tier__top"><strong>Fundador</strong><span className="le-tier__price">${PLANS.fundador.price}</span></span>
          <span className="le-tier__desc">El programa completo en grupo · {PLANS.fundador.seats} cupos</span>
          <span className="le-tier__cta">Inscribirme <ArrowRight size={16} weight="bold" aria-hidden="true" /></span>
        </button>
        <button type="button" className="le-tier le-tier--vip" onClick={() => goToCheckout('vip')}>
          <span className="le-tier__top"><strong><Crown size={18} weight="fill" aria-hidden="true" /> VIP</strong><span className="le-tier__price">${PLANS.vip.price}</span></span>
          <span className="le-tier__desc">Todo lo de Fundador + 3 sesiones 1:1 y ayuda directa · {PLANS.vip.seats} cupos</span>
          <span className="le-tier__cta">Inscribirme <ArrowRight size={16} weight="bold" aria-hidden="true" /></span>
        </button>
      </div>
      <p className="le-fine">Pago único en USD con tarjeta, seguro por Stripe. {REFUND}</p>
    </div>
  );
}

function QuestionsForm() {
  const [answers, setAnswers] = React.useState({ plan: '' });
  const [form, setForm] = React.useState({ fullName: '', email: '', phone: '', country: '' });
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const pick = (key, value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    fireCustom('FunnelQualifyAnswer', { funnel: SOURCE, question: key });
  };

  async function submit(e) {
    e.preventDefault();
    if (!answers.plan) { setError('Elige el plan que te interesa.'); return; }
    if (!form.fullName.trim() || !EMAIL_RE.test(form.email.trim())) { setError('Escribe tu nombre y un correo válido.'); return; }
    if (form.phone.replace(/\D/g, '').length < 8) { setError('Escribe tu WhatsApp con el código de tu país.'); return; }
    if (!form.country) { setError('Elige tu país.'); return; }
    setError(''); setBusy(true);
    const notes = ['Preguntas antes de inscribirse: Lanza Tu Ebook con IA (grupo enero 2027)',
      `País: ${form.country}`, `Plan de interés: ${answers.plan}`].join('\n');
    const metaId = trackLead({ content_name: SOURCE });
    gaLead(SOURCE);
    try {
      await fetch('/.netlify/functions/create-lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: form.fullName.trim(), email: form.email.trim(), phone: form.phone.trim(),
          company: form.country, source: SOURCE, notes, session_id: getSessionId(), attribution: getAttribution(),
          ...leadMeta(metaId),
        }),
      });
    } catch {
      // Non-blocking: the visitor still sees the confirmation.
    }
    setBusy(false);
    setDone(true);
  }

  if (done) {
    return (
      <div className="le-form le-form--done" role="status">
        <span className="le-done__icon"><Check size={26} weight="bold" /></span>
        <h2>¡Recibido!</h2>
        <p>Te escribo por WhatsApp en menos de un día hábil para resolver tus dudas. Esto no es una inscripción: tu cupo se reserva solo al pagar.</p>
        <div className="le-done__pay">
          <button type="button" className="le-btn" onClick={() => goToCheckout('fundador')}>Inscribirme como Fundador · ${PLANS.fundador.price}</button>
          <button type="button" className="le-btn le-btn--ghost" onClick={() => goToCheckout('vip')}>Inscribirme como VIP · ${PLANS.vip.price}</button>
        </div>
      </div>
    );
  }

  return (
    <form className="le-form" onSubmit={submit} noValidate>
      <p className="le-form__kicker">¿Tienes dudas? · No es el pago</p>
      <h2>Te respondo por WhatsApp</h2>
      <p className="le-fine le-fine--left">Este formulario solo envía tus preguntas. Para reservar tu cupo usa los botones de inscripción.</p>
      {QUESTIONS.map((q) => (
        <fieldset key={q.key} className="le-q">
          <legend>{q.label}</legend>
          <div className="le-opts">
            {q.options.map((o) => (
              <button key={o} type="button" aria-pressed={answers[q.key] === o} className={answers[q.key] === o ? 'is-on' : ''} onClick={() => pick(q.key, o)}>{o}</button>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="le-fields">
        <label>Nombre completo<input value={form.fullName} onChange={set('fullName')} autoComplete="name" placeholder="María Rodríguez" /></label>
        <label>Correo electrónico<input type="email" inputMode="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="maria@correo.com" /></label>
        <label>WhatsApp (con código de país)<input type="tel" inputMode="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="+57 300 123 4567" /></label>
        <label>País
          <select value={form.country} onChange={set('country')} autoComplete="country-name">
            <option value="">Elige tu país</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
      </div>
      {error && <p className="le-error" role="alert">{error}</p>}
      <button type="submit" className="le-btn le-btn--ghost" disabled={busy}>{busy ? 'Enviando…' : 'Enviar mis preguntas'} {!busy && <ArrowRight size={18} weight="bold" />}</button>
      <p className="le-fine">Al enviar aceptas recibir mensajes sobre el programa.</p>
    </form>
  );
}

export default function LanzaTuEbook() {
  const toHref = useHref();
  const formRef = React.useRef(null);
  const [formInView, setFormInView] = React.useState(true);

  React.useEffect(() => {
    const el = formRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toForm = () => {
    fireCustom('FunnelScrollToForm', { funnel: SOURCE });
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="le" lang="es">
      <header className="le-nav">
        <a href={toHref('/')} aria-label="Loogo Labs, inicio"><img src="/logo-horizontal-cream.svg" alt="Loogo Labs" className="le-nav__logo" /></a>
        <button type="button" className="le-nav__cta" onClick={toForm}>Inscribirme</button>
      </header>

      <section className="le-hero">
        <div className="le-hero__copy">
          <p className="le-pill">{START_SHORT} · Español · En vivo</p>
          <h1>¿Buscas un <em>ingreso extra?</em></h1>
          <p className="le-lede">Crea tu primer producto digital: un ebook con IA que puedes vender una y otra vez. Te guío en vivo, en 4 semanas.</p>
        </div>
        <div className="le-hero__trust">
          <ul className="le-chips">
            <li><Check size={16} weight="bold" aria-hidden="true" />Sin experiencia</li>
            <li><Check size={16} weight="bold" aria-hidden="true" />Sin inventario</li>
            <li><Check size={16} weight="bold" aria-hidden="true" />Clases grabadas</li>
            <li><Check size={16} weight="bold" aria-hidden="true" />Grupo privado</li>
          </ul>
          <div className="le-host">
            <img src="/founder-david-selva.jpg" alt="David Selva" width="72" height="72" />
            <p><strong>David Selva</strong><span>Tu instructor · CEO &amp; Founder, Loogo Labs LLC</span></p>
          </div>
        </div>
        <div className="le-hero__form" id="inscripcion" ref={formRef}>
          <EnrollCard />
        </div>
      </section>

      <section className="le-section" aria-labelledby="le-simple">
        <p className="le-kicker">Así de simple</p>
        <h2 id="le-simple">Créalo una vez. <em>Véndelo siempre.</em></h2>
        <ol className="le-simple">
          {SIMPLE.map(([Icon, t, d], i) => (
            <li key={t}>
              <span className="le-simple__icon"><Icon size={30} weight="bold" aria-hidden="true" /></span>
              <span className="le-simple__n">Paso {i + 1}</span>
              <strong>{t}</strong>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="le-section le-section--alt" aria-labelledby="le-weeks">
        <p className="le-kicker">El programa</p>
        <h2 id="le-weeks">Lo que haces cada semana</h2>
        <p className="le-sub">Empezamos con una sesión de bienvenida, tenemos 4 clases en vivo y cerramos con un demo day donde presentas tu ebook terminado.</p>
        <div className="le-weeks">
          {WEEKS.map(([w, t, d, out], i) => (
            <article key={w} className="le-week">
              <span className="le-week__num">{i + 1}</span>
              <p className="le-week__label">{w}</p>
              <h3>{t}</h3>
              <p>{d}</p>
              <p className="le-week__out"><Check size={16} weight="bold" aria-hidden="true" /><span><strong>Terminas con:</strong> {out}</span></p>
            </article>
          ))}
        </div>
        <button type="button" className="le-btn le-btn--mid" onClick={toForm}>Inscribirme <ArrowRight size={18} weight="bold" /></button>
      </section>

      <section className="le-section" aria-labelledby="le-incl">
        <p className="le-kicker">Todo lo que incluye</p>
        <h2 id="le-incl">Dos formas de unirte</h2>
        <div className="le-plans">
          <article className="le-plan">
            <p className="le-plan__name">Fundador <span className="le-plan__price">${PLANS.fundador.price}</span></p>
            <p className="le-plan__desc">El programa completo en grupo. {PLANS.fundador.seats} cupos.</p>
            <ul className="le-incl">
              {INCLUDED.map(([Icon, t, d]) => (
                <li key={t}><Icon size={24} weight="duotone" aria-hidden="true" /><span><strong>{t}</strong><small>{d}</small></span></li>
              ))}
            </ul>
            <button type="button" className="le-btn le-plan__btn" onClick={() => goToCheckout('fundador')}>Inscribirme como Fundador <ArrowRight size={18} weight="bold" /></button>
          </article>
          <article className="le-plan le-plan--vip">
            <p className="le-plan__name"><Crown size={22} weight="fill" aria-hidden="true" /> VIP <span className="le-plan__price">${PLANS.vip.price}</span></p>
            <p className="le-plan__desc">Todo lo de Fundador, más ayuda directa conmigo. Solo {PLANS.vip.seats} cupos.</p>
            <ul className="le-vip">
              {VIP.map((t) => <li key={t}><Check size={18} weight="bold" aria-hidden="true" />{t}</li>)}
            </ul>
            <button type="button" className="le-btn le-plan__btn" onClick={() => goToCheckout('vip')}>Inscribirme como VIP <ArrowRight size={18} weight="bold" /></button>
          </article>
        </div>
        <p className="le-note">Pago único en USD. {REFUND}</p>
      </section>

      <section className="le-section le-section--alt" aria-labelledby="le-fit">
        <h2 id="le-fit">¿Es para ti?</h2>
        <div className="le-fit">
          <div className="le-fit__col">
            <h3>Es para ti si…</h3>
            <ul>{FOR_YOU.map((t) => <li key={t}><Check size={18} weight="bold" aria-hidden="true" />{t}</li>)}</ul>
          </div>
          <div className="le-fit__col le-fit__col--no">
            <h3>No es para ti si…</h3>
            <ul>{NOT_FOR_YOU.map((t) => <li key={t}><X size={18} weight="bold" aria-hidden="true" />{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="le-section" aria-labelledby="le-me">
        <div className="le-me">
          <img src="/founder-david-selva.jpg" alt="David Selva" width="380" height="380" loading="lazy" />
          <div>
            <p className="le-kicker">Tu instructor</p>
            <h2 id="le-me">Hola, soy David Selva.</h2>
            <p>Soy CEO y fundador de Loogo Labs LLC, una empresa de marketing, IA y automatización con base en Orlando y Puerto Rico. Estudié mercadeo en la Universidad de Puerto Rico y trabajo todos los días ayudando a negocios a crecer con IA.</p>
            <p>Yo mismo creo y vendo ebooks y guías digitales con el método que te voy a enseñar. En este programa te muestro, en vivo y en español, cada paso que sigo: desde elegir el tema hasta publicar la página de venta.</p>
          </div>
        </div>
      </section>

      <section className="le-section" aria-labelledby="le-ask" id="preguntas">
        <div className="le-ask">
          <div>
            <p className="le-kicker">Antes de inscribirte</p>
            <h2 id="le-ask">¿Tienes preguntas?</h2>
            <p>Déjame tu WhatsApp y te escribo para ayudarte a elegir el plan y ver si el programa es para ti.</p>
          </div>
          <QuestionsForm />
        </div>
      </section>

      <section className="le-section le-section--alt" aria-labelledby="le-faq">
        <h2 id="le-faq">Preguntas frecuentes</h2>
        <div className="le-faq">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="le-final">
        <h2>Tu primer producto digital, <em>en 30 días.</em></h2>
        <p>{START_LABEL}. Solo {SEATS} cupos en el primer grupo.</p>
        <button type="button" className="le-btn le-btn--inline" onClick={toForm}>Inscribirme <ArrowRight size={18} weight="bold" /></button>
      </section>

      <footer className="le-footer">
        <p className="le-disclaimer">Programa educativo. Loogo Labs LLC no garantiza ventas ni ingresos. Los resultados dependen de tu tema, tu esfuerzo, tu promoción y otros factores. Muchas personas no venden o venden poco al principio.</p>
        <div className="le-footer__links">
          <span>© {new Date().getFullYear()} Loogo Labs LLC</span>
          <a href="tel:+14077489150"><Phone size={14} weight="bold" aria-hidden="true" /> (407) 748-9150</a>
          <a href={toHref('/privacy')}>Privacidad</a>
          <a href={toHref('/terms')}>Términos</a>
          <a href={toHref('/accessibility')}>Accesibilidad</a>
        </div>
      </footer>

      <div className={`le-sticky${formInView ? '' : ' is-shown'}`} aria-hidden={formInView}>
        <div><strong>Desde ${PLANS.fundador.price}</strong><span>{START_SHORT} · {SEATS} cupos</span></div>
        <button type="button" className="le-btn" onClick={toForm} tabIndex={formInView ? -1 : 0}>Inscribirme</button>
      </div>
    </main>
  );
}
