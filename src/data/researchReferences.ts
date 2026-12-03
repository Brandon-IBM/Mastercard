export interface ResearchReference {
  id: number;
  suppliedLabel: string;
  url: string;
  availability: string;
  verifiedTitle: string | null;
  publicationDate: string | null;
  claimStatus: "Not independently verified" | "Announcement content verified; deployment not established";
  observation: string;
  background?: boolean;
}

export const researchReferences: ResearchReference[] = [
  {
    id: 1, suppliedLabel: "Annual Reports & Proxy",
    url: "https://investor.mastercard.com/financials-and-sec-filings/annual-reports-and-proxy/default.aspx?utm_source=openai",
    availability: "Limited HTML extraction; separate curl request HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified",
    observation: "HTML extraction exposes an Archived Reports heading and year selector, but no report content. No financial claim verified.",
  },
  {
    id: 2, suppliedLabel: "Supplied 2025 Form 10-K reference",
    url: "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000013/ma-20251231.htm?utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "Access denied. Filing title, period, publication date, and claims could not be checked.",
  },
  {
    id: 3, suppliedLabel: "Supplied April 2026 leadership-letter reference",
    url: "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000021/ma-20260427.htm?utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "No verified leadership-letter content or date.",
  },
  {
    id: 4, suppliedLabel: "Leadership updates",
    url: "https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-announces-leadership-updates-to-advance-strategy-and-support-continued-growth/default.aspx?utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "No verified strategy or organizational claim.",
  },
  {
    id: 5, suppliedLabel: "Supplied 2026 earnings filing",
    url: "https://www.sec.gov/Archives/edgar/data/1141391/000114139126000122/ma09302026-exx991xearnings.htm?utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "Background only; no financial claim used.", background: true,
  },
  {
    id: 6, suppliedLabel: "Supplied 3Q26 earnings PDF",
    url: "https://investor.mastercard.com/files/content_files/3Q26-Mastercard-Earnings-Release.pdf?utm_source=openai#page=1",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "Background only; no financial claim used.", background: true,
  },
  {
    id: 7, suppliedLabel: "Decision Intelligence",
    url: "https://www.mastercard.com/us/en/business/cybersecurity-fraud-prevention/risk-decisioning/decision-intelligence.html?utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "Product page blocked. Supplied fraud and authorization overlap is a discovery consideration, not a verified deployment.",
  },
  {
    id: 8, suppliedLabel: "Supplied internal generative-AI article",
    url: "https://www.mastercard.com/global/en/news-and-trends/stories/2026/mastercard-new-generative-ai-model.html?trk=public_post_comment-text&utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "Supplied development-capability context does not establish enterprise-wide production adoption.",
  },
  {
    id: 9, suppliedLabel: "Agent Suite announcement",
    url: "https://www.mastercard.com/global/en/news-and-trends/press/2026/january/mastercard-launches-agent-suite-to-ready-enterprises-for-a-new-e.html?trk=article-ssr-frontend-pulse_little-text-block&utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "Potential agent-building and implementation-support overlap. Ask what already exists.",
  },
  {
    id: 10, suppliedLabel: "Agent Pay",
    url: "https://www.mastercard.com/global/en/business/artificial-intelligence/mastercard-agent-pay.html?utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "Product page blocked. Supplied agentic-payment infrastructure context is outside demo scope.",
  },
  {
    id: 11, suppliedLabel: "Agent Pay for Machines announcement",
    url: "https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-Launches-Agent-Pay-for-Machines-to-Unlock-Super-Fast-Always-On-Payments/default.aspx?utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "No payment-infrastructure or deployment claim verified; outside scope.",
  },
  {
    id: 12, suppliedLabel: "Supplied trust and intelligence services announcement",
    url: "https://www.mastercard.com/us/en/news-and-trends/press/2026/september/new-trust-and-intelligence-services.html?trk=article-ssr-frontend-pulse_little-text-block&utm_source=openai",
    availability: "HTTP 403", verifiedTitle: null, publicationDate: null,
    claimStatus: "Not independently verified", observation: "Background only; no directly relevant verified claim used.", background: true,
  },
  {
    id: 13, suppliedLabel: "Supplied trust and intelligence services PDF",
    url: "https://s25.q4cdn.com/479285134/files/doc_news/Mastercard-Advances-Agentic-Commerce-With-New-Trust-and-Intelligence-Services-2026.pdf?utm_source=openai#page=2",
    availability: "HTTP 200; PDF text inspected using PDFKit",
    verifiedTitle: "Mastercard Advances Agentic Commerce With New Trust and Intelligence Services",
    publicationDate: "2026-09-30",
    claimStatus: "Announcement content verified; deployment not established",
    observation: "Background only. The release announces expansion of Agent Pay with trust and intelligence services; the probability score is described as rolling out for US testing. This is not evidence of deployment for the demonstrated workflows.", background: true,
  },
];

export const overlapConsiderations = [
  {
    title: "Decision Intelligence / Decision Intelligence Pro",
    text: "Supplied context: existing fraud and authorization decisioning. This demo does not recreate transaction scoring or authorization.",
  },
  {
    title: "Internal generative-AI development",
    text: "Supplied context describes development capabilities, not verified enterprise-wide production adoption.",
  },
  {
    title: "Agent Suite",
    text: "Potential overlap with agent-building and implementation support. Ask what already exists before considering incremental work.",
  },
  {
    title: "Agent Pay / Agent Pay for Machines",
    text: "Supplied agentic-payment infrastructure context is outside this evidence-review demonstration.",
  },
];
