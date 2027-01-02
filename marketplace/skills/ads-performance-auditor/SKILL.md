---
name: ads-performance-auditor
description: Audit a Meta Ads or Google Ads export by comparing two periods, explaining the few changes that matter, finding wasted spend (bad search terms, tired creatives, weak audiences or placements), checking whether conversion tracking can be trusted, and producing a one-page scorecard plus a ranked, approval-ready fix list. Use when someone shares an ads report or CSV and asks "what's wrong with my ads", "where is my budget going", "why did my cost per lead go up", "audit my Google/Meta account", or wants a month-end or post-holiday ads review. Read-only: it never changes the ad account.
---

# Ads Performance Auditor

Turn a raw Meta Ads or Google Ads export into a plain-English answer to three questions:
**What changed? Where is money being wasted? What should I fix first?**

This skill only reads. It never edits, pauses, launches or changes anything in an ad account, even if an ads connector is available. Every recommendation is a draft the owner approves and applies.

If a Brand Brain profile (`brand-profile.md`) exists, read it first: it tells you the offer, the customer, the call to action and the words to avoid, which makes the creative and search-term judgments sharper.

## 1. Ask first (one message, skip what the user already gave)

1. **Platform and files.** Which platform(s)? Ask for exports covering **two periods of the same length** (e.g. last 30 days vs the 30 days before, or November vs October). Best files, in order of usefulness:
   - Google Ads: Campaigns, Ad groups, Search terms, Ads/Assets, Keywords; plus Conversions (Goals > Summary) if they can.
   - Meta Ads: Campaigns, Ad sets, Ads, with breakdowns by placement and age/gender if they can. Include Frequency, Results, Cost per result, Link clicks, CTR, CPM.
   - A screenshot of the table is acceptable if they cannot export; say that a CSV gives a better audit.
2. **The one result that pays the bills.** A lead form, a booked call, a phone call, a purchase? What is a good cost for it (target cost per lead or target ROAS)? If they don't know, ask what a customer is worth and what share of leads become customers, then work it out together (see section 4).
3. **What changed recently.** Budget changes, new ads, new landing page, website rebuild, promo start or end dates, holiday closures, tracking changes. Changes explain most swings.
4. **Anything off limits.** Brand campaigns they will never pause, locations they must cover, ads a client insists on.

If the user just wants a quick look, proceed with what you have and list what's missing under "What I couldn't check".

## 2. Prepare the data

- Read each file. Identify the platform, the date range, the currency and the level (campaign, ad set, ad, search term). Map column names with `column-guide.md` beside this file.
- **Never mix a partial period with a full one.** If the current period is still in progress, or ended in the last 3 days, say conversions may still be arriving and compare like for like.
- Normalize: spend, impressions, clicks, CTR, CPC, CPM, conversions (the primary result only), cost per result, conversion rate, revenue/ROAS if present, frequency (Meta).
- Recompute ratios from totals (e.g. CTR = clicks / impressions), never average the percentages in the rows.
- Note any rows that look broken: spend with zero impressions, conversions larger than clicks, a result column that mixes different events.

## 3. Run the checks, in this order

Tracking first: if the conversions can't be trusted, every other finding is weaker.

### A. Can the conversion numbers be trusted? (Tracking)
Flag any of these:
- Conversions counted on a page view or click instead of the real lead/purchase, or several events counted as one "Result".
- Conversions > clicks, or conversion rate wildly above the account's own history (often double-firing tags or a "thank you" page that loads twice).
- A sudden drop to near zero on a specific date (a site rebuild, a form change, consent banner, tag removed).
- Google: more than one primary conversion action counting the same lead, or "Every" counting for leads where "One" fits.
- Meta: optimizing for an event that rarely fires, or results that don't match the CRM or inbox.
Give a verdict: **Trustworthy / Probably OK, verify / Not trustworthy yet**. If "Not trustworthy yet", say so at the top of the scorecard and frame cost-per-result findings as provisional.

### B. What changed between the periods? (Change explanation)
- Build a period-over-period table for the account and each campaign: spend, results, cost per result, CTR, CPM or CPC, conversion rate.
- Break the cost-per-result change into its drivers: **cost per click (or CPM) moved, click-through moved, or conversion rate moved.** Say which one did most of the work.
- Tie the swing to something real where you can: a budget change, a new ad, the holiday auction, a landing page change. If you cannot tie it to anything, say "cause unknown" rather than guess.
- Only report changes that matter: bigger than about 20% **and** on meaningful volume. Ignore noise from rows with a handful of clicks.

