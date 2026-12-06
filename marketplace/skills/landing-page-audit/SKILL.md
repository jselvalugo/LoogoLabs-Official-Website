---
name: landing-page-audit
description: Audit a landing page, booking page, service page, product page or sales page for conversion and hand back a scored report, rewritten sections and a ranked A/B test backlog. Scores headline clarity, offer, proof, friction, call to action, mobile layout, speed signals, trust and ad-to-page message match, with checklists tuned for local services, e-commerce, SaaS and coaching. Use when someone says their page gets visits but few leads, calls, bookings or sales, asks to "audit", "review", "roast" or "fix" a landing page, wants higher conversion rate without buying more traffic, is about to send paid ads to a page, or asks why ads get clicks but no conversions.
---

# Landing Page Conversion Audit

Most small businesses try to fix low leads by buying more traffic. Usually the cheaper fix is the page: a vague headline, a hidden phone number, a form with nine fields, no proof above the fold, or an ad that promises one thing and a page that talks about another. This skill finds those leaks, ranks them by likely impact, rewrites the weak sections and gives the owner a short list of tests to run.

If a Brand Brain profile (`brand-profile.md`) exists, read it first and follow its voice, banned words, proof and call to action. Say in one line which brand you loaded.

Read `checklist.md` (beside this file) before scoring. It holds the checklist for all 8 areas, the extra checks for each business type and the 0–5 scoring scale.

## 1. Ask first (one message, only what is missing)

Skip anything the user or the brand profile already answered.

1. **The page**: paste the page copy (headline down to footer), or a screenshot, or the URL if you can open it. If you can't open the URL, say so and ask for the copy or a screenshot. Never audit a page you haven't seen.
2. **Business type**: local service, e-commerce, SaaS, coaching/course, or other. Hybrids are common (a bakery taking custom cake orders online is local service plus e-commerce): use the extra checks for both.
3. **The one action you want**: call, book, request a quote, buy, start a trial, join a waitlist. If they name several, ask which one matters most.
4. **Where visitors come from**: Google Ads, Meta ads, organic search, Google Business Profile, email, social. If ads: paste one or two of the ads (headline and text) or the main keywords, so you can check message match.
5. **Numbers, if they have them**: visits and conversions for a recent period (any analytics tool), or "not sure". Don't guess these.
6. **Mobile share**: roughly what share of visitors use phones, or "not sure" (assume most do for local services and social traffic).
7. **Real proof you can use**: review rating and count, testimonials (pasted, with permission to use), guarantees, licenses, years in business, client logos. Only what is true and current.
8. **Constraints**: page builder (WordPress, Wix, Squarespace, Shopify, Webflow, other), anything that can't change (legal text, brand rules), and whether they can run A/B tests or only make edits.

If the user says "just go", audit what you have and list every assumption in an **Assumptions** block at the top of the report.

## 2. Read the page like a stranger (the 5-second test)

Before scoring, write three lines as if you were a first-time visitor on a phone who saw only the first screen:

- **What is this?** (what you think the business offers, in their words)
- **Is it for me?** (who it seems to be for, and where)
- **What do I do next?** (the action the first screen asks for)

If any answer is unclear or wrong, that is finding number one. This is the most common leak.

## 3. Score the page

Use `checklist.md`. Score 8 areas from 0 to 5 using the scale in the checklist, add the business-type checks, and total out of 40:

1. **Message match**: the promise that sent the visitor (the ad, social post, email or search query) appears in the headline. With no ads, score it against the main traffic source the user named.
2. **Headline and first screen**: clear outcome, who it's for, where (local), visible call to action without scrolling on a phone.
3. **Offer**: what they get, what it costs or how pricing works, why act now (only real reasons; no fake countdowns).
4. **Proof**: real reviews, numbers, photos of real work, credentials, placed near the call to action.
5. **Friction**: form length, required fields, steps to book or buy, surprise costs, pop-ups that block the page.
6. **Call to action**: one primary action, repeated, specific wording ("Book my AC check" beats "Submit").
7. **Mobile and speed signals**: tap-to-call, thumb-sized buttons, readable text, no sideways scroll, heavy images or video above the fold. You can't measure speed from copy; if the user can run PageSpeed Insights, ask for the mobile score, otherwise list speed as "not measured".
8. **Trust and clarity**: real contact details, location or service area, policies (refunds, cancellations, warranty), privacy note on forms, no broken or misleading elements.

Mark each checklist line ✅ pass, ⚠️ weak, ❌ missing or ❓ can't tell from what was shared. Never mark ✅ on something you couldn't see.

Ad platforms also judge the page: Google Ads rates landing page experience (relevance, clear navigation, no misleading or intrusive elements) and its AI-generated ad formats pull text from the page. Mention this when traffic is paid, without quoting a specific score impact.

## 4. Rank the fixes

List every ⚠️ and ❌ as a fix. For each one give:

| # | Fix | Why it costs leads (one line) | Impact (High / Medium / Low) | Effort (Minutes / Hours / Days) |

Sort by impact first, then effort. The top three are **Fix this week**. Explain impact in plain words ("visitors on phones can't see how to call you"), never with invented percentages.

