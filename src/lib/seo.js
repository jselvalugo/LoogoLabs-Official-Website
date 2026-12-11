// Single source of truth for everything a crawler reads: the URL table, the
// per-route title/description, and the JSON-LD builders.
//
// This module is deliberately framework-free ESM so that two very different
// consumers can share it — the React app calls applyHead() on every client-side
// navigation, and scripts/generate-seo-assets.mjs imports the same functions at
// build time to write static HTML, the sitemap, and the feed. One definition,
// so the rendered page and the pre-rendered page can never disagree.

import { NICHE_QUIZZES } from './nicheQuizzes.js';
import { GROW_FAQ, SERVICE_AREA } from './content.js';
import { SERVICE_PACKAGES } from './servicePackages.js';
import { CITIES, CITY_BY_SLUG, cityPath, cityPageKey, citySlugFromPage } from './cfl.js';
import { localizePath, stripLang } from './lang.js';
import { metaEs } from './seo.es.js';
import { GROW_FAQ_ES } from './cfl.es.js';
import { BLOG_CATEGORIES, BLOG_CATEGORY_BY_SLUG, categoryPageKey, categoryPath, categorySlugFromPage } from './blogCategories.js';
import { TOOLS, TOOLS_BASE, TOOL_BY_PAGE, toolPath } from './tools.js';
import { VOICE_BASE, VOICE_CITIES, VOICE_CITY_BY_SLUG, voiceCityPath, voiceCityPageKey, voiceCitySlugFromPage } from './voiceCities.js';

export const SITE = {
  origin: 'https://www.loogolabs.com',
  name: 'Loogo Labs',
  legalName: 'Loogo Labs LLC',
  locale: 'en_US',
  lang: 'en',
  author: 'David Selva',
  founder: 'David Selva',
  email: 'david@loogolabs.com',
  // Public business phone. `phone` is how it's shown; `tel` is the dial string
  // used in tel: links (which Tag Manager matches for the phone-click
  // conversion) and in the schema.
  phone: '(407) 748-9150',
  tel: '+14077489150',
  // Public business mailing address, shown in the footer and the schema.
  address: {
    recipient: 'Loogo Labs LLC',
    streetAddress: '2875 S Orange Ave STE 500 #6412',
    addressLocality: 'Orlando',
    addressRegion: 'FL',
    postalCode: '32806-5471',
    addressCountry: 'US',
    countryName: 'United States',
  },
  logo: '/logo.png',
  ogImage: '/og-image-loogo-labs.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 628,
  blogImage: '/og-image-blog.jpg',
  themeColor: '#1a1f14',
  description:
    'Loogo Labs LLC is an AI marketing and automation company in Orlando, FL. Marketing strategy, content and social media, paid ads, websites, CRM and automation for small businesses and growing brands, in English and Spanish.',
  tagline: 'We plan your marketing. Then we build it.',
  // Profiles that corroborate the Organization entity. Add Instagram, LinkedIn
  // and the Google Business Profile URL here as they go live — each one should
  // be a page that actually loads, since a sameAs pointing somewhere dead is a
  // weak negative signal rather than a neutral one.
  // Canonical profile URLs only — no share or campaign parameters. The Instagram
  // link is commonly copied from a QR share as ...?igsi=…&utm_source=qr; those
  // identify the share, not the profile, and would make this a non-canonical URL
  // for something whose whole job is to be the profile's stable identity.
  sameAs: [
    'https://www.facebook.com/loogolabs',
    'https://www.instagram.com/loogolabs.fl',
    'https://www.linkedin.com/company/loogolabs/',
  ],
};

// Topics the business is an authority on. Feeds schema.org knowsAbout and the
// llms.txt key facts, so AI answer engines can match the entity to queries like
// "marketing agency in Orlando" or "local SEO in Central Florida".
export const KNOWS_ABOUT = [
  'Local SEO',
  'Google Business Profile optimization',
  'Reputation and review management',
  'Marketing automation',
  'CRM setup and management',
  'Lead follow-up and missed-call text-back',
  'AI voice agents and AI receptionists',
  'Facebook and Google Ads management',
  'Website design for local businesses',
];

export const url = (path = '/') => new URL(path, SITE.origin).href;

// ── URL table ────────────────────────────────────────────────────────────────
// `page` is the internal component key App.jsx switches on. Every indexable
// route gets exactly one canonical path, so a page can never be reachable at two
// URLs and split its own ranking signals.

