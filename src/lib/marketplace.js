// Digital Marketplace catalog (Claude Skills + Digital Downloads).
//
// CLAUDE SKILLS ARE ALL FREE. Each one unlocks with an email address only, and
// the unlock form tells the visitor it also joins the monthly Loogo Labs
// newsletter (netlify/functions/skill-unlock.js adds the tags <slug>,
// "newsletter" and "marketplace" to the email list).
//
// ADDING A SKILL (the daily drop does exactly this):
//   1. Write marketplace/skills/<slug>/SKILL.md (plus any templates beside it).
//   2. Run `python3 scripts/build-skill-zips.py` to make public/skills/<slug>.zip.
//   3. Add an entry to SKILLS below with `added: 'YYYY-MM-DD'` and a `category`
//      from CATEGORIES (add a new category there if none fits).
// The SKILL.md preview in the store is picked up automatically from the folder.
//
// A skill with `soon: true` and an `eta` is listed with a "notify me" form
// (tags waitlist-<slug> + newsletter) until its file is added.

export const LAUNCHED = true;

const PREVIEW_KEY = 'll_marketplace_preview';
const PROD_HOSTS = ['loogolabs.com', 'www.loogolabs.com'];

/** True on localhost, Netlify deploy previews and branch deploys; false on loogolabs.com. */
export function isPreviewHost() {
  if (typeof window === 'undefined') return false;
  return !PROD_HOSTS.includes(window.location.hostname);
}

export function marketplaceEnabled() {
  if (LAUNCHED) return true;
  if (typeof window === 'undefined') return false;
  try {
    const q = new URLSearchParams(window.location.search).get('preview');
    if (q === '1') window.localStorage.setItem(PREVIEW_KEY, '1');
    if (q === '0') window.localStorage.removeItem(PREVIEW_KEY);
  } catch { /* storage blocked: fall through */ }
  if (isPreviewHost()) return true;
  try { return window.localStorage.getItem(PREVIEW_KEY) === '1'; } catch { return false; }
}

// Every marketplace/skills/<slug>/SKILL.md, keyed by slug, for the in-store preview.
const SOURCES = Object.fromEntries(
  Object.entries(import.meta.glob('../../marketplace/skills/*/SKILL.md', { query: '?raw', import: 'default', eager: true }))
    .map(([path, md]) => [path.split('/').slice(-2)[0], md.replace(/^---[\s\S]*?---\s*/, '')]),
);

export const CATEGORIES = ['All', 'Brand', 'Social', 'Paid ads', 'Conversion', 'Sales', 'Local', 'Agency', 'Strategy', 'Tracking', 'Email'];