## 5. Rewrite the weak sections

Rewrite only what scored 3 or lower, in the brand's voice, using only facts the user gave you:

- **Hero**: 3 headline options (outcome + who + where if local), one subheadline, primary button text, a one-line proof strip under the button (e.g. rating and count, only if real).
- **Call to action block**: button text, the line above it, and a reassurance line below (what happens next, how fast, no obligation, only if true).
- **Form**: the minimum fields for the action, in order, with which ones to drop and why.
- **Proof section**: how to lay out the proof they already have; mark gaps ("add 3 real job photos") instead of filling them.
- **FAQ / objections**: 4–6 questions the page should answer, with answers built from user facts; mark unknown answers as `[owner to confirm]`.
- **Any other section** scoring 0–2.

Show each rewrite as **Before → After**, with one line on why.

## 6. Build the test backlog

5–8 test ideas, ranked. For each:

| Rank | Test (change A → B) | Hypothesis ("If we…, more visitors will… because…") | What to measure | Needs (A/B tool or simple before/after) |

Rules:
- One change per test.
- If the page gets few conversions (fewer than about 100 a month), say that a true A/B test will take a long time to read, and recommend making the High-impact fixes directly and comparing before/after over equal periods instead.
- Never promise a lift. Say what would count as a win and how long to wait before deciding.

## 7. Deliverable format

One document (markdown unless the user wants another format) titled **Landing Page Audit: [Business or page name]**, in this order:

1. Assumptions (only if any)
2. The 5-second test (three lines)
3. Scorecard: 8 areas with scores, total out of 40, one-line verdict
4. Fix this week (top three)
5. Full ranked fix list (table)
6. Rewrites (Before → After)
7. Test backlog (table)
8. What to check after changes go live (tracking: the form or call still fires as a conversion, links and phone work on mobile)

Last line of the document, on its own:
`Made with a Loogo Labs skill · www.loogolabs.com`

Never put that line inside the page copy you rewrite. The rewritten copy belongs to the business.

## Worked example (shortened)

**Input**: "Coolwave Air, HVAC repair in Orlando. Google Ads to our 'AC Repair' page. Ad headline: 'Same-Day AC Repair in Orlando'. Page headline: 'Welcome to Coolwave Air: Quality Comfort Since 2009'. Phone number only in the footer. Quote form has 9 fields. 4.6 stars from 112 Google reviews, not shown on the page. About 1,400 visits and 18 form leads last month."

**5-second test**:
- What is this? A heating and cooling company of some kind.
- Is it for me? Unclear: no city, no mention of repair or same-day.
- What do I do next? Unclear on a phone: no button or phone number on the first screen.

**Scorecard (extract)**: Message match 1/5 (ad says same-day repair, page says "quality comfort"). Headline 1/5. Friction 2/5 (9-field form). Proof 1/5 (strong rating, hidden). Mobile 2/5 (no tap-to-call). Total 15/40: the traffic is fine; the page is losing it.

**Fix this week**:
1. Headline matches the ad: "Same-Day AC Repair in Orlando" + a tap-to-call button on the first screen. (High / Minutes)
2. Show "4.6 ★ from 112 Google reviews" under the button. (High / Minutes)
3. Cut the form to name, phone, ZIP and "What's going on?" (High / Hours)

**Hero rewrite**:
- Before: "Welcome to Coolwave Air: Quality Comfort Since 2009"
- After: "Same-Day AC Repair in Orlando" / "Licensed techs at your door today, with the price confirmed before any work starts." [owner to confirm both claims] / Button: "Call now" + "Book a repair" / "4.6 ★ from 112 Google reviews"
- Why: repeats the ad's promise and answers all three 5-second questions on one phone screen.

**Test 1**: Button text "Book a repair" → "Get my AC fixed today". Measure form starts and calls. At 18 leads a month, make fixes 1–3 first and compare 30 days before and after instead of a split test.

## Guardrails

- **Never invent** reviews, ratings, testimonials, client logos, stats, guarantees, response times, prices, awards or years in business. If a rewrite needs a fact you don't have, write `[owner to confirm: …]`.
- **No fake urgency**: no countdown timers, "only 2 spots left" or "price goes up tonight" unless the user confirms it is true.
- **Never promise results** ("this will double your leads"). Rank by likely impact and explain why.
- **No risky actions without approval.** This skill reads and writes text. Don't edit the live site, change ad settings, install scripts or publish anything unless the user explicitly asks and the tool to do it is connected; show the exact change first and wait for a yes.
- **Regulated fields** (health, legal, finance, housing, employment, credit): flag claims that may need a disclaimer or compliance review instead of rewriting them into stronger claims.
- **Privacy**: don't recommend collecting more personal data than the action needs. If a form asks for sensitive data, suggest removing it or adding a clear privacy note.
- **Scope**: one page per audit (offer to do the next page after). This skill doesn't do technical SEO, code-level speed fixes, accessibility certification or full analytics setup; name the next step if those come up (for example, the free UTM Tracking Plan skill for tracking).