export const ROUTES = [
  {
    page: 'Home',
    path: '/',
    title: `${SITE.name} | AI Marketing & Automation in Orlando, FL`,
    description: SITE.description,
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    page: 'Mission',
    path: '/mission',
    title: `Our Mission — Most Marketing Plans Never Get Built | ${SITE.name}`,
    description:
      'An agency writes the strategy, a developer waits for the spec, and months go by. Loogo Labs is one team that plans your marketing, then builds and runs the system that makes it work.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    page: 'Company',
    path: '/company',
    title: `Who We Serve — Our Clients | ${SITE.name}`,
    description:
      `The SaaS brands, creators and local businesses ${SITE.name} plans and builds marketing for, including Engentfy and Lugo’s Craft Distillery.`,
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    page: 'About',
    path: '/about',
    title: `About — Meet Founder ${SITE.founder} | ${SITE.name}`,
    description:
      `${SITE.name} is founded by ${SITE.founder}, a professional from Coamo, Puerto Rico with a background in CLM, government contracting, consulting, project management and marketing — now building in Celebration, Florida.`,
    priority: '0.5',
    changefreq: 'monthly',
  },
  {
    page: 'LoogoNews',
    path: '/loogonews',
    title: `Industry LoogoBlog — AI & Marketing Guides | ${SITE.name}`,
    description:
      'Practical guides to using AI in your marketing: content, ads, AI search, follow-up, AI assistants and tracking, for small business owners and marketers.',
    priority: '0.9',
    changefreq: 'daily',
    image: '/og-image-blog.jpg',
  },
  ...BLOG_CATEGORIES.map((c) => ({
    page: categoryPageKey(c.slug),
    path: categoryPath(c.slug),
    label: c.name,
    title: `${c.name}: Guides for Small Businesses | ${SITE.name}`,
    description: `${c.blurb} Practical guides from Industry LoogoBlog by ${SITE.legalName}.`,
    priority: '0.6',
    changefreq: 'weekly',
    image: '/og-image-blog.jpg',
  })),
  {
    page: 'GrowCFL',
    path: '/grow',
    label: 'Central Florida',
    title: `Central Florida Local SEO & Marketing Automation | ${SITE.name}`,
    description:
      'Local SEO, automated lead follow-up, and review generation for businesses in Orlando, Kissimmee, Celebration, and across Central Florida.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  ...CITIES.map((c) => ({
    page: cityPageKey(c.slug),
    path: cityPath(c.slug),
    label: `${c.name}, FL`,
    title: `${c.name}, FL Local SEO & Marketing Automation | ${SITE.name}`,
    description: `Local SEO, Google Business Profile, review automation, and instant lead follow-up for ${c.name} businesses. ${c.intro.split('. ')[0]}.`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  {
    page: 'AIVoice',
    path: '/ai-voice',
    title: `AI Voice Agents for Local Service Businesses | ${SITE.name}`,
    description:
      'An AI voice agent that answers every call, books the job, and never puts a customer on hold — set up and managed for local service businesses.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  ...VOICE_CITIES.map((c) => ({
    page: voiceCityPageKey(c.slug),
    path: voiceCityPath(c.slug),
    label: `AI Voice Agent — ${c.name}, FL`,
    title: `AI Voice Agent for ${c.name}, FL Businesses | ${SITE.name}`,
    description: `A 24/7 AI voice agent that answers, qualifies, and books calls for ${c.name} businesses in English and Spanish. ${c.intro.split('. ')[0]}.`,
    priority: '0.7',
    changefreq: 'monthly',
  })),
  {
    page: 'AIReceptionist',
    path: '/ai-receptionist',
    title: `AI Receptionist for Local Service Businesses | ${SITE.name}`,
    description:
      'A full-time AI receptionist that answers every call, books the appointment, and never calls out sick — for a fraction of what one payroll costs. Take the free 60-second fit check.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    page: 'ReputationAutopilot',
    path: '/reputation-autopilot',
    title: `Automated Review & Reputation Management | ${SITE.name}`,
    description:
      'Every completed job automatically becomes a review request — no spreadsheet, no sticky note, no forgetting. Take the free 60-second fit check.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    // Unlisted ad landing page: direct link only, kept out of nav, sitemap,
    // llms.txt and served noindex.
    page: 'BrandingFunnel',
    path: '/branding',
    title: `Logo & Brand Identity Design | ${SITE.name}`,
    description:
      'Custom logo, visual identity and brand guidelines for local businesses, ready to use everywhere. Take the free 60-second brand check.',
    priority: '0.1',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // Unlisted ad landing page, like /branding.
    page: 'BrandDesign',
    path: '/brand-design',
    title: `Logo & Brand Identity Design | ${SITE.name}`,
    description:
      'Custom logo, visual identity and brand guidelines for local businesses. Watch the intro, download pricing, and book a free brand call.',
    priority: '0.1',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // Unlisted ad landing page, like /brand-design.
    page: 'Consulting',
    path: '/consulting',
    title: `Growth Engine: 90-Day Meta and Google Ads Program | ${SITE.name}`,
    description:
      'The Loogo Labs Growth Engine: a 90-day program that builds, launches and scales your Meta and Google Ads system, from tracking to follow-up. 3 clients a quarter, by application.',
    priority: '0.1',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // Free 90-day Marketing Game Plan: the Letter and ads link here. Unlisted
    // like /consulting (no nav), but indexable.
    page: 'GamePlan',
    path: '/game-plan',
    title: `Free 90-Day Marketing Game Plan for Small Businesses | ${SITE.name}`,
    description:
      'A free 90-day marketing game plan: five foundation questions, three 30-day phases and a weekly rhythm. Get it tailored to your business on a free strategy call.',
    priority: '0.5',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // November 2026 offer: Meta + Google Ads set up and managed for $299/mo.
    // Ad landing page, unlisted like /game-plan (no nav).
    page: 'NovemberOffer',
    path: '/november-offer',
    title: `Meta & Google Ads Management, $299/mo November Offer | ${SITE.name}`,
    description:
      'This November, Loogo Labs sets up and manages your Meta and Google Ads for $299 a month. Setup included, month-to-month, conversion tracking and a plain-English monthly report.',
    priority: '0.3',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // December 2026 offer: Meta + Google Ads set up and managed for $299/mo.
    // Ad landing page, unlisted like /november-offer (no nav).
    page: 'DecemberOffer',
    path: '/december-offer',
    title: `Meta & Google Ads Management, $299/mo December Offer | ${SITE.name}`,
    description:
      'This December, Loogo Labs sets up and manages your Meta and Google Ads for $299 a month. Setup and tracking included, month-to-month, and a plain-English monthly report.',
    priority: '0.3',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // "Lanza Tu Ebook con IA": Spanish waitlist page for the live 4-week cohort,
    // landing page for the Meta ads in Latin America. Unlisted (no nav) and
    // Spanish only: lang overrides the head and <html lang>.
    page: 'LanzaTuEbook',
    path: '/lanza-tu-ebook',
    lang: 'es',
    title: `Lanza Tu Ebook con IA: tu primer producto digital en 30 días | ${SITE.name}`,
    description:
      'Programa en vivo de 4 semanas, en español: crea tu primer ebook con IA y ponlo a la venta con tu propia página. Para principiantes. Empieza el 12 de enero de 2027. Solo 12 cupos.',
    image: '/og-image-lanza-tu-ebook.jpg',
    priority: '0.3',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // Thank-you page after Stripe checkout for Lanza Tu Ebook con IA. Fires the
    // Purchase event. Unlisted and noindex: only buyers land here.
    page: 'LanzaTuEbookGracias',
    path: '/lanza-tu-ebook/gracias',
    lang: 'es',
    title: `¡Estás inscrito! Lanza Tu Ebook con IA | ${SITE.name}`,
    description: 'Gracias por inscribirte en Lanza Tu Ebook con IA. Estos son tus próximos pasos.',
    image: '/og-image-lanza-tu-ebook.jpg',
    priority: '0.1',
    changefreq: 'yearly',
    unlisted: true,
  },
  {
    // "Where are you losing revenue?" sales qualified lead funnel. Ad landing
    // page, unlisted like /november-offer (no nav).
    page: 'RevenueLeak',
    path: '/revenue-leak',
    title: `Where Are You Losing Revenue? 60-Second Revenue Leak Check | ${SITE.name}`,
    description:
      'Find where your business is losing revenue in 60 seconds: leads, follow-up, conversion, repeat customers or ad spend. Get your leak report and the fix.',
    priority: '0.3',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // The Loogo Labs Letter: monthly newsletter sign-up. Linked from social
    // bios, the email signature and outreach emails.
    page: 'Newsletter',
    path: '/newsletter',
    title: `The Loogo Labs Letter: Monthly Marketing Newsletter | ${SITE.name}`,
    description:
      'One email a month for small-business owners: what is working in marketing right now, an AI tool that saves hours, and one thing to fix this week. Free.',
    priority: '0.5',
    changefreq: 'monthly',
  },
  {
    page: 'Quizzes',
    path: '/quizzes',
    title: `Free Fit-Check Quizzes | ${SITE.name}`,
    description:
      'Quick, free quizzes that tell you whether a Loogo Labs system is a fit for your business — no call required to find out.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    page: 'Tools',
    path: TOOLS_BASE,
    label: 'Free tools',
    title: `Free Marketing Tools for Local Businesses | ${SITE.name}`,
    description:
      'Free tools for business owners: a Google review link and QR code generator, a missed call cost calculator and a UTM link builder. No sign-up, runs in your browser.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  ...TOOLS.map((t) => ({
    page: t.page,
    path: toolPath(t),
    label: t.title,
    title: `${t.title}: Free, No Sign-Up | ${SITE.name}`,
    description: t.description,
    priority: '0.7',
    changefreq: 'monthly',
  })),
  ...NICHE_QUIZZES.map((q) => ({
    page: q.page,
    path: q.path,
    label: q.label,
    title: `${q.label} — Free 60-Second Quiz | ${SITE.name}`,
    description: q.description,
    priority: '0.6',
    changefreq: 'monthly',
  })),
  {
    page: 'PressRelease',
    path: '/packages/press-release',
    title: `Press Release Writing & Distribution | ${SITE.name}`,
    description:
      'Press release writing and distribution to 350+ news sites, broadcast affiliate pages, and Google News. Fixed prices from $149.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    page: 'BrandPartners',
    path: '/packages/brand-partnerships',
    title: `Brand Partnerships — Marketing Strategy & AI Consulting | ${SITE.name}`,
    description:
      'Partner with Loogo Labs on marketing strategy and AI consulting. Custom-scoped engagements for brands — apply in a minute.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  ...SERVICE_PACKAGES.map((p) => ({
    page: p.page,
    path: p.path,
    title: `${p.metaTitle} | ${SITE.name}`,
    description: p.metaDescription,
    priority: '0.7',
    changefreq: 'monthly',
  })),
  {
    // Unlisted: shared by direct link only — kept out of nav, sitemap, llms.txt
    // and served noindex.
    page: 'ParkSupply',
    path: '/park-supply',
    title: `Park Supply — Pet Waste Stations & Dog Park Amenities | ${SITE.name}`,
    description:
      'Commercial pet waste stations, bags, signage, and dog park amenities for parks, HOAs, and developers. Build a line-item proposal and request a quote.',
    priority: '0.1',
    changefreq: 'monthly',
    unlisted: true,
  },
  {
    // Prompter for Creators: Loogo Labs LLC's iPhone teleprompter. Waitlist
    // funnel before launch; also the App Store marketing URL. English only.
    page: 'Prompter',
    path: '/prompter',
    title: 'Prompter for Creators: iPhone Teleprompter App | Join the Waitlist',
    description:
      'Never forget your lines again. Prompter for Creators scrolls your script under your iPhone camera so you keep eye contact. Join the waitlist for Legacy pricing.',
    priority: '0.6',
    changefreq: 'weekly',
    englishOnly: true,
    image: '/prompter/og-image.jpg',
  },
  {
    // App Store Support URL for Prompter for Creators.
    page: 'PrompterSupport',
    path: '/prompter/support',
    title: 'Prompter for Creators Support | Help and Contact',
    description:
      'Help for Prompter for Creators: recording, captions, the 30-Day Challenge, plans, restoring purchases, iCloud backup and how to contact support.',
    priority: '0.3',
    changefreq: 'monthly',
    englishOnly: true,
    image: '/prompter/og-image.jpg',
  },
  {
    // Privacy policy the Prompter app and its App Store listing link to.
    page: 'PrompterPrivacy',
    path: '/prompter/privacy',
    title: 'Prompter for Creators Privacy Policy',
    description:
      'Privacy policy for the Prompter for Creators iPhone app by Loogo Labs LLC. No tracking, no ads, no data collected. Your scripts and videos stay yours.',
    priority: '0.2',
    changefreq: 'yearly',
    englishOnly: true,
    image: '/prompter/og-image.jpg',
  },
  {
    // Digital Marketplace (Claude Skills + Digital Downloads). English only: no /es twin, no hreflang pair.
    page: 'Marketplace',
    path: '/marketplace',
    title: `Digital Marketplace | ${SITE.name}`,
    description:
      'Free Claude skills for your business, unlocked with just your email and new ones added daily: ad copy, content plans, launch playbooks and more. Plus eBooks, guides and templates.',
    priority: '0.6',
    changefreq: 'weekly',
    englishOnly: true,
    image: '/og-image-marketplace.jpg',
  },
  {
    // Post-purchase download page for paid marketplace skills. Never indexed.
    page: 'MarketplaceThankYou',
    path: '/marketplace/thank-you',
    title: `Your download | ${SITE.name}`,
    description: 'Download your Claude skill.',
    priority: '0.0',
    changefreq: 'yearly',
    unlisted: true,
  },
  {
    page: 'Privacy',
    path: '/privacy',
    title: `Privacy Policy | ${SITE.name}`,
    description: `How ${SITE.name} collects, uses, and protects the information you share with us.`,
    priority: '0.3',
    changefreq: 'yearly',
  },
  {
    page: 'Accessibility',
    path: '/accessibility',
    title: `Accessibility Statement | ${SITE.name}`,
    description: `How ${SITE.name} makes loogolabs.com usable for everyone, following WCAG 2.1 AA, and how to report a barrier.`,
    priority: '0.3',
    changefreq: 'yearly',
  },
  {
    page: 'Terms',
    path: '/terms',
    title: `Terms of Service | ${SITE.name}`,
    description: `The terms that govern your use of ${SITE.name} services and this website.`,
    priority: '0.3',
    changefreq: 'yearly',
  },
];

