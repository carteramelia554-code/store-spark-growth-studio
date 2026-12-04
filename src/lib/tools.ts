export type ToolKind = "analyzer" | "competitor" | "revenue" | "roi" | "meta" | "speed" | "provider" | "ai-product" | "marketing";
export type Tool = { slug: string; name: string; description: string; kind: ToolKind; focus?: "all" | "seo" | "shopify" | "conversion" | "marketing" };

export const tools: Tool[] = [
  { slug: "website-analyzer", name: "Website Analyzer", description: "Analyze website speed, accessibility, mobile performance and SEO.", kind: "analyzer", focus: "all" },
  { slug: "seo-analyzer", name: "SEO Analyzer", description: "Evaluate publicly accessible on-page and technical SEO elements.", kind: "analyzer", focus: "seo" },
  { slug: "shopify-store-grader", name: "Shopify Store Grader", description: "Assess visible store design, navigation, product presentation and conversion readiness.", kind: "analyzer", focus: "shopify" },
  { slug: "competitor-analyzer", name: "Competitor Analyzer", description: "Compare publicly observable metrics for two websites side by side.", kind: "competitor" },
  { slug: "conversion-analyzer", name: "Conversion Analyzer", description: "Evaluate visible conversion opportunities with actionable recommendations.", kind: "analyzer", focus: "conversion" },
  { slug: "marketing-health-checker", name: "Marketing Health Checker", description: "Assess marketing readiness from observable website signals and a short questionnaire.", kind: "marketing" },
  { slug: "page-speed-checker", name: "Page Speed Checker", description: "Real mobile and desktop performance data from Google PageSpeed Insights.", kind: "speed" },
  { slug: "revenue-calculator", name: "Revenue Growth Calculator", description: "See potential revenue from a higher conversion rate, using your own numbers.", kind: "revenue" },
  { slug: "roi-calculator", name: "Marketing ROI Calculator", description: "Estimate return on investment for ads, email and other channels.", kind: "roi" },
  { slug: "meta-tag-generator", name: "Meta Tag Generator", description: "Generate page titles, meta descriptions and social sharing tags.", kind: "meta" },
  { slug: "product-description-generator", name: "Product Description Generator", description: "Create SEO-friendly product descriptions from your product details.", kind: "ai-product" },
  { slug: "website-traffic-checker", name: "Website Traffic Checker", description: "Third-party traffic estimates from an authorized data provider.", kind: "provider" },
  { slug: "keyword-research", name: "Keyword Research Tool", description: "Keyword ideas, search volume and difficulty from an SEO data provider.", kind: "provider" },
  { slug: "backlink-checker", name: "Backlink Checker", description: "Verified backlink data from an authorized SEO API.", kind: "provider" },
];
export const getTool = (slug: string) => tools.find((t) => t.slug === slug);