export const SKILLS = [
  {
    slug: 'year-end-marketing-scorecard',
    name: 'Year-End Marketing Scorecard',
    category: 'Tracking',
    tier: 'free',
    added: '2026-12-13',
    leadMagnet: true,
    icon: 'PresentationChart',
    tagline: 'Know which channels earned their money this year, and where next year’s budget should go.',
    description:
      'Most owners end the year with a feeling about their marketing, not an answer. Hand Claude your ad exports, a spreadsheet or rough numbers and it builds a channel-by-channel scorecard (cost per lead, cost per customer, return on spend, profit after ad cost), gives every channel a Scale, Keep, Fix, Cut or Test verdict, finds the leaks, and works next year’s budget and Q1 plan back from your revenue goal. Every estimate is labeled, and nothing is invented.',
    outputs: [
      'Channel scorecard table plus CSV',
      'Scale / Keep / Fix / Cut / Test verdict for every channel',
      'Leaks and tracking fixes, most costly first',
      'Next year’s budget worked back from your goal',
      'Three Q1 bets with pass/fail numbers',
      'A one-page summary for your partner or bookkeeper',
    ],
    inside: ['SKILL.md with the full review method and a worked HVAC example', 'Blank scorecard template (scorecard-template.md)'],
    prompt: 'Here are our 2026 numbers from Google Ads, Meta and the CRM. What worked, what should we cut, and how do we hit $500K next year?',
  },
  {
    slug: 'brand-brain',
    name: 'Brand Brain',
    category: 'Brand',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    icon: 'Brain',
    tagline: 'Teach Claude your business once. Every output sounds like you after that.',
    description:
      'A five-minute guided interview (or paste your website and skip most of it). Claude captures your offer, customer, positioning, proof, voice, banned words, colors and call to action, saves it as a brand profile, and reads it before every marketing task so the first draft already sounds like your brand.',
    outputs: ['A reusable brand profile file', 'One-page positioning statement', 'Voice & tone guide with do/don’t examples', 'Three on-brand samples to check the voice'],
    prompt: 'Set up my Brand Brain. Here’s our website copy.',
  },
  {
    slug: 'ad-copy-workshop',
    name: 'Ad Copy Workshop',
    category: 'Paid ads',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    icon: 'Megaphone',
    tagline: 'Platform-ready ad copy in five angles, every line counted against the limit.',
    description:
      'Give Claude a product, an offer and an audience. It writes Meta, Google Search, LinkedIn and TikTok copy in distinct angles (pain, outcome, proof, objection, curiosity), counts every character against each platform’s limit, and ends with a testing plan.',
    outputs: ['Copy per platform and angle', 'Character counts on every line', '15 RSA headlines + 4 descriptions', 'A two-angle testing plan'],
    prompt: 'Write Meta and Google ads for our 14-day free trial. Audience: agency owners drowning in client reporting.',
  },
  {
    slug: 'campaign-brief-builder',
    name: 'Campaign Brief Builder',
    category: 'Strategy',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    icon: 'ClipboardText',
    tagline: 'Messy notes in, a one-page brief your whole team can work from out.',
    description:
      'Paste call notes, an email thread or a one-line idea. Claude turns it into a one-page brief (objective, audience, key message, channels, budget, KPIs, timeline, assets and risks), marks every assumption, and lists the open questions instead of guessing.',
    outputs: ['One-page campaign brief', 'KPI table with targets', 'Phased timeline', 'Open questions to send the client'],
    prompt: 'Here are my notes from today’s kickoff call. Turn them into a campaign brief.',
  },
  {
    slug: 'utm-tracking-plan',
    name: 'UTM & Tracking Plan',
    category: 'Tracking',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    icon: 'LinkSimple',
    tagline: 'One naming convention, a full link sheet, and the events worth tracking.',
    description:
      'Claude sets a clean UTM convention that lands traffic in the right GA4 channel, builds every tagged link as a table and CSV, lists the conversion events the campaign needs, and gives you a QA checklist before launch.',
    outputs: ['UTM naming convention', 'Tagged link sheet (CSV)', 'Conversion events map', 'Pre-launch QA checklist'],
    prompt: 'Build the UTMs for our November launch: Meta, Google, the newsletter and two partner posts.',
  },
  {
    slug: 'saas-email-sequences',
    name: 'SaaS Email Sequences',
    category: 'Email',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    icon: 'EnvelopeSimple',
    tagline: 'Onboarding, trial-to-paid and win-back flows built around activation.',
    description:
      'Claude builds lifecycle sequences around the one action that makes users stick: send timing, subject and preview lines, one CTA per email, and the rule for when each email should be skipped. It finishes with a build sheet for any email tool.',
    outputs: ['5-email onboarding or trial flow', 'Subject + preview text', 'Suppression rules', 'Build sheet for your ESP'],
    prompt: 'Write a 14-day trial-to-paid sequence. Activation is connecting the first ad account.',
  },
  {
    slug: 'saas-launch-playbook',
    name: 'SaaS Launch Playbook',
    category: 'Strategy',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    icon: 'RocketLaunch',
    tagline: 'Plan and run your launch with Claude, from positioning to the 90-day review.',
    description:
      'The launch process we run with clients, packaged as a skill. Claude diagnoses your launch, tells you whether your goal is reachable with your budget and team, then builds the plan: positioning, pricing, a dated calendar, launch day, ads, email and a scorecard. Every session ends with your next actions, and your progress carries over between sessions.',
    outputs: [
      'A verdict: can you hit your goal with this budget and team?',
      'Positioning, messaging and pricing decisions',
      'Launch model with an affordable cost per customer',
      'Dated launch calendar that skips holidays',
      'Launch-day runbook, ads, email and outreach plans',
      'Scorecard, weekly check-ins and a 30/60/90 review',
    ],
    inside: [
      '11 step-by-step modules, each explaining why it matters and the common mistakes',
      'Launch model and calendar calculators',
      '8 fill-in templates, including a company profile and a progress file',
      'Works on its own; pairs with the other free skills here',
    ],
    prompt: 'Use the SaaS Launch Playbook. We launch on March 10 and want 100 paying users by the end of April.',
  },
  {
    slug: 'content-engine',
    name: '30-Day Content Engine',
    category: 'Social',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    // Built and tested; goes live free once its zip is added to marketplace/skills (see top).
    soon: true,
    eta: 'December 2026',
    icon: 'CalendarBlank',
    tagline: 'A full month of posts, planned, written and ready to shoot.',
    description:
      'Claude plans 30 days of Reels, TikToks, carousels and stories around your content pillars, then writes every caption, carousel slide, story frame and shot list. One idea becomes several formats, and you get a batch-filming plan so a month of content takes one afternoon to shoot. English, Spanish or both.',
    outputs: [
      'A one-page strategy: monthly goal, pillars, weekly themes and key dates',
      'A branded Excel calendar with every post (opens in Google Sheets too)',
      'Every caption, hook and hashtag set, written in your brand voice',
      'Timed Reel/TikTok scripts with on-screen text and shot lists',
      'Carousel slide copy and story frames with stickers',
      'A batch-filming plan grouped by location and outfit',
    ],
    inside: [
      'A 7-step workflow from one round of questions to a finished month',
      'Pillar, format-mix and hook-style guides for any posting schedule',
      'An Excel calendar builder that checks pillar ratio, promo spacing, hooks and caption limits',
      'Post card, intake and filming-plan templates, plus a fully written example week',
      'Reads your free Brand Brain profile so every post sounds like you',
    ],
    prompt: 'Plan our December content. We post daily: Reels, carousels and stories.',
  },
  {
    slug: 'hook-script-lab',
    name: 'Hook & Script Lab',
    category: 'Social',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    soon: true,
    eta: 'December 2026',
    icon: 'FilmSlate',
    tagline: 'Scroll-stopping hooks and timed short-form scripts in minutes.',
    description:
      'Most videos are lost in the first two seconds. Claude writes ten or more hooks per idea across proven styles, scores them and picks three to test, then writes a timed 15, 30 or 60-second script with on-screen text, B-roll cues and a call to action. Works for talking-head, faceless and UGC videos.',
    outputs: ['Hook bank with a score on every hook', 'Timed scripts with on-screen text', 'B-roll and shot cues', 'A three-hook A/B test plan'],
    prompt: 'Give me hooks and a 30-second script about why most small businesses post and get no leads.',
  },
  {
    slug: 'ad-copy-studio',
    name: 'Ad Copy Studio',
    category: 'Paid ads',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    soon: true,
    eta: 'January 2027',
    icon: 'PenNib',
    tagline: 'Full ad sets for every platform, matched to your landing page.',
    description:
      'The next step up from the free Ad Copy Workshop. Claude builds complete, upload-ready ad sets for Meta, Google, TikTok and LinkedIn: three angles with five variants each, creative briefs for your designer, a check against every character limit, and flags on claims likely to get an ad rejected.',
    outputs: ['Upload-ready ad copy table', '3 angles × 5 variants', 'Creative briefs for images and video', 'Policy-risk flags before you launch'],
    prompt: 'Build a full Meta and Google ad set for our spring promo. Here’s the landing page.',
  },
  {
    slug: 'ads-performance-auditor',
    name: 'Ads Performance Auditor',
    category: 'Paid ads',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    soon: true,
    eta: 'January 2027',
    icon: 'ChartLineUp',
    tagline: 'See exactly what’s wasting your ad budget, and what to fix first.',
    description:
      'Export a report from Meta or Google Ads and Claude compares two periods, explains the few changes that matter, finds wasted spend (bad search terms, tired creatives, weak audiences), checks whether your conversion tracking can be trusted, and hands you a ranked fix list. It only reads. It never changes your account.',
    outputs: ['One-page account scorecard', 'Top five findings in plain English', 'Wasted-spend finder', 'Ranked, approval-ready fix list'],
    prompt: 'Audit last month’s Google Ads export against the month before.',
  },
  {
    slug: 'landing-page-audit',
    name: 'Landing Page Conversion Audit',
    category: 'Conversion',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    soon: true,
    eta: 'January 2027',
    icon: 'Browser',
    tagline: 'Turn more visitors into leads without paying for more traffic.',
    description:
      'Claude scores your page against a conversion checklist (headline clarity, offer, proof, friction, call to action, mobile layout and trust), then rewrites the weak sections and ranks A/B test ideas by likely impact. Checklists are tuned for local services, e-commerce, SaaS and coaching.',
    outputs: ['Scored page audit', 'Rewritten hero, call to action and key sections', 'Mobile and trust fixes', 'A ranked test backlog'],
    prompt: 'Audit our booking page. Lots of visits, very few calls.',
  },
  {
    slug: 'lead-follow-up',
    name: 'Lead Follow-Up Machine',
    category: 'Sales',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    soon: true,
    eta: 'February 2027',
    icon: 'ChatsCircle',
    tagline: 'Never lose another lead to slow follow-up.',
    description:
      'Leads go cold within minutes. Claude writes your instant reply and full follow-up sequence (day 1, 3, 7 and 14), plus no-show recovery and re-engagement messages for email, text and DMs, personalized to where each lead came from. It also writes ready replies to the objections you hear most.',
    outputs: ['Instant-reply and nurture sequences', 'Email, text and DM versions', 'No-show and win-back messages', 'Objection-handling replies'],
    prompt: 'Write follow-ups for leads from our website quote form.',
  },
  {
    slug: 'local-reputation',
    name: 'Local Reputation Booster',
    category: 'Local',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    soon: true,
    eta: 'February 2027',
    icon: 'Star',
    tagline: 'More five-star reviews and a Google profile that wins the map.',
    description:
      'Built for restaurants, distilleries, salons, contractors and clinics. Claude writes review-request messages, on-brand replies to good and bad reviews, four weeks of Google Business Profile posts, Q&A entries and an optimized description, and flags the gaps holding back your local ranking.',
    outputs: ['Review-reply library, including calm replies to bad reviews', 'Review-request texts, emails and QR card copy', 'Four weeks of profile posts', 'Local profile checklist'],
    prompt: 'Help us get more Google reviews and reply to this one-star review.',
  },
  {
    slug: 'prospect-outreach',
    name: 'Prospect & Outreach Builder',
    category: 'Sales',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    soon: true,
    eta: 'March 2027',
    icon: 'Crosshair',
    tagline: 'Find the right prospects and start real conversations.',
    description:
      'Claude defines your ideal customer, researches and qualifies a prospect list from public business information, and writes a personal four-touch sequence for email, LinkedIn and DMs, each opening with something useful for that prospect. It finishes with a call opener script.',
    outputs: ['Ideal customer profile sheet', 'Qualified prospect table', 'Personal four-touch sequences', 'Call opener script'],
    prompt: 'Find 20 HVAC companies in Orlando that would fit our service and write the outreach.',
  },
  {
    slug: 'report-proposal-pro',
    name: 'Client Report & Proposal Pro',
    category: 'Agency',
    tier: 'free',
    added: '2026-11-04',
    leadMagnet: true,
    soon: true,
    eta: 'March 2027',
    icon: 'FileText',
    tagline: 'Win the deal, then prove the results, in half the time.',
    description:
      'For agencies, consultants and freelancers. Claude turns discovery-call notes into a polished proposal with scope, timeline and three pricing tiers, and turns each month’s numbers into a client-ready report: wins, insights and next month’s plan in plain English, plus a summary email.',
    outputs: ['Proposal with Good / Better / Best pricing', 'Monthly client report and narrative', 'Executive summary email', 'Reusable branded templates'],
    prompt: 'Turn these call notes into a proposal for a three-month social media retainer.',
  },
];