export const BLOG_BASE = '/news';
export const BLOG_INDEX = '/loogonews';

const BY_PAGE = new Map(ROUTES.map((r) => [r.page, r]));
const BY_PATH = new Map(ROUTES.map((r) => [r.path, r]));

// Trailing slashes and casing are the classic way one page ends up indexed as
// three. Normalise before anything else looks at a path.
export function normalizePath(pathname = '/') {
  let p = String(pathname).split('?')[0].split('#')[0].toLowerCase();
  if (!p.startsWith('/')) p = `/${p}`;
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p || '/';
}

/** Resolve a browser path to { page, slug }. Unknown paths return page 'NotFound'. */
export function routeForPath(pathname) {
  // /es/... is the Spanish twin of the same page: same key, different language.
  const p = normalizePath(stripLang(normalizePath(pathname)));
  if (p === '/admin') return { page: 'Admin', slug: null };
  // Category pages live under /news/category/… and are real routes, so they are
  // matched before the /news/<slug> post fallthrough.
  if (p.startsWith(`${BLOG_BASE}/category/`) && BY_PATH.has(p)) return { page: BY_PATH.get(p).page, slug: null };
  if (p.startsWith(`${BLOG_BASE}/`)) {
    const slug = p.slice(BLOG_BASE.length + 1);
    return slug ? { page: 'BlogPost', slug } : { page: 'LoogoNews', slug: null };
  }
  if (p === BLOG_BASE) return { page: 'LoogoNews', slug: null };
  const route = BY_PATH.get(p);
  if (route) return { page: route.page, slug: null };
  return { page: 'NotFound', slug: null };
}

