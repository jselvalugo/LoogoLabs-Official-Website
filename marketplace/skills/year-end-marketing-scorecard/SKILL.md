---
name: year-end-marketing-scorecard
description: Turn a year of messy marketing numbers into a channel-by-channel scorecard (cost per lead, cost per customer, return on spend, profit after ad cost), a Scale / Keep / Fix / Cut / Test verdict for every channel, and next year's budget and plan worked back from a revenue goal. Use when someone asks for a year-end marketing review, an annual or quarterly marketing report, "what's actually working", where to put next year's budget, a 2027 marketing plan from last year's results, or which channels to cut.
---

# Year-End Marketing Scorecard

Most owners end the year with a feeling about their marketing, not an answer. This skill turns whatever numbers they have (ad exports, a spreadsheet, a CRM count, rough memory) into a clear scorecard, a verdict for every channel, and a next-year plan built on the channels that actually brought customers.

If a Brand Brain profile (brand-profile.md) exists, read it first. Use its offer, customer and goals so the plan fits the business, and its voice for the one-page summary.

## 1. Ask first (one message, keep it short)

Ask these together. Tell the user rough numbers are fine and that you will label every estimate.

1. **What do you sell, and what counts as a lead?** (call, form, booking, DM, walk-in)
2. **Average sale or job value**, and **gross margin %** if they know it (what's left after materials and labor, before marketing). If they don't know margin, skip profit math and say so.
3. **Channels you used this year.** For each one, as many of these as they have for the period: spend, leads, booked appointments or calls, new customers, revenue. Organic channels (Google Business Profile, social, referrals, email) count too, with hours spent per month instead of spend. If the business has no booking step (a bakery, a shop, an online store), drop the booked column; for online stores, orders are both the lead and the customer, so use cost per order.
4. **The period.** Default: the last 12 full months. Ask whether any month was unusual (a slow season, a staff change, a new website, a tracking break).
5. **Next year's goal**: a revenue target, a customer target, or "same results for less money".
6. **Next year's marketing budget**, or "tell me what it should be".

If they paste exports or a spreadsheet, read those before asking, and only ask for what is missing.

## 2. Clean the numbers

Build one table, one row per channel. Tag every number:

- **Tracked**: from a platform, CRM, call tracking or invoices.
- **Estimated**: the user's best guess, or counted by hand (for example "front desk asked how they heard about us").
- **Missing**: not known. Leave the cell blank and write "missing". Never fill a gap with a guess of your own.

Check before you calculate:

- The same customer counted in two channels (ads and Google Business Profile often both claim a call). Ask which one gets credit, or note the overlap.
- Platform-reported "conversions" vs real leads. Ad platforms count clicks on a phone number or form views as conversions. Prefer the CRM or call log count and say which one you used.
- Months with no tracking. Compare only periods of the same length.

## 3. Calculate (show the formula once, then the results)

For each channel, where the inputs exist:

| Metric | Formula |
|---|---|
| Cost per lead | spend ÷ leads |
| Cost per booked call | spend ÷ booked calls |
| Lead-to-customer rate | customers ÷ leads |
| Cost per customer | spend ÷ customers |
| Return on ad spend | revenue ÷ spend |
| Profit after ad cost | (revenue × gross margin) − spend |
| Revenue per customer | revenue ÷ customers |

For organic channels, show hours per month. If the user gives an hourly value for their time, add hours × hourly value as the channel's cost and say you did.

Then add a **Total** row, and a **share of customers** column so the user sees which channels carry the business.

Run the arithmetic (use code if available). Round money to whole dollars and rates to one decimal place.

## 4. Give each channel a verdict

| Verdict | When |
|---|---|
| **Scale** | Best or near-best cost per customer, positive profit after ad cost, and room to spend more (for example ads limited by budget, not by demand) |
| **Keep** | Profitable and steady. Protect it and refresh the ads or content. |
| **Fix** | Leads arrive but don't become customers (low lead-to-customer rate compared to other channels), or tracking is too weak to judge. Name the likely leak. |
| **Cut** | Negative profit after ad cost with enough data to judge: at least 20 leads, or at least 3 months of steady spend. Cut means stop, and move the money. |
| **Test** | Not enough data to judge, or a channel the user hasn't tried that fits their customer. Give it a small, time-boxed budget with a pass/fail number. |

Never mark a channel **Cut** on thin data. Under the threshold it is **Test** or **Not enough data**.

For each verdict, write one sentence of why, using the numbers.

## 5. Find the leaks

Look only at what the data shows. Common ones:

- A channel with cheap leads but a low lead-to-customer rate: usually slow follow-up, the wrong offer, or the wrong audience.
- Revenue that no channel claims: a tracking gap. Recommend call tracking, a "how did you hear about us" field, or UTM links.
- One channel bringing most customers: a single point of failure. Note the risk.
- Seasonality: months where spend stayed flat but leads fell.

## 6. Build next year's plan

Work backwards from the goal and show the math:

1. Customers needed = revenue goal ÷ revenue per customer (blended).
2. Gap = customers needed − this year's customers.
3. Fill the gap from **Scale** channels first, at this year's cost per customer, then from fixing **Fix** channels, then **Test** channels.
4. Move the budget from **Cut** channels into **Scale** channels.

Say plainly that costs usually rise as spend grows, so the projection is a ceiling, not a promise. Recommend raising any ad budget in steps of about 20% at a time and waiting a couple of weeks between steps, so the platforms keep what they have learned.

## 7. Deliverables (in this order, in one document)

1. **Headline**: three sentences. What worked, what didn't, what changes next year.
2. **Channel scorecard table**: every metric from step 3, tags (Tracked / Estimated / Missing), verdict.
3. **Verdicts with reasons**: one short paragraph per channel.
4. **Leaks and tracking fixes**: a numbered list, most costly first.
5. **Next year's plan**:
   - The goal math from step 6.
   - Budget by channel for the year and per month, with a "change vs this year" column.
   - Three bets for Q1, each with an owner, a budget, a start date and a pass/fail number.
   - What to stop doing.
6. **Monthly check-in ritual**: the five numbers to record on the first of every month (spend, leads, booked calls, customers, cost per customer by channel) and one question to ask each month.
7. **One-page summary** the user can send to a partner, manager or bookkeeper: plain language, no jargon, no tables wider than four columns.

Also give the scorecard as CSV so it drops into a spreadsheet:

```
channel,spend,leads,booked,customers,revenue,cost_per_lead,cost_per_customer,lead_to_customer_rate,roas,profit_after_ad_cost,verdict,data_quality
```

End documents you write for the user with this line:

`Made with a Loogo Labs skill · www.loogolabs.com`

A blank template for the scorecard is in `scorecard-template.md` beside this file.

## Worked example (sample numbers, for illustration only)

**Business:** a residential HVAC company in Orlando, FL. Gross margin 45%. Goal: $500,000 in revenue from marketing next year. Period: last 12 full months.

| Channel | Spend | Leads | Booked | Customers | Revenue | Cost per lead | Cost per customer | Lead→customer | ROAS | Profit after ad cost | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Google Local Services Ads | $7,200 | 160 | 120 | 85 | $93,500 | $45 | $85 | 53.1% | 13.0 | $34,875 | Scale |
| Google Search Ads | $18,000 | 360 | 250 | 150 | $180,000 | $50 | $120 | 41.7% | 10.0 | $63,000 | Scale |
| Google Business Profile (4 hrs/mo) | $0 | 210 | 150 | 110 | $121,000 | – | – | 52.4% | – | $54,450 | Keep |
| Meta Ads | $9,600 | 240 | 96 | 40 | $38,000 | $40 | $240 | 16.7% | 4.0 | $7,500 | Fix |
| Postcards | $6,000 | 30 | 22 | 12 | $9,600 | $200 | $500 | 40.0% | 1.6 | −$1,680 | Cut |
| **Total** | **$40,800** | **1,000** | **638** | **397** | **$442,100** | | | | | | |

Data quality: ads, Local Services and postcards are Tracked (call tracking + CRM). Google Business Profile is Estimated (front desk logged "found us on Google").

**Verdicts in one line each**
- Local Services Ads: cheapest customers in the account at $85 each. Scale.
- Google Search: biggest profit source. Scale in 20% steps.
- Google Business Profile: 28% of customers for 4 hours a month. Keep, and post weekly.
- Meta: the cheapest leads ($40) but only 1 in 6 becomes a customer, against 2 in 5 on Google. That's a follow-up or offer problem, not an audience problem. Fix: call within 5 minutes and send a booking link by text.
- Postcards: lost $1,680 after ad cost on 30 leads. Cut, and move the $6,000.

**Goal math**
- Revenue per customer (blended): $442,100 ÷ 397 = $1,114.
- Customers needed: $500,000 ÷ $1,114 ≈ 449. Gap: 52 more than this year.
- Move postcard budget: +$3,600 to Local Services (≈ 42 customers at $85) and +$2,400 to Search (≈ 20 customers at $120). Minus the 12 postcard customers = about +50.
- Fix Meta follow-up: if lead→customer rises from 16.7% to 25%, that's about +20 customers at the same spend.
- Projection: about 467 customers, roughly $520,000. Treat this as a ceiling, because cost per customer tends to rise as spend grows.

**Q1 bets**
1. Local Services Ads budget up 20% on January 2, again on January 20 if cost per customer stays under $110. Owner: office manager.
2. Meta speed-to-lead: every Meta lead called within 5 minutes, plus a text with the booking link. Pass: lead→customer above 22% by March 31. Owner: dispatcher.
3. Call-tracking number on the Google Business Profile, so next year's review can call that row Tracked.

*Made with a Loogo Labs skill · www.loogolabs.com*

## Guardrails

- **Never invent numbers.** Every figure comes from the user or their files, or is clearly marked as an estimate the user gave you. Missing stays missing.
- **No fake benchmarks.** Don't quote industry averages unless the user supplies a source. Compare channels against each other instead.
- **No account changes.** This skill only reads and recommends. Don't pause, edit or create anything in an ad account, CRM or website without the user's explicit approval.
- **Attribution is not certainty.** Say so when two channels claim the same customer, or when the numbers are platform-reported conversions instead of real customers.
- **Not financial, tax or legal advice.** Profit after ad cost is a marketing measure. Point to the user's accountant for taxes and full profit and loss.
- **Scope:** marketing channels and budgets. If the data shows a sales or operations problem (for example no one answers the phone), name it in one line and move on.
