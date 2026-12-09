# Column guide: Meta Ads and Google Ads exports

Column names change between export screens and languages. Match by meaning, not exact text.

| Meaning | Google Ads export | Meta Ads export |
|---|---|---|
| Spend | Cost | Amount spent (USD) |
| Impressions | Impr. / Impressions | Impressions |
| Clicks | Clicks | Link clicks (use this, not "Clicks (all)") |
| Click-through rate | CTR | CTR (link click-through rate) |
| Cost per click | Avg. CPC | CPC (cost per link click) |
| Cost per 1,000 impressions | Avg. CPM | CPM (cost per 1,000 impressions) |
| Primary results | Conversions | Results (check "Result indicator" says the right event) |
| Cost per result | Cost / conv. | Cost per result |
| Conversion rate | Conv. rate | Results ÷ link clicks (calculate it) |
| Revenue | Conv. value | Purchase conversion value / Website purchases conversion value |
| Return on ad spend | Conv. value / cost | Purchase ROAS |
| How often people saw the ad | (not in Search) | Frequency |
| Search query | Search term | (not applicable) |
| Match type | Match type / Keyword match type | (not applicable) |
| Lost to budget | Search lost IS (budget) | (not applicable) |
| Lost to rank | Search lost IS (rank) | (not applicable) |
| Learning status | Status / Bid strategy status | Delivery (e.g. "Learning", "Learning limited") |

## Watch-outs

- **"All conversions" vs "Conversions" (Google):** use "Conversions" (the primary goals). "All conv." includes secondary actions.
- **Meta "Results" can mix events** when ad sets optimize for different things. Split by "Result indicator" before adding them up.
- **Attribution settings differ** between platforms and can change mid-period. Don't add Meta and Google conversions together as if they were one number; report them side by side.
- **Totals rows:** many exports include a "Total" row at the bottom. Exclude it before summing.
- **Currency and number formats:** strip currency symbols and thousands separators; check commas vs dots for decimals.
- **Dates:** confirm both periods are the same length and both are complete.