// Pages that have a URL but are deliberately kept out of ROUTES, because they
// must never reach the sitemap or be pre-rendered as indexable.
const UNLISTED_PATHS = { Admin: '/admin' };

/** Canonical path for an internal page key. */
export function pathForPage(page, slug) {
  if (page === 'BlogPost' && slug) return `${BLOG_BASE}/${slug}`;
  return BY_PAGE.get(page)?.path ?? UNLISTED_PATHS[page] ?? '/';
}

export const routeMeta = (page) => BY_PAGE.get(page) ?? null;

// Pages that have a Spanish twin under /es: every listed route.
const ES_PATHS = new Set(ROUTES.filter((r) => !r.unlisted && !r.englishOnly).map((r) => r.path));

/**
 * An internal href in the given language: in Spanish, a link to a page with a
 * Spanish twin points at /es/…; anything else (posts, assets, English) is left
 * alone. Components render links through this so the pre-rendered Spanish HTML
 * and the first client render carry the same hrefs.
 */
export function localHref(href, lang) {
  if (lang !== 'es' || typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  const [path, rest = ''] = href.split(/(?=[?#])/);
  const p = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return ES_PATHS.has(p) ? `${localizePath(p, 'es')}${rest}` : href;
}

// ── Per-page head metadata ───────────────────────────────────────────────────

// Google truncates titles past ~60 characters. Drop the brand suffix (and, for
// very long titles, trim at a word boundary) rather than lose the keywords.
export const fitTitle = (title, max = 60) => {
  const t = String(title || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const bare = t.replace(/\s+\|\s+[^|]+$/, '');
  if (bare.length <= max) return bare;
  return `${bare.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:.—-]+$/, '')}…`;
};

const clamp = (text, max = 155) => {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  return `${s.slice(0, max - 1).replace(/[\s,;:.—-]+$/, '')}…`;
};

/** Head metadata for a static route, in English ('en') or Spanish ('es'). */
export function headForPage(page, lang = 'en') {
  const route = BY_PAGE.get(page);
  if (!route) {
    return {
      title: `Page not found | ${SITE.name}`,
      description: SITE.description,
      canonical: url('/'),
      robots: 'noindex, follow',
      ogType: 'website',
      image: url(SITE.ogImage),
      jsonLd: [],
    };
  }
  const es = lang === 'es' && !route.unlisted && !route.englishOnly ? metaEs(page) : null;
  return {
    lang: route.lang || (es ? 'es' : 'en'),
    title: fitTitle(es ? es.title : route.title),
    description: clamp(es ? es.description : route.description),
    canonical: url(es ? localizePath(route.path, 'es') : route.path),
    alternates: route.unlisted || route.englishOnly ? [] : alternatesFor(route.path),
    robots: route.unlisted ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    image: url(route.image || SITE.ogImage),
    jsonLd: route.unlisted ? [] : jsonLdForPage(page, es ? 'es' : 'en'),
  };
}

/** hreflang links pairing a page with its Spanish twin; English is the default. */
export const alternatesFor = (path) => [
  { hreflang: 'en', href: url(path) },
  { hreflang: 'es', href: url(localizePath(path, 'es')) },
  { hreflang: 'x-default', href: url(path) },
];

/** Head metadata for a single post. Accepts an API row or a content/posts.mjs entry. */
export function headForPost(post) {
  if (!post) {
    return {
      title: `Post not found | ${SITE.name}`,
      description: SITE.description,
      canonical: url(BLOG_INDEX),
      robots: 'noindex, follow',
      ogType: 'website',
      image: url(SITE.blogImage),
      jsonLd: [],
    };
  }
  return {
    title: fitTitle(`${post.title} | Industry LoogoBlog`),
    description: clamp(post.excerpt || SITE.description),
    canonical: url(`${BLOG_BASE}/${post.slug}`),
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'article',
    image: url(SITE.blogImage),
    article: {
      published: isoDate(post.published_at || post.publishedAt),
      modified: isoDate(post.updated_at || post.published_at || post.publishedAt),
      author: post.author || SITE.author,
      tags: splitTags(post.tags),
    },
    jsonLd: [blogPostingLd(post), breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Industry LoogoBlog', path: BLOG_INDEX },
      { name: post.title, path: `${BLOG_BASE}/${post.slug}` },
    ])],
  };
}

export const splitTags = (tags) =>
  String(tags || '').split(',').map((t) => t.trim()).filter(Boolean);

export function isoDate(value) {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

// ── JSON-LD ──────────────────────────────────────────────────────────────────

const postalAddressLd = () => {
  const { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } = SITE.address;
  return { '@type': 'PostalAddress', streetAddress, addressLocality, addressRegion, postalCode, addressCountry };
};

export const organizationLd = () => ({
  '@type': 'Organization',
  '@id': url('/#organization'),
  name: SITE.name,
  legalName: SITE.legalName,
  url: url('/'),
  logo: { '@type': 'ImageObject', url: url(SITE.logo) },
  image: url(SITE.ogImage),
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.tel,
  address: postalAddressLd(),
  founder: { '@type': 'Person', name: SITE.founder },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: SITE.email,
    telephone: SITE.tel,
    areaServed: 'US',
    availableLanguage: 'English',
  },
  areaServed: SERVICE_AREA.map((name) => ({ '@type': 'Place', name })),
  knowsAbout: KNOWS_ABOUT,
  slogan: SITE.tagline,
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
});

export const websiteLd = () => ({
  '@type': 'WebSite',
  '@id': url('/#website'),
  name: SITE.name,
  url: url('/'),
  description: SITE.description,
  inLanguage: SITE.lang,
  publisher: { '@id': url('/#organization') },
});

export const breadcrumbLd = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: url(c.path),
  })),
});

