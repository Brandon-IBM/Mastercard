# Research and brand inspection

Inspected 2026-12-03 using public requests only. No credentials requested. Supplied labels below are **not verified source titles** unless explicitly stated. URL paths and file names are not publication-date verification.

## Method and results

HTML was attempted using the web-fetch HTML extraction tool and/or `curl -L` with a 25–30 second timeout, recording HTTP status. The browser discovery tool returned no connected browser instances; no browser-rendered source verification was possible. The annual-report index yielded limited text via HTML extraction, while a separate curl request returned HTTP 403. This difference is preserved rather than described as a fully verified page.

All supplied URLs were requested. References 2–12 returned HTTP 403 to curl. Reference 1 had the mixed results above. Reference 13 returned HTTP 200 and a real PDF. The PDF was inspected with macOS PDFKit text and metadata extraction. Its visible title and printed date were checked, not inferred from its URL. Nothing is fetched by the application at runtime.

| # | Supplied label | Availability / inspection | Title, date, and claim verification | Deployment evidence |
| --- | --- | --- | --- | --- |
| 1 | Annual Reports & Proxy | web-fetch: “Archived Reports” and year selector only; curl: 403 | **Not independently verified**. No report title, publication date, financial results, or strategic claim checked. | None established |
| 2 | Supplied 2025 Form 10-K reference | web-fetch and curl: 403 | **Not independently verified**. Filing identity/date/results not checked. | None established |
| 3 | Supplied April 2026 leadership-letter reference | curl: 403 | **Not independently verified**. Title, date, and letter claims not checked. | None established |
| 4 | Leadership updates | curl: 403 | **Not independently verified**. Title, date, and leadership/strategy claims not checked. | None established |
| 5 | Supplied 2026 earnings filing | curl: 403 | **Not independently verified**. Background only; no earnings claim used. | None established |
| 6 | Supplied 3Q26 earnings PDF | curl: 403 | **Not independently verified**. Background only; no title, date, or earnings claim used. | None established |
| 7 | Decision Intelligence | web-fetch and curl: 403 | **Not independently verified**. Fraud/authorization overlap is supplied context, not independent product verification. | None established |
| 8 | Supplied internal generative-AI article | curl: 403 | **Not independently verified**. Title, date, capabilities, and adoption not checked. | None established |
| 9 | Agent Suite announcement | curl: 403 | **Not independently verified**. Potential agent-building/support overlap retained as a question. | None established |
| 10 | Agent Pay | web-fetch and curl: 403 | **Not independently verified**. Supplied payment-infrastructure context is outside scope. | None established |
| 11 | Agent Pay for Machines announcement | curl: 403 | **Not independently verified**. Title, date, and infrastructure claims not checked. | None established |
| 12 | Supplied trust and intelligence services announcement | curl: 403 | **Not independently verified**. Background only; not silently treated as verified because reference 13 is available. | None established |
| 13 | Supplied trust and intelligence services PDF | curl: 200; web-fetch identified PDF; PDFKit extracted text and metadata | Verified visible title: **Mastercard Advances Agentic Commerce With New Trust and Intelligence Services**. Printed date: **2026-09-30**. Metadata creation date also 2026-09-30. It announces an Agent Pay expansion with trust/intelligence services and describes an initial probability score rolling out for testing in the US. Background only. | The release's announcement/testing language is not evidence of deployment for the synthetic workflows, measured benefits, or operational gaps. |

Source availability, verification of the content of an announcement, and evidence of production deployment are different judgments. Reference 13 verifies only what the inspected release announces, not independent real-world delivery or benefits. Reference 12 remains unverified despite a similar supplied description. No claim from 5–6 or 12–13 is used to justify a synthetic case outcome.

## Brand inspection before styling

Attempted official homepage HTML/CSS inspection:

- https://www.mastercard.com/us/en.html — curl returned an access-denied page, with no usable official stylesheet links. No accent or neutral token verified.
- https://www.mastercard.com/brandcenter/en/brand-requirements/mastercard.html — web-fetch HTTP 403. No official color guidance inspected.
- https://www.mastercard.com/content/dam/public/brandcenter/en/mastercard-brand-mark-guidelines.pdf — web-fetch HTTP 403. A guessed official-material location, not asserted to exist or be current.
- https://brand.mastercard.com/brandcenter/more-about-our-brands/brand-guidelines.html — curl HTTP 403. No official guidance verified.

Status: **Not independently verified**. Use modest fallback assumptions rather than claiming official-site-derived values. No copied logo, remote font, or remote image.

