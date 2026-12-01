// Enrollment details for "Lanza Tu Ebook con IA", shared by the landing page
// (/lanza-tu-ebook) and the thank-you page (/lanza-tu-ebook/gracias).
//
// Payments run through Stripe payment links on the Loogo Labs LLC account.
// Each link caps its own seats (Fundador 10, VIP 2) and sends the buyer back to
// /lanza-tu-ebook/gracias?plan=<id>&session_id=... after paying.
// To change a price, create a new price + link in Stripe and update it here.

export const START_LABEL = 'Martes 12 de enero de 2027 · 7:00 pm ET';
export const START_SHORT = 'Empieza el 12 de enero';
// January: ET is UTC-5, the same clock as Colombia, Perú and Ecuador; Argentina and Chile are UTC-3.
export const SCHEDULE = '4 martes seguidos a las 7:00 pm ET (7:00 pm en Colombia y Perú, 9:00 pm en Argentina y Chile)';
export const REFUND = 'Reembolso completo si lo pides antes de la segunda clase en vivo. Después de la segunda clase no hay reembolsos.';
export const CONTACT_EMAIL = 'david@loogolabs.com';

export const PLANS = {
  fundador: {
    id: 'fundador',
    name: 'Fundador',
    price: 297,
    seats: 10,
    link: 'https://buy.stripe.com/8x2cMYf606gQ8pBbGIa3u04',
  },
  vip: {
    id: 'vip',
    name: 'VIP',
    price: 797,
    seats: 2,
    link: 'https://buy.stripe.com/eVq5kw4rmeNm5dpeSUa3u05',
  },
};

export const TOTAL_SEATS = PLANS.fundador.seats + PLANS.vip.seats;

/** Stripe link with our session ID as client_reference_id, for attribution. */
export function checkoutUrl(plan, sessionId) {
  const url = new URL(PLANS[plan].link);
  if (sessionId && /^[A-Za-z0-9_-]{1,200}$/.test(sessionId)) url.searchParams.set('client_reference_id', sessionId);
  return url.toString();
}

// First class, for "add to calendar": Jan 12 2027, 7:00–8:30 pm ET = 00:00–01:30 UTC Jan 13.
export const CALENDAR_URL = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
  + '&text=' + encodeURIComponent('Lanza Tu Ebook con IA · Clase 1')
  + '&dates=20270113T000000Z/20270113T013000Z'
  + '&details=' + encodeURIComponent('Clase en vivo por Google Meet. El enlace llega por correo y WhatsApp antes de la clase.');