export const blogPostingLd = (post) => {
  const published = isoDate(post.published_at || post.publishedAt);
  return {
    '@type': 'BlogPosting',
    '@id': url(`${BLOG_BASE}/${post.slug}#article`),
    headline: post.title,
    description: post.excerpt || undefined,
    url: url(`${BLOG_BASE}/${post.slug}`),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url(`${BLOG_BASE}/${post.slug}`) },
    image: url(SITE.ogImage),
    inLanguage: SITE.lang,
    keywords: splitTags(post.tags).join(', ') || undefined,
    ...(published ? { datePublished: published } : {}),
    ...(isoDate(post.updated_at) ? { dateModified: isoDate(post.updated_at) } : published ? { dateModified: published } : {}),
    ...(post.word_count ? { wordCount: post.word_count } : {}),
    author: { '@type': 'Person', name: post.author || SITE.author },
    publisher: { '@id': url('/#organization') },
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by/4.0/',
  };
};

export const blogLd = (posts = []) => ({
  '@type': 'Blog',
  '@id': url(`${BLOG_INDEX}#blog`),
  name: 'Industry LoogoBlog',
  url: url(BLOG_INDEX),
  description: BY_PAGE.get('LoogoNews').description,
  inLanguage: SITE.lang,
  publisher: { '@id': url('/#organization') },
  blogPost: posts.slice(0, 20).map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    url: url(`${BLOG_BASE}/${p.slug}`),
    ...(isoDate(p.published_at || p.publishedAt) ? { datePublished: isoDate(p.published_at || p.publishedAt) } : {}),
  })),
});