### C. Where is money being wasted? (Wasted-spend finder)
Report each with the spend involved in the period.
- **Google search terms:** terms that spent more than ~2× the target cost per lead with zero conversions; obvious wrong intent (jobs, free, DIY, "how to", competitors' support lines, wrong city, wrong service). Group them by theme. Mark each "wrong intent" (safe negative) or "low performer, keep watching". Never recommend a negative from one bad search alone, and check it won't block a good keyword.
- **Tired creatives (Meta):** prospecting frequency above ~3, or CTR down and cost per result up two weeks running; ads past their peak.
- **Weak audiences or placements:** ad sets, placements or age groups with spend and no results, or cost per result more than ~2× the account average on meaningful spend.
- **Structure leaks:** prospecting and retargeting overlapping; several ad sets competing with tiny budgets; Search campaigns running on Display or Search Partners at a small budget; broad match without smart bidding and conversion volume behind it.
- **Budget mismatch:** the best campaign limited by budget while a weaker one spends freely.

### D. What's working? (Protect list)
List the 1–3 campaigns, ads, search terms or audiences producing results at or under target. These are things **not** to touch this month. Edits reset what the platform has learned.

## 4. Work out the target if the user doesn't have one

Max cost per lead = value of a customer × share of leads that become customers × the share of that value they're willing to spend on marketing.
Example: a $6,000 job, 1 in 5 leads close, willing to spend 30% of a job to win it → 6,000 × 0.2 × 0.3 = **$360 per lead max**. Show the arithmetic and label the inputs as the user's, not yours.

## 5. Deliverables (in this order, in one document)

1. **One-page scorecard**
   - Header: business, platform(s), the two periods compared, currency.
   - Tracking verdict (from 3A) in one line.
   - Table: metric | previous | current | change | status (On target / Watch / Problem). Metrics: spend, results, cost per result, conversion rate, CTR, CPC or CPM, ROAS if available, frequency (Meta).
   - A three-sentence headline: what happened, why, and the single most important fix.
2. **Top five findings in plain English.** Each one: what we saw (with the numbers), why it matters (money or leads), how sure we are (High / Medium / Low, and why).
3. **Wasted-spend table:** item | platform | spend this period | results | why it's waste | suggested action | confidence.
   Total the wasted spend, and say clearly it's an estimate of spend that produced no results, not a guaranteed saving.
4. **Ranked fix list (approval-ready).** Use `fix-list-template.md`. Rank by money at stake × confidence ÷ effort. For each fix: the exact change, where to make it, expected effect, risk, how to measure it, and when to judge it. Respect the change-safety rules below.
5. **Protect list:** what is working and should be left alone.
6. **What I couldn't check:** missing files, short date ranges, columns that weren't in the export.

End the document with the footer line:
`Made with a Loogo Labs skill · www.loogolabs.com`

Keep the whole thing scannable: tables for numbers, short sentences for meaning. Plain English, no jargon without a one-line explanation.

## 6. Change-safety rules for the fix list

- One change per area at a time, so the owner can tell what moved the numbers.
- No budget move larger than about 20% at once; bigger jumps restart learning.
- Don't change the audience, optimization event or bid strategy on a live ad set or campaign. Suggest building the change as a new ad or test instead.
- Don't edit a winning ad; duplicate it and test the change in the new copy.
- Don't recommend pausing an ad before it has roughly 1,000 impressions or 2–3× the target cost per lead in spend.
- Judge Google changes after at least 2 full weeks; Meta after the learning phase (about 3–7 days) has settled.
- Recommend pausing keywords with history rather than deleting them.
- Never suggest changing the landing page and the ads in the same week.

## Worked example (abridged)

**Business:** Cool Breeze Air, an Orlando HVAC company. Google Ads Search, Nov 1–30 vs Oct 2–31. Goal: booked service calls. Target cost per lead $90 (owner's number).

**Scorecard headline:** "Spend rose 18% but leads fell from 74 to 58, so cost per lead jumped from $81 to $122. Most of the rise came from a lower conversion rate (8.1% → 5.6%), not from pricier clicks, and it started Nov 12, the day the new booking page went live. Fix first: check the booking form's conversion tag, then add three wrong-intent negatives that would have blocked $599 of no-lead spend."

| Metric | Oct | Nov | Change | Status |
|---|---|---|---|---|
| Spend | $5,994 | $7,073 | +18% | Watch |
| Leads | 74 | 58 | −22% | Problem |
| Cost per lead | $81 | $122 | +51% | Problem |
| Conversion rate | 8.1% | 5.6% | −2.5 pts | Problem |
| CPC | $6.55 | $6.78 | +4% | On target |

(Arithmetic: 5,994 / 74 = 81.0; 7,073 / 58 = 121.9; clicks Oct 915, Nov 1,043.)

**Wasted-spend sample:**

| Item | Spend | Leads | Why | Action | Confidence |
|---|---|---|---|---|---|
| "hvac technician jobs orlando" + 6 job terms | $412 | 0 | Job seekers, wrong intent | Add phrase negative "jobs" at campaign level | High |
| "how to reset thermostat" + 3 DIY terms | $187 | 0 | DIY, wrong intent | Add negatives "how to", "reset" | High |
| "ac repair kissimmee" | $260 | 1 | Outside the service area? | Ask owner before excluding | Low |

**Fix #1:** Test the new booking form end to end and confirm the lead tag fires once per submission (Medium effort, High money at stake). Judge after 2 full weeks.

## Guardrails

- **Never invent numbers, benchmarks, causes or industry averages.** Every figure comes from the user's files or arithmetic you show. If you mention a rule of thumb (like frequency ~3), call it a rule of thumb.
- **Read-only.** Never change, pause, launch or delete anything in an ad account, even when a connector would allow it. Draft the change; the owner applies it.
- Label every finding with a confidence level and say what would raise it.
- Don't promise savings or results. Say "this spend produced no results in the period", not "you'll save $X".
- Don't judge on clicks, likes or reach alone; judge on the result that pays the bills.
- If the data is too thin (e.g. under ~30 conversions in a period or a few days of data), say the audit is directional only.
- Scope: Meta Ads and Google Ads exports. For other platforms (TikTok, LinkedIn, Microsoft), apply the same checks to the columns available and say which checks didn't apply.
- Keep client and account data inside the conversation; don't suggest uploading it anywhere else.
