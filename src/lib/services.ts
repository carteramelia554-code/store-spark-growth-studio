import type { LucideIcon } from "lucide-react";
import {
  Bot, Heart, LayoutTemplate, Mail, MapPin, Megaphone, MousePointerClick,
  Search, Settings2, Share2, Sparkles, Workflow,
} from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: LucideIcon;
  intro: string;
  features: string[];
  benefits: string[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "shopify-website-design",
    name: "Shopify Website Design & Redesign",
    short: "Custom, mobile-first Shopify stores built to turn browsers into buyers.",
    icon: LayoutTemplate,
    intro: "We design new Shopify stores and redesign existing ones around how your customers actually shop — clear navigation, persuasive product pages and a fast, mobile-first experience.",
    features: ["Custom Shopify store design", "Existing store redesign", "Mobile-first design", "Theme customization", "Product page optimization", "Collection page optimization", "Store navigation improvement"],
    benefits: ["A store that reflects your brand and builds trust at first glance", "Easier product discovery through clearer navigation", "Product pages structured to answer buying questions", "A design system your team can maintain"],
    deliverables: ["Store and customer-journey review", "Wireframes for key templates", "Visual design for home, collection and product pages", "Theme build or customization", "Launch checklist and handover walkthrough"],
    faqs: [
      { q: "Can you redesign my store without losing my products and SEO?", a: "Yes. A redesign changes the theme and templates while your products, collections and URLs stay in place. We review redirects and metadata before launch to protect existing search visibility." },
      { q: "Do you build custom themes or customize existing ones?", a: "Both. We recommend the approach after reviewing your goals, budget and the features you need." },
    ],
  },
  {
    slug: "website-audit-cro",
    name: "Website Audit & Conversion Rate Optimization",
    short: "Find the friction costing you sales and fix it with evidence.",
    icon: MousePointerClick,
    intro: "Our audits combine technical checks with a close review of your customer journey to identify what stops visitors from buying — then prioritize the fixes most likely to move results.",
    features: ["Comprehensive website audits", "Customer journey analysis", "Conversion barrier identification", "Product page improvement", "Trust signal optimization", "Shopping cart experience", "Landing page optimization"],
    benefits: ["A clear, prioritized list of improvements", "Evidence behind every recommendation", "Fewer drop-offs between product page and checkout", "Better use of the traffic you already have"],
    deliverables: ["Written audit report with priorities", "Annotated screenshots of key pages", "Recommendation roadmap", "Walkthrough call", "Optional implementation support"],
    faqs: [
      { q: "What do you need from me for an audit?", a: "Your website URL is enough to start. Read-only analytics access lets us include behavioural data, which makes recommendations more specific." },
      { q: "Do you guarantee a conversion increase?", a: "No honest agency can guarantee a specific result. We prioritize changes with the strongest evidence and measure their impact after implementation." },
    ],
  },
  {
    slug: "seo",
    name: "Search Engine Optimization",
    short: "Technical, on-page and off-page SEO for stores and websites.",
    icon: Search,
    intro: "From technical foundations to product and collection content, we help search engines understand your store and help shoppers find it.",
    features: ["General website SEO", "Shopify store SEO", "Product SEO", "Collection page SEO", "Technical SEO", "On-page SEO", "Off-page SEO", "Keyword research", "Structured data optimization", "Google indexing support", "Internal linking"],
    benefits: ["Stronger visibility for searches that lead to purchases", "Cleaner technical foundations for crawling and indexing", "Product and collection pages that match search intent", "Rich results through structured data"],
    deliverables: ["Technical SEO audit", "Keyword and content map", "Metadata and heading optimization", "Structured data implementation", "Monthly progress reporting"],
    faqs: [
      { q: "How long does SEO take to show results?", a: "SEO typically builds over several months and depends on competition, site history and how much is implemented. We report progress monthly so you can see what is changing." },
      { q: "Do you work on Shopify-specific SEO issues?", a: "Yes — duplicate collection URLs, theme performance, product schema and app bloat are common Shopify topics we address." },
    ],
  },
  {
    slug: "google-business-profile",
    name: "Google Business Profile Creation & Optimization",
    short: "Get found in local search and on Google Maps.",
    icon: MapPin,
    intro: "For eligible businesses, we set up and optimize Google Business Profiles so local customers find accurate, compelling information when they search.",
    features: ["Google Business Profile setup for eligible businesses", "Local SEO", "Business information optimization", "Business category optimization", "Review management strategy", "Local search visibility"],
    benefits: ["Accurate business information across Google", "Better relevance for local searches", "A plan to earn and respond to reviews", "Consistent local citations"],
    deliverables: ["Profile setup or review", "Category and attribute optimization", "Photo and description guidance", "Review response templates", "Local SEO checklist"],
    faqs: [
      { q: "Is every business eligible for a Google Business Profile?", a: "No. Google requires in-person contact with customers at a location or within a service area. We confirm eligibility before setup." },
      { q: "Can you get us more reviews?", a: "We build an ethical review-request strategy. We never buy, fake or incentivize reviews against Google's policies." },
    ],
  },
  {
    slug: "email-marketing",
    name: "Email Marketing & Automation",
    short: "Klaviyo and Mailchimp flows that earn repeat revenue.",
    icon: Mail,
    intro: "We plan, build and manage email programs that welcome new subscribers, recover abandoned carts and bring customers back.",
    features: ["Klaviyo and Mailchimp setup", "Welcome email sequences", "Abandoned cart recovery", "Browse abandonment", "Post-purchase automation", "Customer win-back campaigns", "Customer segmentation", "Email campaign management"],
    benefits: ["Automations that work around the clock", "Messages relevant to each customer segment", "More value from customers you already have", "Clear reporting on email-attributed revenue"],
    deliverables: ["Account setup or audit", "Core flow build", "Branded email templates", "Segmentation plan", "Campaign calendar"],
    faqs: [
      { q: "Which email platforms do you work with?", a: "Mostly Klaviyo and Mailchimp. We can advise on others after reviewing your setup." },
      { q: "Will you write the emails?", a: "Yes, we can handle copy, design and setup, or work with your in-house content." },
    ],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    short: "Content and community across Facebook, Instagram, TikTok and Pinterest.",
    icon: Share2,
    intro: "We build a consistent social presence that grows awareness and gives customers reasons to engage with your brand.",
    features: ["Facebook marketing", "Instagram marketing", "TikTok marketing", "Pinterest marketing", "Content strategy", "Social media management", "Audience engagement", "Brand awareness campaigns"],
    benefits: ["A consistent brand voice across channels", "Content planned around your products and seasons", "More engaged audiences", "Social channels that support paid campaigns"],
    deliverables: ["Channel audit", "Content strategy and pillars", "Monthly content calendar", "Post creation and scheduling", "Performance summary"],
    faqs: [
      { q: "Do you create the content?", a: "We can produce graphics, captions and short-form video concepts, and work with your product photography." },
      { q: "Which platform should I focus on?", a: "It depends on where your customers spend time. We recommend channels after reviewing your audience and products." },
    ],
  },
  {
    slug: "paid-advertising",
    name: "Paid Advertising",
    short: "Meta, Google, TikTok and Pinterest ads with proper tracking.",
    icon: Megaphone,
    intro: "We set up and optimize paid campaigns with conversion tracking in place, so spend decisions are based on real data.",
    features: ["Facebook Ads setup", "Instagram Ads setup", "Google Ads setup", "TikTok Ads setup", "Pinterest Ads setup", "Retargeting campaigns", "Conversion tracking", "Campaign optimization"],
    benefits: ["Accurate conversion tracking before spend scales", "Campaigns structured around your margins", "Retargeting that re-engages warm visitors", "Transparent performance reporting"],
    deliverables: ["Account and tracking audit", "Campaign structure plan", "Ad creative direction", "Campaign launch", "Ongoing optimization and reports"],
    faqs: [
      { q: "What ad budget do I need?", a: "It depends on your market and goals. We discuss a realistic testing budget during consultation and never require a minimum spend to talk." },
      { q: "Do you manage ad accounts we already have?", a: "Yes. We start with an audit of your existing accounts and tracking." },
    ],
  },
  {
    slug: "ai-powered-advertising",
    name: "AI-Powered Advertising",
    short: "AI-assisted research, creative and optimization for campaigns.",
    icon: Sparkles,
    intro: "We use AI tools to speed up audience research, creative iteration and reporting, with experienced marketers reviewing every decision.",
    features: ["AI-assisted advertising strategy", "Creative generation", "Audience research", "Campaign performance analysis", "AI-assisted campaign optimization", "Automated reporting"],
    benefits: ["Faster creative testing cycles", "Deeper audience insights", "Less time spent on manual reporting", "Human oversight on every campaign"],
    deliverables: ["AI-assisted audience research", "Creative variation sets", "Testing plan", "Automated reporting dashboard"],
    faqs: [
      { q: "Is AI replacing your marketers?", a: "No. AI speeds up research and iteration; strategy, brand judgement and approvals stay with people." },
      { q: "Will AI-generated creative match my brand?", a: "We guide tools with your brand guidelines and review every asset before it runs." },
    ],
  },
  {
    slug: "sales-funnels",
    name: "Sales Funnel Design & Management",
    short: "Landing pages and funnels that move visitors to purchase.",
    icon: Workflow,
    intro: "We design focused funnels — from lead capture to checkout and upsell — and manage them based on how visitors move through each step.",
    features: ["Landing page development", "Lead generation funnels", "Product sales funnels", "Checkout journey optimization", "Upsell and cross-sell strategies", "Funnel performance analysis"],
    benefits: ["Purpose-built pages for each campaign", "Higher average order value through relevant offers", "Clear visibility of where visitors drop off", "Funnels that are tested and refined"],
    deliverables: ["Funnel map", "Landing page design and build", "Offer and upsell plan", "Tracking setup", "Performance review"],
    faqs: [
      { q: "Do funnels work for Shopify stores?", a: "Yes. Dedicated landing pages, post-purchase upsells and checkout improvements all work with Shopify." },
      { q: "Do you write funnel copy?", a: "Yes, we can write and test the copy for each funnel step." },
    ],
  },
  {
    slug: "customer-retention-crm",
    name: "Customer Retention & CRM",
    short: "Loyalty, segmentation and personalization that keeps customers returning.",
    icon: Heart,
    intro: "We help you understand your customers and build programs that increase repeat purchases and lifetime value.",
    features: ["Customer relationship management", "Loyalty program setup", "Repeat purchase strategies", "Customer lifetime value optimization", "Customer segmentation", "Personalized marketing", "Customer reactivation"],
    benefits: ["A clearer picture of your best customers", "Programs that reward loyalty", "Personalized messages that feel relevant", "Less reliance on new-customer acquisition"],
    deliverables: ["Customer data review", "Segmentation model", "Loyalty program plan", "Retention campaign build", "Lifetime value tracking"],
    faqs: [
      { q: "Which CRM or loyalty tools do you use?", a: "We work with your existing stack where possible and recommend tools only when they solve a clear need." },
      { q: "How do you measure retention?", a: "Repeat purchase rate, time between orders and customer lifetime value, using your store data." },
    ],
  },
  {
    slug: "shopify-ai-optimization",
    name: "Shopify AI Optimization",
    short: "Smarter search, recommendations and AI shopping assistants.",
    icon: Bot,
    intro: "We integrate AI features that help shoppers find the right products faster and prepare your store for AI-driven search.",
    features: ["AI-powered product discovery", "Smart product search", "Personalized recommendations", "AI chatbot integration", "Product content optimization", "Shopping assistant integration", "AI search visibility optimization"],
    benefits: ["Shoppers find relevant products faster", "Recommendations tailored to behaviour", "Support questions answered instantly", "Product data ready for AI search engines"],
    deliverables: ["AI readiness review", "App and tool recommendations", "Integration and configuration", "Product content improvements", "Performance review"],
    faqs: [
      { q: "Which AI tools do you integrate?", a: "We choose based on your catalogue size, budget and goals, and integrate through Shopify apps or custom development." },
      { q: "What is AI search visibility?", a: "Structuring product data and content so AI assistants and AI-powered search can accurately understand and reference your products." },
    ],
  },
  {
    slug: "shopify-store-management",
    name: "Shopify Store Management",
    short: "Ongoing maintenance, updates and technical support.",
    icon: Settings2,
    intro: "We take care of the day-to-day running of your Shopify store so your team can focus on products and customers.",
    features: ["Product management", "Collection management", "App integration", "Website maintenance", "Store performance monitoring", "Ongoing technical support"],
    benefits: ["A store that stays fast and up to date", "Reliable help when something breaks", "Products and collections kept accurate", "Fewer unnecessary apps"],
    deliverables: ["Monthly maintenance plan", "Product and collection updates", "App reviews and integration", "Performance monitoring", "Support requests"],
    faqs: [
      { q: "Is store management a monthly service?", a: "Usually yes, with a set number of hours or tasks each month that we agree in advance." },
      { q: "How quickly do you respond to issues?", a: "Response times are agreed in your service plan before work begins." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