export const skillSource = (slug) => SOURCES[slug] || '';
export const skillDownloadHref = (slug) => `/skills/${slug}.zip`;

// ── Digital Marketplace ──────────────────────────────────────────────────────
// The marketplace has two departments. Claude Skills are the SKILLS above.
// Digital Downloads are everyday products for regular buyers (eBooks, guides,
// templates, printables...). Add a download to DOWNLOADS below and it shows up
// in its category, in search and in the department counts automatically.
export const DEPARTMENTS = [
  {
    key: 'skills',
    name: 'Claude Skills',
    icon: 'Sparkle',
    blurb: 'Marketing playbooks Claude follows the same way every time.',
  },
  {
    key: 'downloads',
    name: 'Digital Downloads',
    icon: 'DownloadSimple',
    blurb: 'eBooks, guides, templates and printables, ready the moment you buy.',
  },
];

export const DOWNLOAD_CATEGORIES = [
  { key: 'ebooks', name: 'eBooks & Guides', icon: 'BookOpenText' },
  { key: 'templates', name: 'Templates & Planners', icon: 'Notebook' },
  { key: 'spreadsheets', name: 'Spreadsheets & Trackers', icon: 'Table' },
  { key: 'printables', name: 'Printables', icon: 'Printer' },
  { key: 'recipes', name: 'Recipes & Cookbooks', icon: 'CookingPot' },
  { key: 'courses', name: 'Mini Courses', icon: 'Student' },
];

// Digital downloads. One entry per product:
// {
//   slug: 'budget-planner',               // unique, lowercase, dashes
//   name: 'Monthly Budget Planner',
//   category: 'spreadsheets',             // a key from DOWNLOAD_CATEGORIES
//   format: 'Excel + PDF',                // shown on the card
//   price: 9.99,
//   buyUrl: 'https://buy.stripe.com/...', // Stripe Payment Link (delivery set up in Stripe)
//   cover: '/downloads/covers/budget-planner.png', // optional, 4:3 image in /public
//   tagline: 'One line: the result the buyer gets.',
//   description: 'Two or three sentences: the problem, and how this solves it.',
//   outputs: ['What you get, one line each'],
//   soon: true, eta: 'January 2027',      // optional: list it before it is ready (waitlist)
// }
export const DOWNLOADS = [];
