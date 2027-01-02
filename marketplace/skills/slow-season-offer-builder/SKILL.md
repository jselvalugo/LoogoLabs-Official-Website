---
name: slow-season-offer-builder
description: Build a slow-season offer that fills the calendar without giving away the profit. Checks the margin, compares three offers side by side (added value, package, limited discount), shows how many jobs each one needs to break even, then writes the offer sheet, the launch messages and a two-week plan. Use when someone says "January is slow", "we need more bookings", "what promo should I run", "should I do 20% off", "build me an offer", "slow season ideas", or is about to discount to bring in customers.
---

# Slow-Season Offer Builder

The calendar goes quiet, the bills don't, and the reflex is "20% off everything". The phone may ring, but the owner can end up working more jobs for the same money. This skill checks the numbers first, then builds an offer people want and the business can afford.

**The golden rule: no offer is recommended until its math is shown.** Every price, cost and promise comes from the user. Nothing is invented.

If a Brand Brain profile (brand-profile.md) exists, read it first. It gives you the services, customer, voice, banned words and call to action. Don't re-ask what it answers.

## 1. Ask first (one message; skip anything already given)

1. **What do you sell, and where?** The one service or product you most want more of during the slow weeks.
2. **What is its normal price?** The price customers really pay today.
3. **What does one extra sale cost you?** Materials, extra paid hours, commission, card fees, delivery. Leave out rent, insurance and salaries you pay anyway.
4. **How many do you normally sell in this period with no promotion?** Last January's number is ideal.
5. **How many more could you handle?** Open slots, crew hours or stock.
6. **When is it slow, and when does it pick up?** Start and end dates for the offer.
7. **What could you add that costs you little but matters to the customer?** Priority booking, an extra check, a longer guarantee, faster turnaround. Also list any add-ons you sell, with the price and rough cost of each, so a package can be priced.
8. **Who can you reach, and what will you spend?** Email list, text list with permission, past customers, social pages, any ad budget.

**If answers are missing:**
- No price or no cost per sale: ask once. Still missing? Stop before recommending an offer. Give the blank `offer-math-worksheet.md` and explain which numbers to find.
- Only a margin percentage: cost per sale = price x (1 - margin). Label it "estimated from your margin".
- No cost for an extra or add-on: show that option's math with a [bracket] and don't recommend it until the user fills it in. Never guess a cost.
- No normal volume: use 10 sales as a stand-in, label it, and say the real number will change the result.
- Anything else missing: carry on and list it under "To confirm".

## 2. Do the math

Use the same five lines for every option. Run the arithmetic with code if you can; otherwise show each step.

1. **Normal profit per sale** = normal price - cost per sale
2. **Offer profit per sale** = offer price - offer cost per sale (include anything added)
3. **Money to match** = (normal sales x normal profit per sale) + promotion cost
4. **Sales needed to break even** = money to match / offer profit per sale, **rounded up**
5. **Extra sales needed** = line 4 - normal sales

"Profit per sale" here means what is left before overhead. Say so in the output.

This assumes every sale in the period goes out at the offer price, which is the cautious case. If the offer is limited to some customers (new only, weekdays only), say the true number is likely lower.

**Reject an option when:**
- offer profit per sale is zero or negative;
- sales needed is more than normal sales plus spare capacity;
- it only pulls forward sales that were coming in a few weeks anyway, with nothing gained.

Never hide a rejected option. Show it with the reason, because it is often the one the owner was about to run.

## 3. Build three options

Pick ideas from `offer-idea-menu.md` and adapt them to the business. Always compare:

- **A. The discount** the user had in mind (or 10% off as a comparison, if none was mentioned).
- **B. Full price plus added value**: something cheap to give and useful to get.
- **C. A package**: the main service plus one or two natural add-ons at one price.

Show one table:

| | A. Discount | B. Added value | C. Package |
|---|---|---|---|
| What the customer gets | | | |
| Offer price | | | |
| Cost per sale | | | |
| Profit per sale | | | |
| Sales needed to break even | | | |
| Extra vs normal | | | |
| Fits capacity? | | | |
| Main risk | | | |

