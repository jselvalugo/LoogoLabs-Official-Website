// Past paid skill orders (marketplace): verify the payment, deliver the skill.
//
//   GET /.netlify/functions/skill-order?buy=...                       -> 303 to the store (checkout retired)
//   GET /.netlify/functions/skill-order?session_id=cs_...            -> order status (JSON)
//   GET /.netlify/functions/skill-order?session_id=cs_...&download=1 -> the skill .zip
//
// The buyer lands on /marketplace/thank-you?session_id=... after paying through a
// Stripe Payment Link whose metadata carries the product `sku`. We fetch the
// session from Stripe server-side, so the browser can't fake a purchase, and only
// then decrypt the bundled file. Paid files are committed encrypted because the
// repository is public (see scripts/encrypt-paid-skill.mjs).
//
// Environment (Functions scope, secret):
//   STRIPE_SECRET_KEY     restricted key with Checkout Sessions: Read is enough
//   SKILL_ENCRYPTION_KEY  64 hex chars, the key used to encrypt the files
import { createDecipheriv } from 'node:crypto';
import saasLaunchPlaybook from '../lib/paid-skills/saas-launch-playbook.enc.js';
import { db } from '../lib/crm.js';
import { sendEmail, skillDownloadEmail } from '../lib/crm-email.js';


// ── Checkout (retired) ───────────────────────────────────────────────────────
// Every Claude skill is free with an email since Dec 2026 (see skill-unlock.js).
// Old buy links send people to the store; past orders below still download.
function retiredCheckout(req) {
  const url = new URL(req.url);
  const origin = /(^|\.)loogolabs\.com$/.test(url.hostname) ? 'https://www.loogolabs.com' : url.origin;
  return new Response(null, { status: 303, headers: { Location: `${origin}/marketplace?dept=skills`, 'Cache-Control': 'no-store' } });
}

// ── Order lookup & delivery ──────────────────────────────────────────────────
const CATALOG = {
  'saas-launch-playbook': {
    name: 'SaaS Launch Playbook',
    file: 'saas-launch-playbook.zip',
    payload: saasLaunchPlaybook,
  },
};

// A purchase link keeps working for this long, so buyers can re-download.
const DOWNLOAD_WINDOW_DAYS = 30;
const SUPPORT_EMAIL = 'david@loogolabs.com';

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});

function decrypt(payloadB64, keyHex) {
  const buf = Buffer.from(payloadB64, 'base64');
  const decipher = createDecipheriv('aes-256-gcm', Buffer.from(keyHex, 'hex'), buf.subarray(0, 12));
  decipher.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([decipher.update(buf.subarray(28)), decipher.final()]);
}

const maskEmail = (e) => {
  if (!e || !e.includes('@')) return null;
  const [u, d] = e.split('@');
  return `${u.slice(0, 2)}${'•'.repeat(Math.max(1, u.length - 2))}@${d}`;
};

// Email the buyer their download link the first time their order is confirmed.
// The row is claimed before sending and released if sending fails, so a refresh retries.
// Never blocks the download page: any problem is logged and the page still works.
async function emailDownloadOnce(session, item, url) {
  const to = session.customer_details?.email;
  if (!to) return false;
  const origin = /(^|\.)loogolabs\.com$/.test(url.hostname) ? 'https://www.loogolabs.com' : url.origin;
  try {
    const sql = db().sql;
    const claimed = await sql.unsafe(
      'INSERT INTO skill_order_emails (session_id, sku, email) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING session_id',
      [session.id, session.metadata.sku, to],
    );
    if (!claimed.length) return true; // already emailed
    try {
      const msg = skillDownloadEmail({
        name: item.name,
        link: `${origin}/marketplace/thank-you?session_id=${encodeURIComponent(session.id)}`,
        days: DOWNLOAD_WINDOW_DAYS,
      });
      await sendEmail({ to, replyTo: SUPPORT_EMAIL, ...msg });
      return true;
    } catch (err) {
      await sql.unsafe('DELETE FROM skill_order_emails WHERE session_id = $1', [session.id]).catch(() => {});
      throw err;
    }
  } catch (err) {
    console.error('skill-order: download email failed', err?.message || err);
    return false;
  }
}

export default async (req) => {
  if (req.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
  const url = new URL(req.url);
  if (url.searchParams.has('buy')) return retiredCheckout(req);
  const sessionId = url.searchParams.get('session_id') || '';
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(sessionId)) {
    return json({ status: 'invalid', message: 'This link is missing a valid order reference.' }, 400);
  }

  const stripeKey = Netlify.env.get('STRIPE_SECRET_KEY');
  const fileKey = Netlify.env.get('SKILL_ENCRYPTION_KEY');
  if (!stripeKey || !fileKey) {
    console.error('skill-order: missing STRIPE_SECRET_KEY or SKILL_ENCRYPTION_KEY');
    return json({ status: 'error', message: `Downloads are temporarily unavailable. Email ${SUPPORT_EMAIL} and we'll send your file.` }, 503);
  }

  let session;
  try {
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      headers: { Authorization: `Bearer ${stripeKey}` },
    });
    if (res.status === 404) return json({ status: 'not_found', message: 'We couldn\'t find this order.' }, 404);
    if (!res.ok) throw new Error(`Stripe ${res.status}`);
    session = await res.json();
  } catch (err) {
    console.error('skill-order: stripe lookup failed', err);
    return json({ status: 'error', message: `We couldn't confirm your order right now. Refresh in a minute, or email ${SUPPORT_EMAIL}.` }, 502);
  }

  const item = CATALOG[session.metadata?.sku];
  if (!item) return json({ status: 'not_found', message: 'This order isn\'t for a downloadable skill.' }, 404);
  if (session.status !== 'complete' || session.payment_status !== 'paid') {
    return json({ status: 'unpaid', message: 'This payment hasn\'t completed yet. If you were charged, refresh in a minute.' }, 402);
  }
  const ageDays = (Date.now() / 1000 - session.created) / 86400;
  if (ageDays > DOWNLOAD_WINDOW_DAYS) {
    return json({ status: 'expired', message: `This download link has expired. Email ${SUPPORT_EMAIL} with your receipt and we'll send a fresh one.` }, 410);
  }

  if (url.searchParams.get('download') !== '1') {
    const emailed = await emailDownloadOnce(session, item, url);
    return json({
      emailed,
      status: 'paid',
      sku: session.metadata.sku,
      name: item.name,
      email: maskEmail(session.customer_details?.email),
      expiresInDays: Math.max(0, Math.floor(DOWNLOAD_WINDOW_DAYS - ageDays)),
    });
  }

  let file;
  try {
    file = decrypt(item.payload, fileKey);
  } catch (err) {
    console.error('skill-order: decrypt failed', err);
    return json({ status: 'error', message: `Something went wrong preparing your file. Email ${SUPPORT_EMAIL} and we'll send it.` }, 500);
  }
  return new Response(file, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${item.file}"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
};
