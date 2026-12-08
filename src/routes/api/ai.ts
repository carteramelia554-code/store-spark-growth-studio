import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const advisor = z.object({
  kind: z.literal("advisor"),
  url: z.string().max(500).optional(),
  niche: z.string().trim().min(2).max(200),
  goals: z.string().trim().min(2).max(1500),
  audience: z.string().max(800).optional(),
  budget: z.string().max(100).optional(),
  challenges: z.string().max(1500).optional(),
  channels: z.string().max(500).optional(),
  observations: z.string().max(12000).optional(),
});
const product = z.object({
  kind: z.literal("product"),
  name: z.string().trim().min(2).max(200),
  details: z.string().trim().min(5).max(2000),
  audience: z.string().max(400).optional(),
  keywords: z.string().max(400).optional(),
  tone: z.string().max(60).optional(),
});
const schema = z.discriminatedUnion("kind", [advisor, product]);

export const Route = createFileRoute("/api/ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = schema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Please complete the required fields." }, { status: 400 });
        const d = parsed.data;
        const { streamText } = await import("@/lib/ai.server");
        if (d.kind === "product") {
          return streamText(
            "You are an eCommerce copywriter. Write SEO-friendly product copy in Markdown: an SEO title (under 60 chars), a meta description (under 155 chars), a 2-paragraph description, 5 benefit bullets. Use only the facts provided; never invent specifications, certifications or claims.",
            `Product: ${d.name}\nDetails: ${d.details}\nAudience: ${d.audience ?? "-"}\nKeywords: ${d.keywords ?? "-"}\nTone: ${d.tone ?? "professional"}`,
          );
        }
        return streamText(
          `You are the Audit WebEcom AI Growth Advisor, a senior eCommerce strategist. Write in Markdown with clear headings.
Sections: Summary; SEO strategy; Website optimization; Conversion optimization; Customer acquisition; Email marketing; Paid advertising; Social media marketing; Customer retention; AI implementation; Prioritized 30-day growth action plan (week by week).
Label every point's basis with one tag: [Verified observation] only when it comes from the website scan data provided, [You told us] for user-provided information, or [General recommendation]. Never invent metrics, results or facts about the site. Do not guarantee outcomes. Keep it practical and specific to the budget.`,
          `Website: ${d.url || "not provided"}\nNiche: ${d.niche}\nGoals: ${d.goals}\nTarget audience: ${d.audience ?? "-"}\nMonthly marketing budget: ${d.budget ?? "-"}\nChallenges: ${d.challenges ?? "-"}\nPreferred channels: ${d.channels ?? "-"}\n\nWebsite scan data (verified observations):\n${d.observations || "No scan was performed."}`,
        );
      },
    },
  },
});