| Token | Value | Provenance |
| --- | --- | --- |
| accent-primary | #c93b25 | Brief's suggested fallback, not verified brand specification |
| accent-secondary | #b87000 | Brief's suggested fallback; reserved, not used for small body text |
| surface | #ffffff | Brief's suggested fallback |
| canvas | #f5f5f3 | Brief's suggested fallback |
| ink | #202124 | Brief's suggested fallback |
| muted | #62656a | Brief's suggested fallback |
| border | #dedfdf | Brief's suggested fallback |
| amber-ink | #855000 | Local darker text variant, separate from unverified source/fallback accent |
| green-ink | #38634b | Local status-text color, not a brand claim |
| focus ring | #2459a6 | Local high-visibility focus color, not a brand claim |

Warm accents are limited to the selected tab, progress, and small highlights. Statuses have text and symbols. Neutral foreground colors carry the main content. The optional browser validation runs axe WCAG AA contrast checks on desktop, mobile, terminal states, and dialogs; automated checks do not replace a full accessibility audit.

## Scope and overlap

Supplied public research is about **Mastercard Incorporated**, not standalone Mastercard International financial results. Consumer payments, commercial payments / money movement, services, security, and tokenization remain research leads until their relevant sources can be checked. They justify exploration, not claims of operational pain.

**Decision Intelligence / Decision Intelligence Pro**: supplied fraud and authorization decisioning context; do not recreate scoring or authorization. **Internal generative-AI development**: supplied development-capability context, not evidence of enterprise-wide production adoption. **Agent Suite**: possible overlap in building agents and implementation support; ask what already exists. **Agent Pay / Agent Pay for Machines**: supplied agentic-payment infrastructure context, out of scope here.

No announcements establish partner ownership, permissions, existing systems, validated pain points, savings, delays, integration gaps, or deployment of this demonstration. Public links never serve as evidence validating a synthetic record.

## Exact supplied references

All supplied URLs, including query strings and fragments, are preserved verbatim in this section and `src/data/researchReferences.ts`, even when blocked, unverified, or only background.

1. [Annual Reports & Proxy](https://investor.mastercard.com/financials-and-sec-filings/annual-reports-and-proxy/default.aspx?utm_source=openai)
2. [Supplied 2025 Form 10-K reference](https://www.sec.gov/Archives/edgar/data/1141391/000114139126000013/ma-20251231.htm?utm_source=openai)
3. [Supplied April 2026 leadership-letter reference](https://www.sec.gov/Archives/edgar/data/1141391/000114139126000021/ma-20260427.htm?utm_source=openai)
4. [Leadership updates](https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-announces-leadership-updates-to-advance-strategy-and-support-continued-growth/default.aspx?utm_source=openai)
5. [Supplied 2026 earnings filing](https://www.sec.gov/Archives/edgar/data/1141391/000114139126000122/ma09302026-exx991xearnings.htm?utm_source=openai)
6. [Supplied 3Q26 earnings PDF](https://investor.mastercard.com/files/content_files/3Q26-Mastercard-Earnings-Release.pdf?utm_source=openai#page=1)
7. [Decision Intelligence](https://www.mastercard.com/us/en/business/cybersecurity-fraud-prevention/risk-decisioning/decision-intelligence.html?utm_source=openai)
8. [Supplied internal generative-AI article](https://www.mastercard.com/global/en/news-and-trends/stories/2026/mastercard-new-generative-ai-model.html?trk=public_post_comment-text&utm_source=openai)
9. [Agent Suite announcement](https://www.mastercard.com/global/en/news-and-trends/press/2026/january/mastercard-launches-agent-suite-to-ready-enterprises-for-a-new-e.html?trk=article-ssr-frontend-pulse_little-text-block&utm_source=openai)
10. [Agent Pay](https://www.mastercard.com/global/en/business/artificial-intelligence/mastercard-agent-pay.html?utm_source=openai)
11. [Agent Pay for Machines announcement](https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-Launches-Agent-Pay-for-Machines-to-Unlock-Super-Fast-Always-On-Payments/default.aspx?utm_source=openai)
12. [Supplied trust and intelligence services announcement](https://www.mastercard.com/us/en/news-and-trends/press/2026/september/new-trust-and-intelligence-services.html?trk=article-ssr-frontend-pulse_little-text-block&utm_source=openai)
13. [Supplied trust and intelligence services PDF](https://s25.q4cdn.com/479285134/files/doc_news/Mastercard-Advances-Agentic-Commerce-With-New-Trust-and-Intelligence-Services-2026.pdf?utm_source=openai#page=2)