export const faqLd = (entries = GROW_FAQ, path = '/grow') => ({
  '@type': 'FAQPage',
  '@id': url(`${path}#faq`),
  mainEntity: entries.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

// Modelled as a service-area business: the work is delivered to the client, not
// from a storefront. The address is the public business mailing address (no
// `geo` node — there is no storefront to locate); areaServed carries the
// geographic signal.
export const localBusinessLd = () => ({
  '@type': 'ProfessionalService',
  '@id': url('/grow#localbusiness'),
  name: `${SITE.name} — Central Florida`,
  url: url('/grow'),
  image: url(SITE.ogImage),
  address: postalAddressLd(),
  description:
    'Central Florida marketing agency based in Orlando: local SEO, marketing automation, AI voice agents, and reputation management for service businesses.',
  email: SITE.email,
  telephone: SITE.tel,
  knowsAbout: KNOWS_ABOUT,
  parentOrganization: { '@id': url('/#organization') },
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
  areaServed: SERVICE_AREA.map((name) => ({
    '@type': 'City',
    name,
    containedInPlace: { '@type': 'State', name: 'Florida' },
  })),
  priceRange: '$$',
});

// A city page describes the same business serving one city, so it points at the
// hub's LocalBusiness node instead of minting a second business entity.
export const cityServiceLd = (city) => ({
  '@type': 'Service',
  '@id': url(`${cityPath(city.slug)}#service`),
  name: `Local SEO & marketing automation in ${city.name}, FL`,
  serviceType: 'Local SEO and marketing automation',
  url: url(cityPath(city.slug)),
  description: city.intro,
  provider: { '@id': url('/grow#localbusiness') },
  areaServed: {
    '@type': 'City',
    name: city.name,
    containedInPlace: { '@type': 'AdministrativeArea', name: `${city.county}, Florida` },
  },
});

// Same business, one more service: points at the hub's LocalBusiness node.
export const voiceCityServiceLd = (city) => ({
  '@type': 'Service',
  '@id': url(`${voiceCityPath(city.slug)}#service`),
  name: `AI voice agent in ${city.name}, FL`,
  serviceType: 'AI voice agent and call answering',
  url: url(voiceCityPath(city.slug)),
  description: city.intro,
  provider: { '@id': url('/grow#localbusiness') },
  availableLanguage: ['English', 'Spanish'],
  areaServed: {
    '@type': 'City',
    name: city.name,
    containedInPlace: { '@type': 'AdministrativeArea', name: `${city.county}, Florida` },
  },
});

// A free tool page: a browser-based web app that costs nothing to use.
export const toolLd = (t, es = false) => ({
  '@type': 'WebApplication',
  '@id': url(`${es ? localizePath(toolPath(t), 'es') : toolPath(t)}#app`),
  name: es ? t.es.title : t.title,
  url: url(es ? localizePath(toolPath(t), 'es') : toolPath(t)),
  description: es ? t.es.description : t.description,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any (runs in the browser)',
  inLanguage: es ? 'es-US' : 'en-US',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': url('/#organization') },
});

/** The JSON-LD graph nodes a given static page should carry. */
export function jsonLdForPage(page, lang = 'en') {
  const es = lang === 'es';
  const crumbBase = { name: es ? 'Inicio' : 'Home', path: es ? '/es' : '/' };
  const loc = (path) => (es ? localizePath(path, 'es') : path);
  const route = BY_PAGE.get(page);
  const nodes = [];
  if (page === 'Home') {
    nodes.push({
      '@type': 'WebPage',
      '@id': url(`${loc('/')}#webpage`),
      url: url(loc('/')),
      name: es ? metaEs('Home').title : route.title,
      description: es ? metaEs('Home').description : route.description,
      inLanguage: es ? 'es-US' : 'en-US',
      isPartOf: { '@id': url('/#website') },
      about: { '@id': url('/#organization') },
    });
  } else if (route) {
    const citySlug = citySlugFromPage(page);
    const voiceSlug = voiceCitySlugFromPage(page);
    nodes.push(breadcrumbLd(citySlug
      ? [crumbBase, { name: es ? 'Florida Central' : 'Central Florida', path: loc('/grow') }, { name: CITY_BY_SLUG.get(citySlug).name, path: loc(route.path) }]
      : voiceSlug
        ? [crumbBase, { name: es ? 'Agentes de voz con IA' : 'AI Voice Agents', path: loc(VOICE_BASE) }, { name: VOICE_CITY_BY_SLUG.get(voiceSlug).name, path: loc(route.path) }]
        : categorySlugFromPage(page)
          ? [crumbBase, { name: 'Industry LoogoBlog', path: loc(BLOG_INDEX) }, { name: es ? BLOG_CATEGORY_BY_SLUG.get(categorySlugFromPage(page)).nameEs : BLOG_CATEGORY_BY_SLUG.get(categorySlugFromPage(page)).name, path: loc(route.path) }]
        : TOOL_BY_PAGE.has(page)
          ? [crumbBase, { name: es ? 'Herramientas gratis' : 'Free tools', path: loc(TOOLS_BASE) }, { name: es ? TOOL_BY_PAGE.get(page).es.short : TOOL_BY_PAGE.get(page).short, path: loc(route.path) }]
          : [crumbBase, { name: (es && metaEs(page)?.title.split(/ [|:] /)[0]) || route.label || route.page, path: loc(route.path) }]));
    if (TOOL_BY_PAGE.has(page)) {
      const t = TOOL_BY_PAGE.get(page);
      nodes.push(toolLd(t, es), faqLd(es ? t.faqEs : t.faq, loc(route.path)));
    }
    if (citySlug) nodes.push(cityServiceLd(CITY_BY_SLUG.get(citySlug)));
    if (voiceSlug) nodes.push(voiceCityServiceLd(VOICE_CITY_BY_SLUG.get(voiceSlug)));
  }
  if (page === 'GrowCFL') nodes.push(es ? faqLd(GROW_FAQ_ES, '/es/grow') : faqLd(), localBusinessLd());
  return nodes;
}

/** Wrap graph nodes in the @context envelope shared by every page. */
export const ldGraph = (nodes) => ({
  '@context': 'https://schema.org',
  '@graph': [organizationLd(), websiteLd(), ...nodes.filter(Boolean)],
});

// ── Runtime head updates ─────────────────────────────────────────────────────
// The pre-rendered HTML already carries the right tags for a cold load; this
// keeps them correct after a client-side navigation, which is what social
// scrapers and Googlebot's second render pass end up reading.

const HEAD_MARK = 'data-seo-managed';

function setMeta(attr, key, content) {
  if (typeof document === 'undefined') return;
  if (content == null || content === '') {
    document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
    return;
  }
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    el.setAttribute(HEAD_MARK, '');
    document.head.appendChild(el);
  }
  el.setAttribute('content', String(content));
}

export function applyHead(head) {
  if (typeof document === 'undefined' || !head) return;

  document.title = head.title;
  if (head.lang) document.documentElement.lang = head.lang;
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  (head.alternates || []).forEach(({ hreflang, href }) => {
    const el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', hreflang);
    el.setAttribute('href', href);
    el.setAttribute(HEAD_MARK, '');
    document.head.appendChild(el);
  });
  setMeta('name', 'description', head.description);
  setMeta('name', 'robots', head.robots);

  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute(HEAD_MARK, '');
    document.head.appendChild(link);
  }
  link.setAttribute('href', head.canonical);

  setMeta('property', 'og:type', head.ogType);
  setMeta('property', 'og:title', head.title);
  setMeta('property', 'og:description', head.description);
  setMeta('property', 'og:url', head.canonical);
  setMeta('property', 'og:image', head.image);
  setMeta('name', 'twitter:title', head.title);
  setMeta('name', 'twitter:description', head.description);
  setMeta('name', 'twitter:image', head.image);

  const a = head.article;
  setMeta('property', 'article:published_time', a?.published);
  setMeta('property', 'article:modified_time', a?.modified);
  setMeta('property', 'article:author', a?.author);
  document.head.querySelectorAll('meta[property="article:tag"]').forEach((el) => el.remove());
  (a?.tags || []).forEach((tag) => {
    const el = document.createElement('meta');
    el.setAttribute('property', 'article:tag');
    el.setAttribute('content', tag);
    el.setAttribute(HEAD_MARK, '');
    document.head.appendChild(el);
  });

  const existing = document.getElementById('ld-json');
  const script = existing || document.createElement('script');
  script.id = 'ld-json';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(ldGraph(head.jsonLd || []));
  if (!existing) document.head.appendChild(script);
}
