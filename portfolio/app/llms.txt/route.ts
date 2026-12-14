import { formatPortfolioAsMarkdown } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  return new Response(formatPortfolioAsMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