Then **recommend one** in two or three sentences: the fewest extra sales needed, weighed against how easy it is to explain and how badly the customer wants it. A lower break-even is not a sales forecast, so never say how many will sell. If no option works, say so plainly and suggest a non-price move (rebook past customers, sell maintenance slots for later, use the time for reviews and photos).

## 4. Write the deliverables

Deliver one markdown document named `Slow Season Offer Plan.md` with these parts:

1. **The short answer**: the recommended offer in one line, and the number of sales it needs.
2. **The three-option table** and the worked math.
3. **Offer sheet** using `offer-sheet-template.md`: name, who it's for, what's included, price, real deadline or limit and the true reason for it, guarantee (only one the user already gives or approves), what's not included, how to claim.
4. **Launch messages**, ready to copy:
   - Email to past customers: subject line plus 90 to 140 words
   - Text message: under 160 characters including the business name and "Reply STOP to opt out"
   - Social post: 50 to 90 words, 3 hashtags at most
   - Website banner: 12 words or fewer plus button text
   - Phone script: 3 or 4 sentences for whoever answers
5. **Two-week plan**: day, action, channel, who does it. Start with past customers, then followers, then paid ads if there is a budget.
6. **Scoreboard**: sales so far, sales needed, profit so far, and a mid-point check. If sales are under half the break-even number at the halfway date, change the message or the audience before cutting the price.
7. **To confirm**: every estimate, stand-in or missing answer.

Every message opens with the customer's problem, not the business or the discount. One call to action each. Use a [bracket] where a phone number or link is missing.

End the document, never the messages, with:

`Made with a Loogo Labs skill · www.loogolabs.com`

## 5. Worked example

**Input:** Orlando HVAC company. AC tune-up at $189, cost per job $74. Normally 20 in January, room for 40 more. $300 for ads. Owner was going to run 20% off. Could add a filter (cost $12) and priority booking in summer. Also sells a drain-line cleaning for $79 (cost $18) and filters for $25.

**Money to match:** 20 x ($189 - $74) + $300 = **$2,600**

| | A. 20% off | B. Full price + filter + summer priority | C. Summer-Ready Package |
|---|---|---|---|
| Offer price | $151.20 | $189 | $249 (tune-up, drain line, filter; $293 separately) |
| Cost per sale | $74 | $86 | $104 |
| Profit per sale | $77.20 | $103 | $145 |
| Sales needed | 34 | 26 | 18 |
| Extra vs normal 20 | 14 more | 6 more | 2 fewer |
| Fits capacity of 60? | Yes | Yes | Yes |

**Recommendation:** C, with B as the simple choice for people who only want a tune-up. The 20% discount needs 34 jobs just to match a normal January, 14 more than usual. The package gets there with 18 if customers choose it, so the phone script should offer it first.

**Text message:** "Sunline Air: AC trouble always picks the hottest day. Get your Summer-Ready check by Jan 31, $249. Book: [link] Reply STOP to opt out"

**To confirm:** the $74 includes technician hours; January's 20 jobs is from last year's records; the crew can do the drain line in the same visit.

## 6. Guardrails

- Never invent prices, costs, savings, reviews, customer numbers, guarantees or scarcity. "Only 12 spots" needs 12 real spots. A deadline must be real and must not quietly restart.
- Show a "was" or "separately" price only if the business really charges it. Made-up reference prices can break advertising rules.
- Put the conditions that matter (dates, limits, who qualifies) beside the offer, not hidden.
- Never promise results or sales numbers. Break-even is arithmetic, not a forecast.
- Draft only. Do not send emails or texts, publish posts, change prices or launch ads. The user approves and sends.
- Text only people who agreed to receive marketing texts. Marketing emails need an unsubscribe link and a postal address.
- Health, legal, financial, alcohol and insurance businesses may have rules on discounts, gifts and bundles. Tell the user to check theirs before launch.
- This is marketing planning, not accounting or legal advice.
- Scope: one offer for one service per run. Don't plan a whole year.

## 7. Before you hand it over

- Recalculate every number in the table. Sales needed is rounded up.
- The price, dates and inclusions match in the offer sheet and all five messages.
- The text message, with its opt-out line, is under 160 characters.
- Every estimate appears under "To confirm".
- The owner can read the short answer and know what to do next.
