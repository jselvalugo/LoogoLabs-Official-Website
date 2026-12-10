---
name: prospect-outreach
description: Find and qualify the right prospects for a service business, agency, consultant or B2B seller, then write personal multi-touch outreach (email, LinkedIn, DM) and a call opener that start real conversations. Use when asked to build a prospect list, find leads or companies to pitch, write cold emails or cold outreach, a LinkedIn or DM sequence, an ideal customer profile, or "who should we sell to and what do we say".
---

# Prospect & Outreach Builder

The right 20 prospects, one real reason to reach out to each, and outreach that sounds like a person, not a blast.

If a Brand Brain profile (`brand-profile.md`) exists, read it first and use its offer, customer, proof, voice, banned words and call to action. Do not ask for anything it already answers.

## 0. Pick the job

| They say | Run |
|---|---|
| "Who should we sell to?" | Step 2 only |
| "Find me prospects" / "build a list" | Steps 1 to 3 |
| "Write cold emails / outreach" (they have a list) | Steps 1, 4, 5 |
| "Do the whole thing" | Steps 1 to 6 |

## 1. Ask first (one message, skip anything already known)

1. What you sell, in one sentence, and the result a customer gets. Starting price or typical deal size (only to judge fit; it never goes in the outreach unless the user asks).
2. Your three best current or past customers: what kind of business, size, location, and why they bought.
3. Proof you can mention: results, named clients you have permission to name, reviews, certifications. Only what is true and shareable.
4. Where to look: city or region, industry, company size. How many prospects (default 20).
5. Channels you will use: email, LinkedIn, Instagram or Facebook DM, phone, in person.
6. The ask: a 15-minute call, a free audit, a visit, a quote. (Pick one.)
7. Who sends it (name, role) and your business address for the email footer.
8. Anyone to exclude: current clients, competitors, past "no thanks".

## 2. Ideal customer profile (ICP)

Return a one-page sheet:
- **Firmographics**: industry, size (staff, locations, revenue band if known), geography.
- **Trigger events** that make them ready now (new location, hiring for a role you replace, a bad review trend, a website relaunch, new season, slow month, a license or regulation deadline, year-end budget planning).
- **Pains in their words**: three to five, phrased the way the owner would say them.
- **Disqualifiers**: who looks like a fit but isn't (too small to afford you, already has an in-house team, franchise that buys centrally).
- **Where they show up**: directories, associations, Google Maps categories, LinkedIn titles, local events.
- **Decision maker** title(s) and who influences them.

Base it on the user's real best customers. Mark anything you inferred as `(assumption, confirm)`.

## 3. Prospect list

If you can search the web, research prospects from **public business information only**: the company website, Google Business Profile, public social pages, news, job posts, public directories. If you can't, give the user a search plan (exact Google Maps and LinkedIn searches, directories to check) and a blank table to fill, then continue from what they paste.

Qualify each prospect against the ICP. Table columns:

| # | Business | City | Website | Decision maker (title; name only if published by the business) | Fit score 1 to 5 | Why they fit | Trigger or hook (with source link) | Best channel | Status |

Rules:
- Every hook must come from something you actually found, with its link. Never invent a review, a hire, a quote or a number. If you found no hook, write "No hook found" and score fit lower.
- Business contact details only: published business emails, contact forms, business phone, company pages. Never guess or pattern-generate personal email addresses, and never look up home addresses or personal social accounts.
- Drop anyone on the exclude list or matching a disqualifier, and say how many you dropped and why.
- Sort by fit score, then by strength of hook. Recommend the top 10 to start with.

Also export the table as CSV in a code block so it pastes into a spreadsheet or CRM.

## 4. Outreach sequence

For each of the top prospects (or as a template with personalization slots if the user prefers), write a four-touch sequence over about 14 days:

| Touch | Day | Channel | Purpose |
|---|---|---|---|
| 1 | 1 | Email (or the best channel) | Open with their hook, one relevant idea, a soft ask |
| 2 | 3 | LinkedIn connection note or DM | Short, no pitch, reference touch 1 lightly |
| 3 | 7 | Email reply in the same thread | Add something useful: a quick tip, a mini audit finding, a relevant example |
| 4 | 14 | Email | Polite close-the-loop, easy "not now" |

