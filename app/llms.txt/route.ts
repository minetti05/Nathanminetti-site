/** /llms.txt for AI agents. Served only once launch.indexable is true; before launch it returns 404. */
import { siteConfig } from "@/site.config";
import { buildLlmsTxt } from "@/lib/llmsTxt";

export const dynamic = "force-static";

export function GET() {
  if (!siteConfig.launch.indexable) return new Response("Not found", { status: 404 });
  return new Response(buildLlmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
