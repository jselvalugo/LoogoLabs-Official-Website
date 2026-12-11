// Free Claude skill unlock (marketplace): one email in, the skill out.
//
//   POST /.netlify/functions/skill-unlock  { email, slug, website? }
//
// Every unlock adds the person to the email list with the tags
// [<slug>, "newsletter", "marketplace"]: the form tells them, before they
// submit, that unlocking joins the monthly Loogo Labs newsletter.
//
// Most skills live as public zips in /public/skills/<slug>.zip, and the
// response is JSON with the link. Skills that were once sold are committed
// encrypted (the repository is public), so for those the response is the
// decrypted .zip itself. `website` is a honeypot left empty by people.
//
// Environment (Functions scope, secret):
//   SKILL_ENCRYPTION_KEY  64 hex chars, only needed for the encrypted skills
import { createDecipheriv } from 'node:crypto';
import saasLaunchPlaybook from '../lib/paid-skills/saas-launch-playbook.enc.js';
import { json } from '../lib/crm.js';
import { CrmError } from '../lib/crm-records.js';
import { publicSubscribe } from '../lib/crm-marketing.js';

const ENCRYPTED = {
  'saas-launch-playbook': { file: 'saas-launch-playbook.zip', payload: saasLaunchPlaybook },
};
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+){0,8}$/;
const SUPPORT_EMAIL = 'david@loogolabs.com';

function decrypt(payloadB64, keyHex) {
  const buf = Buffer.from(payloadB64, 'base64');
  const decipher = createDecipheriv('aes-256-gcm', Buffer.from(keyHex, 'hex'), buf.subarray(0, 12));
  decipher.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([decipher.update(buf.subarray(28)), decipher.final()]);
}

export default async (req) => {
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  let body;
  try { body = await req.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
  if (body.website) return json({ ok: true });
  const slug = String(body.slug || '');
  if (!SLUG.test(slug) || slug.length > 60) return json({ error: 'Unknown skill' }, 400);

  try {
    await publicSubscribe({ email: body.email, tags: [slug, 'newsletter', 'marketplace'], source: 'marketplace' });
  } catch (err) {
    if (err instanceof CrmError) return json({ error: err.message }, err.status);
    console.error('skill-unlock: subscribe failed', err);
    return json({ error: 'Request failed' }, 500);
  }

  const enc = ENCRYPTED[slug];
  if (!enc) return json({ ok: true, download: `/skills/${slug}.zip` });

  const key = Netlify.env.get('SKILL_ENCRYPTION_KEY');
  if (!key) {
    console.error('skill-unlock: SKILL_ENCRYPTION_KEY missing');
    return json({ error: `Downloads are briefly unavailable. Email ${SUPPORT_EMAIL} and we'll send it.` }, 503);
  }
  try {
    return new Response(decrypt(enc.payload, key), {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${enc.file}"`,
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch (err) {
    console.error('skill-unlock: decrypt failed', err);
    return json({ error: `Something went wrong preparing your file. Email ${SUPPORT_EMAIL} and we'll send it.` }, 500);
  }
};