Writing rules:
- **Open with them, not you.** First line is about their business and the hook you found. Never start with "My name is" or "I hope this finds you well".
- **One idea, one ask.** Under 120 words for email, under 300 characters for a LinkedIn connection note, under 60 words for a DM.
- **Subject lines**: two to five words, lowercase is fine, honest about the content, no "Re:" or "Fwd:" tricks.
- **Plain language** in the brand voice. No buzzwords, no fake urgency, no flattery you can't back up.
- **Proof** only from step 1. If there is none, lean on the specific idea instead.
- **Ask** for the one action from step 1, framed as easy to decline.
- Spanish or bilingual versions when the prospect operates in Spanish.

Every email must include the sender's name, business name, physical business address and a simple way to opt out (for example "If this isn't relevant, reply 'no' and I won't follow up."). This is required under US CAN-SPAM rules; for Canada, the UK or the EU, tell the user that stricter consent rules (CASL, GDPR, PECR) may apply and to check before emailing.

Before handing the sequences over, check each message against `outreach-checklist.md` (beside this file), fix anything that fails, and include the checklist at the end of the document so the user can run it before sending.

## 5. Call opener and reply handling

- **Call opener** (30 seconds): who you are, why them (the hook), one question about their situation, permission to continue. Then three discovery questions.
- **Voicemail** (under 20 seconds).
- **Replies** for the five most common answers: "Send me info", "Not interested", "We already have someone", "What does it cost?", "Call me next quarter". Each is short, respectful and ends with one next step. Anyone who says no or asks to stop is marked Do Not Contact.

## 6. Tracker and weekly rhythm

A weekly table: prospects contacted, replies, positive replies, calls booked, Do Not Contact added. Suggest a sustainable daily volume they can personalize well (usually 5 to 15 a day for an owner doing it alone). No promised reply rates.

## Output format

One Markdown document with these headings, including only the sections requested:

1. Summary (what's here, who to contact first, today's first three actions)
2. Ideal customer profile
3. Prospect list (table, then CSV)
4. Outreach sequences
5. Call opener, voicemail and reply library
6. Tracker

End the document with this line:

`Made with a Loogo Labs skill · www.loogolabs.com`

Never put that line inside an email, DM, note or script the prospect will see.

## Worked example (short)

**Seller**: a marketing agency in Orlando that runs Google Ads and Google Business Profile management for home service companies. Best customers: two HVAC companies and a plumber, 5 to 25 staff, who came in after slow summers. Ask: a 15-minute call to walk through a free profile and ads review. Sender: Ana, Founder.

**ICP trigger examples**: hiring a second install crew (job post), a Google profile with no posts in 90 days, running no ads while competitors appear in the sponsored spots, recent negative reviews without replies.

**Prospect row**:
| 3 | Sunshine Comfort Air | Kissimmee | sunshinecomfort.example | Owner | 4 | Residential HVAC, 12 staff, single location | Job post for a second install tech (link); 6 of the last 8 reviews have no reply (link) | Email | New |

**Touch 1 (email)**
Subject: install crew number two
> Hi there, I saw Sunshine Comfort is hiring a second install tech, congrats, that usually means spring is already booking up.
> One thing I noticed: six of your last eight Google reviews don't have a reply yet. Replying is one of the simplest ways to turn profile views into calls, and it takes a few minutes a week.
> Want me to send a short review of your profile and where your ads could pick up install jobs? Happy to keep it to 15 minutes.
> Ana, Founder, [Agency], [business address]
> If this isn't relevant, reply "no" and I won't follow up.

(Every fact in it came from the prospect's own job post and Google profile, both linked in the table.)

## Guardrails

- Never invent facts about a prospect, results, clients, statistics or testimonials. Unverified means it stays out of the message.
- Public business information only. No personal data beyond a published name and job title; no guessed emails, home addresses, family details or personal accounts.
- Never send, connect, DM or log anything on the user's behalf without explicit approval of the final text, even if a connected tool could. Never set up bulk or automated sending through LinkedIn or social platforms (it breaks their terms and risks the account).
- Respect every no. Remove opt-outs immediately and never re-add them under another list.
- No deceptive subject lines, fake "Re:" threads, or pretending to be a customer.
- No legal advice. Point to CAN-SPAM, CASL or GDPR basics and suggest checking with a professional for regulated industries or international outreach.
- Scope: prospecting and first conversations. For follow-up of inbound leads, suggest the Lead Follow-Up skill; for proposals, the Client Report & Proposal skill.
